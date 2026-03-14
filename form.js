/// taking input from users

const http=require('http');
const fs=require('fs');
const server=http.createServer((req,res)=>{
if(req.url==='/'){
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
res.write('<head><title>User Form</title></head>');
res.write('<body><h1> Enter Your Details</h1>');
res.write('<form action="submit-details" method="POST">');
res.write('<input type="text"  id="username" name="username"  placeholder="enter your name"><br></br>'); 
res.write('<label for="Gender">Select Your Gender</label><br></br>');
res.write('<input type="radio"  id="male" name="Gender" value="male"  required="true">'); 
res.write('<label for="male">Male</label><br></br>');
res.write('<input type="radio"  id="female" name="Gender" value="female"  required="true">'); 
res.write('<label for="male">Female</label><br></br>');
res.write('<input type="radio"  id="other" name="Gender" value="other"  required="true">'); 
res.write('<label for="other">Male</label><br></br>');


res.write('<label for="language">Select your language</label><br></br>');
res.write('<input type="checkbox"  id="JAVA" name="language" value="java"  required="true">'); 
res.write('<label for="JAVA">JAVA</label><br></br>');
res.write('<input type="checkbox"  id="PYTHON" name="language" value="PYTHON"  required="true">'); 
res.write('<label for="PYTHON">PYTHON</label><br></br>');
res.write('<input type="checkbox"  id="C++" name="language" value="C++"  required="true">'); 
res.write('<label for="C++">C++</label><br></br>');
res.write('<input type="checkbox"  id="C" name="language" value="C"  required="true">'); 
res.write('<label for="C">C</label><br></br>');
res.write('<input type="submit" value="submit">');
res.write('</form>');
  res.write('</body>');  
 res.write('</html>');
  return res.end();
}
else if (req.url==='/submit-details' && req.method==='POST'){
  res.setHeader('Content-Type','text/html');
res.write('<html>');
res.write('<head><title>Complete Coding</title></head>');
res.write('<body><h2> like share and subscribed un</h2></body>')
res.write('</html>');}

else if(req.url.toLowerCase===" /submit-details" && req.method==="POST"){
  fs.writeFileSync("user.txt","Mahi Panday");
  res.statusCode=302;
  res.setHeader('Location','/');
  return res.end();

}

else{
 res.setHeader('Content-Type','text/html');
res.write('<html>');
res.write('<head><title> This IS Home Page</title></head>');
res.write('<body><h2> Currently you aree inside my website</h2></body>')
res.write('</html>');
 return res.end();
}
});
const port=3002;
server.listen(port,()=>{
  console.log(`server start to listen at http://localhost ${port}`)
});
