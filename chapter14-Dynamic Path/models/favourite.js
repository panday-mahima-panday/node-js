const registeredHomes = [];

const fs=require('fs');
const path=require('path');
const rootDir=require("../utils/pathUtils");

const favouriteDataPath=path.join(rootDir,'data','favourite.json');


module.exports=class Favourite{
  static addToFavourite(homeid,callback){
  Favourite.getFavourites((favourites)=>{
       registeredHomes.push(this);
if(favourites.includes(homeId)){
callback("home is alreadt seen for favourite");
console.log("home is alreadt seen for favourite");
}
else{
  favourites.push(homeId);
  
     fs.writeFile(homeDataPath,JSON.stringify(favourites),(callback));
       console.log("file writting concluded",error);
     }

  
  });
   
  }
  static getFavourites(callback){
    fs.readFile(homeDataPath,(err,data)=>{
      callback(!err ?JSON.parse(data):[]);
    })
  }
}