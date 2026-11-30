import re
css=open('style.css').read()+open('premium.css').read()+open('os.css').read()+open('flat.css').read()+open('ui5.css').read();g=open('guide.html').read();body=open('body.html').read().replace('<!--GUIDE-->',g)
js='\n'.join(open(f).read() for f in ['prayer.js','surah.js','hisn.js','workout.js','T.js','food.js','wiki1.js','wiki2.js','game.js','app.js','extra.js','notes.js','os.js','security.js','ui5.js']).replace('</script','<\\/script')
html='''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="زوّادة">
<meta name="theme-color" content="#f7efe2">
<title>زوّادة</title>
<script type="application/json" id="claude-artifacts-manifest">{"permissions": ["notifications", "menu-bar"]}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@500&display=swap" rel="stylesheet">
<style>
'''+css+'''</style>
</head>
<body>
'''+body+'''
<script>
{
'''+js+'''
}
</script>
</body>
</html>
'''
open('index.html','w').write(html)
open('/tmp/z.js','w').write('{'+js+'}')
