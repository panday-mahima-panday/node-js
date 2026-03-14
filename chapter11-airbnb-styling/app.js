
const path=require('path');

const express =require('express');//external module

const userRouter=require('./routes/userRouter');//importing userRouter
const hostRouter=require('./routes/hostRouter');//importing hostRouter
const rootDir=require("./utils/pathUtils");
const app=express();

  
// app.use(express.urlencoded({ extended: false }));
app.use(express.urlencoded());

  app.use(userRouter);
  app.use("/host",hostRouter);
  app.use(express.static(path.join(rootDir,'public')))    

  app.use((req,res,next)=>{
    res.status(404).sendFile(path.join(rootDir,'views','404.html'));
  })


const PORT=3000;
app.listen(PORT,()=>{
  console.log(` server starting to listen at port http://localhost:${PORT}`);
});