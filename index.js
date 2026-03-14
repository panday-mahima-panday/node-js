// const http=require('http');
// const fs=require("fs");
// const url=require("url");
// using express framework
const express=require('express');

const app= express();

app.get('/',(req,res)=>{
  res.send("welcome to home page");
});
app.get('/about',(req,res)=>{
  res.send("This will be reelevant for you");
});
app.get('/contact',(req,res)=>{
  res.send("Contact me at:");
});
app.get('signup',(req,res)=>{
  res.send("This will take basi information about you");  
});
app.listen(8000,()=>console.log("server has started at port 8000"));
// app.post('information',(req,res)=>{
  // res.send("your information has been saved successfully");
// })
// const myServer= http.createServer(app);
// myServer.listen(8000,()=>console.log("sever  has started at port"));

// const myserver=http.createServer((req,res)=>{
//   const log= `${req.method}``${Date.now()};New req recieved`;
//   if(req.url==="/favicon.ico") return res.end();
//   const myurl=url.parse(req.url);
//   console.log(myurl);
//   fs.appendFile("log.txt",log,(err ,data)=>{
//    switch(req.url){
//     case'/':res.end("Welcome to  this side");break;
//   case'/about':res.ens("Hi i am Mahima Panday");break;
//  case'/signup':
//  if(req.method==='GET') res.end('this is a signup form');
//  else if(req.method==="POST"){
//   // DB query
//   res.end("succcess");
//  }
//   case'/contact':res.end("Contact me at ");
//   break;
//   default:res.end("404");break;
//     } ;})
// });
// myserver.listen(3001,()=>console.log('Server started listen to clint'));
// // we have 5 rout in Node.js POST(jb koi data tumhe server se lena ho),GET(jb tumhe data get krna h server se
// //),PUT(koi file ya photo uploade krna ho ),DELETE,PATCH(change ya update krna ho)