const fs = require('fs');
//for reading data

//writing data in a file
// fs.writeFile('sample.txt','yunus is also called as bashaaa',(err)=>{
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log("data");
//     }
// })
// fs.writeFile('user.txt','Name:Yunus',(err)=>{
//     if(err){
//         console.log("error",err);
//     }    else{
//         console.log("data");
//     }
// })
// fs.readFile('sample.txt','utf-8',(err,data)=>{
//     if(err){
//         console.log("error",err);
//     }
//      else{
//          console.log("data",data);
//      }
// })
// fs.readFile('user.txt','utf-8',(err,data)=>{
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log("data",data);
//     }
// })

data = fs.readFileSync('user.txt','utf-8');
console.log(data)
