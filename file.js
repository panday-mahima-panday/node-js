const fs=require("fs");
// fs.writeFileSync("./text.txt","hello world");
// fs.writeFile("./contact.txt","hi this is differnt file ",(err)=>{});
//  const result=fs.readFileSync("./contact.txt","utf-8");
//  console.log(result);
//  fs.readFile("./contact.txt",(err,result)=>{
//   if(err){
//     console.log("error",err);
//   }
//   else{
//     console.log(result);
//   }
//  });
// fs.appendFileSync("./text.txt",new Date().getDate().toLocaleString());
// fs.cpSync("./text.txt","./copy.txt");
// fs.unlinkSync('./copy.txt');
// console.log(fs.statSync("./text.txt"));
// fs.mkdirSync("my-docs");
// non blocking
console.log("7484");
fs.readFile("contact.txt","utf-8",(err,result)=>{
console.log(result);
});

console.log("47775");
// default thread size depend at core maximum thread =no of core in cpu



