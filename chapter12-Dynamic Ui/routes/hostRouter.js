
// const path=require('path');
// const express=require('express');
// const hostRouter=express.Router();
// const rootDir=require("../utils/pathUtils");

// hostRouter.get("/add-home",(req,res,next)=>{
// res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
  
// });

// const registeredHomes=[];

// hostRouter.post("/host/add-home",(req,res,next)=>{
// console.log("home registration successfull for :",req.body,req.body.houseName);
// registeredHomes.push({houseName:req.body.houseName});
// res.sendFile(path.join(rootDir,'views','homeAdded.html'));
//     });
// exports.hostRouter=hostRouter;
// exports.registeredHomes=registeredHomes;


// Core Module
const path = require('path');

// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtils");
const registeredHomes = [];

hostRouter.get("/add-home", (req, res, next) => {
  res.render('addHome', {pageTitle: 'Add Home to airbnb'});
})



hostRouter.post("/add-home", (req, res, next) => {
  console.log('Home Registration successful for:', req.body, req.body.houseName);
  registeredHomes.push({houseName: req.body.houseName});
  // res.render('homeAdded', {pageTitle: 'Home Added Successfully'});
   res.redirect('/host/homes');
});
hostRouter.get("/homes", (req, res, next) => {
  res.render("home", {
    pageTitle: "Registered Homes",
   registeredHomes : registeredHomes
  });
});


exports.hostRouter =hostRouter;
exports.registeredHomes =registeredHomes;