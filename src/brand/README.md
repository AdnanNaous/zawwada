# مصدر هوية زوّادة

- `icon.html`: الأيقونة (قبّة بثلاث طبقات + «زوّادة» بالرقعة). باراميترات: `s` حجم الخط، `y` موضع الاسم، `rot` الميلان، `sc` التصغير (0.8 للمقنّعة، 0.62 لواجهة أندرويد)، `bg=1` الخلفية بس، `fg=1` بلا خلفية.
- `wordmark.html`: الاسم لحاله بخلفية شفافة → `icons/logo-word.png`.
- الخط: Aref Ruqaa Bold (رخصة OFL) من Google Fonts، بيتحمّل على المسار `/f/ruqaa700.woff2` وقت التصيير.
- القياسات المستعملة: `s=390&y=660&rot=-4` (عادي)، `+&sc=.8` (icon-maskable)، `+&sc=.62&fg=1` (native/android/icon-foreground.png)، `bg=1` (native/android/icon-background.png).
- التصيير بـ Playwright على 1024×1024 مع `omitBackground`، وبعدين تصغير بـ Lanczos للأحجام 512/192/144/96/48.
