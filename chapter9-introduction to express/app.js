// const http=require('http');//core module
const express=require('express');//external module 
const requestHandler=require('./user');//local module
const app=express();

app.get( "/",(req,res,next)=>{
console.log('In the first middleware',req.url,req.method);
next();

});
app.post( "submit-details",(req,res,next)=>{
console.log('In the middleware',req.url,req.method);
next();

});
app.use("/",(req,res,next)=>{
console.log('In the second middleware',req.url,req.method);
res.send(" <p> Welcome to Node js series</p>");
next();

});


// const server=http.createServer(app);
const Port=3002;
app.listen(Port,()=>{
  console.log(`server is running at http://localhost:${Port}`);
});




