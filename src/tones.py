#!/usr/bin/env python3
"""نغمات التنبيه في زوّادة: كل نوع تذكير إله صوت مختلف (مولّدة رياضياً، بلا حقوق لأحد).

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


def bell(f, dur, amp=1.0, decay=2.2):
    """جرس معدني ناعم: نغمة أساسية + توافقيات غير صحيحة متل الأجراس الحقيقية."""
    t = np.arange(int(SR * dur)) / SR
    parts = [(1, 1), (2.0, .45), (2.76, .25), (5.4, .09), (.5, .2)]
    y = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * decay * (1 + .6 * r)) for r, a in parts)
    att = np.minimum(1, t / .006)
    return amp * y * att


def marimba(f, dur, amp=1.0):
    t = np.arange(int(SR * dur)) / SR
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + .35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 18)
    return amp * y * np.minimum(1, t / .003)


def pluck(f, dur, amp=1.0):
    """وتر (Karplus-Strong): صوت عود/قانون خفيف."""
    n = int(SR * dur)
    p = int(SR / f)
    rng = np.random.default_rng(int(f))
    buf = rng.uniform(-1, 1, p)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = .996 * .5 * (buf[i % p] + buf[(i + 1) % p])
    return amp * out


def mix(total, events):
    y = np.zeros(int(SR * total))
    for start, sig in events:
        a = int(SR * start)
        b = min(len(y), a + len(sig))
        y[a:b] += sig[:b - a]
    return y


def soft(y, tail=.4):
    y = y / (np.max(np.abs(y)) or 1) * .82
    n = int(SR * tail)
    y[-n:] *= np.linspace(1, 0, n)
    return y


# نوتات (هرتز)
C5, D5, E5, G5, A5, C6, D6, E6 = 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5
A3, C4, E4, G4, A4 = 220.0, 261.63, 329.63, 392.0, 440.0

TONES = {
    # قبل الصلاة: نغمتين صاعدتين هادئتين، «استعد»
    'pre': lambda: soft(mix(3.2, [(0, bell(E5, 2.6, .9)), (.45, bell(A5, 2.7, 1))])),
    # الإقامة: ثلاث ضربات جرس واضحة، مرتين
    'iqama': lambda: soft(mix(5.6, [(i * .32 + r * 2.4, bell(f, 2.6, 1)) for r in (0, 1) for i, f in enumerate((C5, E5, G5))])),
    # الأذكار: رنين ريح خماسي ناعم
    'adhkar': lambda: soft(mix(4.2, [(i * .17, bell(f, 3, .55 + .1 * (i % 2), 3)) for i, f in enumerate((C6, A5, G5, E5, D5, C5))])),
    # الورد: نقرات وتر هادئة
    'wird': lambda: soft(mix(4.0, [(i * .38, pluck(f, 2.6, .9)) for i, f in enumerate((A3, C4, E4, A4, E4))])),
    # منبّهاتك: ماريمبا متكررة، واضحة بدون إزعاج
    'rem': lambda: soft(mix(5.0, [(r * 1.25 + i * .14, marimba(f, .9, 1)) for r in range(4) for i, f in enumerate((G5, C6, E6))])),
    # التكبير بالعيد بدون تسجيل: لحن جرس فرحان وهادئ
    'eid': lambda: soft(mix(7.0, [(i * .3, bell(f, 3, .9, 1.6)) for i, f in enumerate((G5, A5, C6, A5, G5, E5, G5, C6))]), .9),
    # الأذان بدون تسجيل (لما تختار «نغمة» بدل الصوت): جرس عميق متأنٍ
    'bell': lambda: soft(mix(9.0, [(i * 1.6, bell(f, 4.5, 1, 1.1)) for i, f in enumerate((A4, E4, A4, C5, A4))]), 1.2),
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
