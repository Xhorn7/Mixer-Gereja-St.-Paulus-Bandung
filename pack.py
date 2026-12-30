# Gabungkan semua file jadi satu HTML yang bisa dibuka langsung
h=open('index.html').read().replace('<link rel="stylesheet" href="style.css">','<style>\n'+open('style.css').read()+'</style>')
h=h.replace('<link rel="stylesheet" href="fonts.css">','<style>\n'+open('fonts.css').read()+'</style>')
for f in('state.js','audio.js','ui.js','kamera.js','three.min.js','gl.js','latihan.js'):
    t=f'<script src="{f}"></script>';assert t in h
    h=h.replace(t,'<script>\n'+open(f).read()+'</script>')
open('simulasi-mixer-gereja-ql1.html','w').write(h)
