const serve=require('serve-handler')
const server=require('http').createServer((req,res)=>serve(req,res,{public:'site',directoryListing:false,cleanUrls:true,trailingSlash:false}))
module.exports=server
if(require.main===module)server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))

