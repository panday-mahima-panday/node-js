// const express=require("express");
// const bodyParser=require("body-parser")
// const app=express();
   


//  app.use((req,res,next)=>{
//   console.log(" first Dummy midware",req.url,req.method);
//   next();
//  });
//  app.use((req,res,next)=>{
//   console.log(" second  Dummy midware",req.url,req.method);//,req.url,req.method for path log krne ke liye
//   next();
//  });
// app.use(bodyParser.urlencoded());

// app.get("/",(req,res,next)=>{
//   console.log("Handling / for GET ",req.url,req.method);
//    res.send("<p> Hi this is a   third midware</p>");

// });
// app.get("/contact-us",(req,res,next)=>{
//   console.log("Handling /contact-us ",req.url,req.method);
//    res.send(
//     ` 
//     <form action="/contact-us" method="POST">
//     <input type=" text"  name=" name" placeholder="enter your name"/>
//     <input type=" text"  name="email" placeholder="enter your email"/>
//     <input type ="submit"/>    
//     </form>   
    
//     `);
// });

// app.post("/contact-us",(req,res,next)=>{
// console.log("Handling /contact-us for POST",req.url,req.method,req.body);
// res.send(" <p1> We will Contact you sortly</p>");
// });
// const Port=3000;
// app.listen(Port,()=>{
//   console.log(`Server is running on port  http://localhost:${Port}`);
// });











// // 
// // app.get("/contact-us",(req,res,next)=>{
// //   console.log("Handling /contact-us ",req.url,req.method);
// //    res.send(
// //     ` `);
// // });
// // app.post("/contact-us",(req,res,next)=>{
// // onsole.log("Handling /contact-us for POST",req.url,req.method);
// // res.send(``);
// // });/



const express = require("express");
const bodyParser = require("body-parser");
const app = express();

// Middleware
app.use((req, res, next) => {
  console.log("First Dummy Middleware:", req.url, req.method);
  next();
});

app.use((req, res, next) => {
  console.log("Second Dummy Middleware:", req.url, req.method);
  next();
});

// Parse form data before routes
app.use(bodyParser.urlencoded({ extended: false }));

// Routes
app.get("/", (req, res, next) => {
  console.log("Handling / for GET", req.url, req.method);
  res.send("<p>Hi, this is the third middleware.</p>");
});

app.get("/contact-us", (req, res, next) => {
  console.log("Handling /contact-us for GET", req.url, req.method);
  res.send(`
    <form action="/contact-us" method="POST">
      <input type="text" name="name" placeholder="Enter your name"/>
      <input type="text" name="email" placeholder="Enter your email"/>
      <input type="submit"/>
    </form>
  `);
});

// app.post("/contact-us", (req, res, next) => {
//   console.log("Handling /contact-us for POST", req.url, req.method, req.body);
//   res.send("<p>We will contact you shortly.</p>");
// });
 
// app.post("/contact-us", (req, res) => {
//   const { name, email } = req.body;
//   res.send(`
//     <h2>Thank you, ${name}!</h2>
//     <p>We will contact you at <b>${email}</b> soon.</p>
//   `);
// });



app.post("/contact-us", (req, res, next) => {
  console.log("Raw body object:", req.body);
  res.send(`<p>Received data: ${JSON.stringify(req.body)}</p>`);
});


// Start server
const Port = 3000;
app.listen(Port, () => {
  console.log(`Server is running on http://localhost:${Port}`);
});
