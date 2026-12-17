const sharp=require('sharp')
const dir='site/humanospace/'
const names=['crew-cat-one','crew-cat-two','crew-baby','crew-one','crew-two','founder-one-home-3d','founder-two-home-3d','saludo','equipo']
async function packageArt(){
 await sharp(dir+'cabina.png').resize(1800).webp({quality:94}).toFile(dir+'cabina.webp')
 for(const [i,name] of names.entries()){
 const row=Math.floor(i/3),top=[0,419,818][row],height=[416,394,436][row]
 const tile=await sharp(dir+'tripulacion.png').extract({left:i%3*418,top,width:418,height}).png().toBuffer()
 await sharp(tile).trim({threshold:18}).webp({quality:94}).toFile(dir+name+'.webp')
 }
}
packageArt()
