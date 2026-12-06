# مصدر هوية زوّادة

- `icon.html`: «زوّادة» بخط الرقعة مستقيم، تدرّج أصفر ← أحمر ← بني، منبثق (عمق + ظل)، على أرضية سادة.
- باراميترات: `s` حجم الخط، `y` موضع المنتصف، `d` عمق الانبثاق، `sc` التصغير، `bg=1` الأرضية بس، `fg=1` بلا أرضية، `word=1` الاسم بخلفية شفافة.
- القياسات المستعملة: `s=520&y=500&d=18` (icon-512/192 و word-*)، `+&sc=.8` (icon-maskable)، `+&sc=.62&fg=1` (native/android/icon-foreground.png)، `bg=1` (native/android/icon-background.png)، `+&word=1` مقصوص ← icons/logo-word.png (480×242).
- الخط: Aref Ruqaa Bold (رخصة OFL) من Google Fonts، بيتحمّل على `/f/ruqaa700.woff2` وقت التصيير.
- التصيير بـ Playwright على 1024×1024 مع omitBackground، وتصغير Lanczos.
