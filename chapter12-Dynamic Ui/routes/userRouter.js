




const path = require('path');

// External Module
const express = require('express');
const userRouter = express.Router();
const rootDir=require("../utils/pathUtils");

// Local Module
const { registeredHomes } = require('./hostRouter');

userRouter.get("/", (req, res, next) => {
  console.log(registeredHomes);
  res.render('home', {registeredHomes: registeredHomes, pageTitle: 'airbnb Home'});
});

module.exports = userRouter;



// Core Modules
// const path = require('path');

// // External Module
// const express = require('express');
// const userRouter = express.Router();

// // Local Module
// const { registeredHomes } = require('./hostRouter');

// userRouter.get("/", (req, res, next) => {
//   console.log(registeredHomes);
//   res.render('home', {registeredHomes: registeredHomes, pageTitle: 'airbnb Home'});
// });

// module.exports = userRouter;
