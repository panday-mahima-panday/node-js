// /This for sending response
const http=require('http');
const server=http.createServer((req,res)=>{

  // / This is like a kisi bhi bimari ke liye ak ak hi madicine
// console.log(req.url,req.method,req.headers);
//  res.setHeader('Content-type','text/html');
//   res.write('<html>');
// res.write('<head><title>User Form</title></head>');
// res.write('<body><h1> Welcome To My Channel</h1></body>');  
//   res.write('</html>');
//    res.end();
// });


///Routing requests
if(req.url==='/'){
  res.setHeader('Content-type','text/html');
  res.write('<html>');
res.write('<head><title>User Form</title></head>');
res.write('<body><h1> Welcome To My Channel</h1></body>');  
 res.write('</html>');
  return res.end();
}
else if (req.url==='/product'){

res.setHeader('Content-type','text/html');
res.write('<html>');
res.write('<head><title> Welcome to myntra product section</title></head>');
res.write('<body><h2> search for wht you are want today and checkout  our product</h2></body>')
res.write('</html>');
return res.end();
}
else{
 res.setHeader('Content-type','text/html');
res.write('<html>');
res.write('<head><title> This IS Home Page</title></head>');
res.write('<body><h2> Currently you aree inside my website</h2></body>')
res.write('</html>');
 return res.end();
}
});
const port=3000;
server.listen(port,()=>{
  console.log(`server start to listen at http://locallhost ${port}`)
});