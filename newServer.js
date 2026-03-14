const http=require('http');
const fs=require('fs');
const userRequestHandler =require('./app');
const server=http.createServer(userRequestHandler);
const port=8002;
server.listen(port,()=>{
  console.log(`server start to listen at http://localhost ${port}`)
});