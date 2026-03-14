const{ sumrequest}=require('./sum')


const requesthandler=(req,res)=>{
  console.log(req.url,req.method,req.headers);
  if (req.url==='/'){
    res.setHeader("Content-Type","text/html");
    res.write(`
      <html>
      <head><title>Calculator</title></head>
      <body>
      <h1>Welcome to Calculator</h1>
      <a href="/calculator">Go to calculator</a>
      </body>
      
      </html>`);
      return res.end();
  }
  else if(req.url==='/calculator'){
    res.setHeader("Content-Type","text/html");
    res.write(`
      <html>
      <head><title>Calculator</title></head>
      <body>
      <h1>Welcome to Calculator</h1>
      <form action ="/calculate-result" method="POST">
      <input type="number" name="num1" placeholder="Enter first number"/>
      <input type="number" name="num2" placeholder="Enter second number"/>
      <input type="submit" value="Calculate"/>  
      </form>
      </body>
      
      </html>`);}
  else if(req.url.toLowerCase()==='/calculate-result' && req.method==='POST'){
    sumrequest(req,res);
    return;
  }
    

  res.setHeader("Content-Type","text/html");
    res.write(`
      <html>
      <head><title>Calculator</title></head>
      <body>
      <h1>404 page does not exits</h1>
      <a href="/">Go to home</a>
      </body>
      
      </html>`);
      return res.end();
};
exports.requesthandler=requesthandler;