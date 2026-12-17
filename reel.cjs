const {chromium}=require('playwright')
const sharp=require('sharp'),{execFileSync}=require('child_process')
const dir='site/humanospace/'
const stores=[
 ['PÁRAMO','Abrigo de los Andes','Tejidos en Otavalo','Suéter Nube','Bufanda Tierra','Fibra de alpaca','De nuestros telares a tu casa.','#f7f2e8','#3b251b','Georgia', '68','39'],
 ['ONDA','Escucha a tu ritmo','Audio inalámbrico','Onda Polar','Onda Grafito','Hasta 40 horas','Tu música, sin interrupciones.','#f1f3ff','#10228f','Arial','129','149'],
 ['ZUMO','Pura fruta. Pura vida.','Burbujas naturales','Toronja rosa','Lima fresca','Fruta de verdad','Sin azúcar añadida. Con mucha chispa.','#fff5dd','#b52d0b','Arial','12','12']
]
async function draw(){
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const page=await browser.newPage({viewport:{width:480,height:1920},deviceScaleFactor:1.5})
 for(const [i,[name,headline,label,a,b,title,desc,bg,ink,font,p,q]] of stores.entries()){
 const pics=[]
 for(let j=0;j<3;j++){
 const image=await sharp(dir+'productos.png').extract({left:j*418+2,top:i*418+2,width:414,height:414}).png().toBuffer()
 pics.push('data:image/png;base64,'+image.toString('base64'))
 }
 await page.setContent(`<meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;color:${ink};background:${bg};font:17px Arial;text-align:center}header,footer{background:${ink};color:${bg};padding:13px;font-size:14px;letter-spacing:1px}nav{display:flex;padding:22px 26px;justify-content:space-between;align-items:center}strong{font:900 35px ${font};letter-spacing:-1.8px}h1,h2{font:bold 58px/.98 ${font};letter-spacing:-3px;margin:14px 18px 22px}h2{font-size:42px;letter-spacing:-2px}img{display:block;width:100%}main{padding:32px 0 25px}b{display:inline-block;background:${ink};color:${bg};padding:16px 30px;border-radius:${i?40:2}px}section{display:flex;gap:12px;margin:24px 16px 42px}article{flex:1;line-height:1.6;text-align:left}article img{margin-bottom:14px;border-radius:${i?20:0}px}aside{height:320px;display:grid;place-content:center;background:linear-gradient(#0003,#0008),url(${pics[0]}) center 66%/cover;color:white}small{letter-spacing:2px;text-transform:uppercase}p{margin:12px 0 24px}footer{padding:40px 0 120px}</style>
 <header>Envíos a todo Ecuador · Compra segura</header><nav>☰ <strong>${name}</strong> Bolsa (0)</nav><img src="${pics[0]}"><main><small>${label}</small><h1>${headline}</h1><b>Ver colección ↗</b></main><h2>Los favoritos</h2><section>${[a,b].map((item,k)=>`<article><img src="${pics[k+1]}">${item}<br>$${k?q:p},00</article>`).join('')}</section><aside><h2>${title}</h2>${desc}</aside><main><small>${name} · Ecuador</small><h2>Conoce nuestra historia</h2><b>Descubrir más →</b></main><footer>Ayuda　 ·　 Envíos　 ·　 Contacto</footer>`)
 await page.screenshot({path:dir+'tienda-'+i+'.png'})
 }
 }finally{await browser.close()}
}
function video(mobile){
 const name=dir+(mobile?'vertical':'panorama')
 const input=stores.flatMap((_,i)=>['-i',dir+'tienda-'+i+'.png'])
 const parts=stores.map((_,i)=>`[${i}:v]scale=720:2880,setsar=1,loop=loop=-1:size=1:start=0,setpts=N/(24*TB),fps=24,crop=720:1280:0:'800*(1-cos(2*PI*t/15+${mobile?0:i*1.4}))'[v${i}]`)
 if(mobile){
 for(let i=0;i<3;i++)parts.push(`[v${i}]trim=duration=10,setpts=PTS-STARTPTS[m${i}]`)
 parts.push('[m0][m1][m2]concat=n=3:v=1:a=0[out]')
 }else{
 parts.push('[v0][v1][v2]hstack=inputs=3,scale=1440:854,crop=1440:810[out]')
 }
 const run=args=>execFileSync('node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',['-loglevel','error','-y',...args],{stdio:'inherit'})
 run([...input,'-filter_complex',parts.join(';'),'-map','[out]','-t','30','-an','-c:v','libx264','-threads','4','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',name+'.mp4'])
 run(['-i',name+'.mp4','-frames:v','1',name+'.jpg'])
}
draw().then(()=>{video(false);video(true)})
