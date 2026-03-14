/// taking input from users

const http=require('http');
const fs=require('fs');
const server=http.createServer((req,res)=>{
if(req.url==='/'){
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
res.write('<head><title>User Form</title></head>');
res.write('<body><h1> Enter Your Details</h1>');
res.write('<form action="/submit-details" method="POST">');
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

else if(req.url.toLowerCase()==="/submit-details" && req.method==="POST"){
  
  const body =[];
  req.on('data',(chunk)=>{
    console.log(chunk);
    body.push(chunk);
  });
  req.on('end',()=>{
    //buffering chunk
    const fullbody=Buffer.concat(body).toString();
    console.log(fullbody);
    const params=new URLSearchParams(fullbody);
  //   const bodyobject={};
  //  for (const  [key,value] of params.entries()){
  //  bodyobject[key]=value;    
  //  }
  const bodyobject=Object.fromEntries(params);
   console.log(bodyobject);
   fs.writeFileSync('user.txt',JSON.stringify(bodyobject ));
    });
  
  res.statusCode=302;
  res.setHeader('Location','/');
  return res.end();

}

else{
 res.setHeader('Content-Type','text/html');
res.write('<html>');
res.write('<head><title> This IS Home Page</title></head>');
res.write('<body><h2> Currently you are inside my website</h2></body>')
res.write('</html>');
 return res.end();
}
});
const port=8002;
server.listen(port,()=>{
  console.log(`server start to listen at http://localhost ${port}`)
});
