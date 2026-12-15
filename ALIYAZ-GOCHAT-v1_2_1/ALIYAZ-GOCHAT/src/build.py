# Menyusun index.html dari src/page.html + src/chat2.js
p=open('src/page.html').read().replace('/*@@CHAT2@@*/',open('src/chat2.js').read())
open('index.html','w').write(p)
