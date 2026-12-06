#!/usr/bin/env python3
"""نغمات التنبيه في زوّادة: ضربات قصيرة واضحة بلا ألحان (مولّدة رياضياً، بلا حقوق لأحد).

Usage:  python3 src/tones.py   → sounds/*.mp3  (يحتاج numpy و ffmpeg)
الأذان والتكبير تسجيلات حقيقية (مصدرها ورخصتها بـ sounds/CREDITS.md)، هالملف بيولّد النغمات بس.
"""
import os
import subprocess
import tempfile
import wave

import numpy as np

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'sounds')


def mix(total, events):
    y = np.zeros(int(SR * total))
    for start, sig in events:
        a = int(SR * start)
        b = min(len(y), a + len(sig))
        y[a:b] += sig[:b - a]
    return y


def endfade(y, sec=.04):
    """نهاية ناعمة لكل ضربة، حتى ما تطلع «طقّة» لما تنقص."""
    n = min(len(y), int(SR * sec))
    y[-n:] *= .5 + .5 * np.cos(np.linspace(0, np.pi, n))
    return y


def strike(f, dur, amp=1.0, tau=.24, bright=1.0, body=.22):
    """ضربة وحدة نظيفة (على طريقة تنبيهات آبل): هجمة 3 ملّي ثانية، أساسية واضحة، توافقيات بتخفت أسرع منها،
    وجسم تحت الأساسية بأوكتاف بيعطي عمق. بلا لحن: كل نغمة بالتطبيق هي ضربة أو تكرار لنفس الضربة."""
    t = np.arange(int(SR * dur)) / SR
    parts = [(1, 1, tau), (2, .42 * bright, tau * .55), (3, .15 * bright, tau * .38), (4.16, .06 * bright, tau * .22), (.5, body, tau * .7)]
    y = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in parts)
    att = .5 - .5 * np.cos(np.pi * np.minimum(1, t / .003))
    tick = np.random.default_rng(7).normal(0, 1, len(t)) * np.exp(-t / .0025) * .05 * bright  # «نقرة» خفيفة بتعطي وضوح بالبداية
    return amp * endfade(y * att + tick)


def deep_bell(f, dur, amp=1.0, tau=1.4):
    """جرس عميق ضربة وحدة (بديل الأذان لما تختار «جرس»): توافقيات جرس حقيقي غير صحيحة."""
    t = np.arange(int(SR * dur)) / SR
    parts = [(1, 1, tau), (2, .55, tau * .7), (2.4, .32, tau * .5), (3, .2, tau * .45), (4.2, .1, tau * .3), (.5, .35, tau * .9)]
    y = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in parts)
    return amp * endfade(y * (.5 - .5 * np.cos(np.pi * np.minimum(1, t / .004))))


def norm(y, peak=.89, tail=.08):
    y = y / (np.max(np.abs(y)) or 1) * peak
    n = int(SR * tail)
    y[-n:] *= np.linspace(1, 0, n)
    return y


B4, A4, D5, G3, C4 = 493.88, 440.0, 587.33, 196.0, 261.63

TONES = {
    # منبّهاتك وكل التذكيرات: ضربتين بنفس النغمة (تك-تك)، واضحة وسريعة
    'rem': lambda: norm(mix(1.15, [(0, strike(B4, 1, tau=.2)), (.34, strike(B4, .8, tau=.2))])),
    # قبل الصلاة: ضربة وحدة أعمق وأطول شوي
    'pre': lambda: norm(mix(1.3, [(0, strike(A4, 1.3, tau=.36))])),
    # الإقامة: ضربتين بنفس النغمة، أبطأ من التذكير
    'iqama': lambda: norm(mix(1.6, [(0, strike(A4, 1.2, tau=.3)), (.5, strike(A4, 1.1, tau=.3))])),
    # الأذكار: ضربة ناعمة وحدة
    'adhkar': lambda: norm(mix(1.0, [(0, strike(D5, 1, tau=.26, bright=.6))]), .8),
    # الورد: ضربة ناعمة وحدة، أخفض
    'wird': lambda: norm(mix(1.0, [(0, strike(B4, 1, tau=.28, bright=.55))]), .8),
    # بديل التكبير لما ما في تسجيل: ضربتين جرس عميق بنفس النغمة
    'eid': lambda: norm(mix(4.2, [(0, deep_bell(C4, 3)), (1.2, deep_bell(C4, 3))]), .89, .4),
    # بديل الأذان («جرس»): جرس عميق ثلاث ضربات بنفس النغمة، متل ساعة الجامع
    'bell': lambda: norm(mix(6.4, [(i * 2.0, deep_bell(G3, 4.4)) for i in range(3)]), .89, .5),
}


def write(name, y):
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, name + '.wav')
        with wave.open(w, 'wb') as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(SR)
            f.writeframes((y * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k',
                        '-map_metadata', '-1', os.path.join(OUT, name + '.mp3')], check=True)


if __name__ == '__main__':
    for k, fn in TONES.items():
        write(k, fn())
        print(k, os.path.getsize(os.path.join(OUT, k + '.mp3')))
