// const { fetchAll } = require("../models/home");
const Home = require("../models/home");


exports.getIndex=(req, res, next) => {
  Home.fetchAll((registeredHomes) =>
     res.render('store/index', 
    {registeredHomes: registeredHomes, 
      pageTitle: 'airbnb home',
       currentPage: 'index'}));
};

exports.getHomes=(req, res, next) => {
Home.fetchAll((registeredHomes) =>
     res.render('store/home-list', 
    {registeredHomes: registeredHomes, 
      pageTitle: ' Home-list',
       currentPage: 'home'}));
  
};

exports.getBookings=(req, res, next) => {(
     res.render('store/bookings', {
       pageTitle: 'my bookings ', 
       currentPage: 'bookings'}));
  
};
exports.getFavouriteList=(req, res, next) => {
 Home.fetchAll((registeredHomes) =>
     res.render('store/favourite-list', 
    {registeredHomes: registeredHomes, 
      pageTitle: 'airbnb index',
       currentPage: 'index'}));
  
};


