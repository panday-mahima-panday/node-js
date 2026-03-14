const express=require('express');//external module
const path=require('path');
const rootDir=require('./utils/pathUtils');


//local module
const homeRouter=require('./routes/homeRouter');
const contactRouter=require('./routes/contactRouter');
 const app=express();


app.use(express.urlencoded());  
app.use(homeRouter);
app.use(contactRouter);
app.use((req,res,next)=>{
res.sendFile(path.join(rootDir,'views','404.html'));
})
const Port=3002;
app.listen(Port,()=>{
  console.log(`server is running at http://localhost:${Port}`);
});




