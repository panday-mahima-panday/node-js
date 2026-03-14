// const { fetchAll } = require("../models/home");
const Home = require("../models/home");

 const registeredHomes = [];
 
 exports.getAddHome=(req, res, next) => {

  res.render("host/addHome", {pageTitle: 'Add Home to airbnb',currentPage:'addHOme'});
};
exports.getHostHomes=(req, res, next) => {
  Home.fetchAll((registeredHomes) =>
     res.render('host/host-home-list', 
    {registeredHomes: registeredHomes, 
      pageTitle: 'Host Homes List ',
       currentPage: 'Host-Home'}));
  
};

exports.postAddHome=(req, res, next) => {
  const{houseName,price,location,rating, photoUrl}=req.body;
  const home=new Home(houseName,price,location,rating, photoUrl);
  home.save();
  res.render("host/homeAdded", {pageTitle: 'Home Added Successfully', currentPage: 'homeAdded'});

};
