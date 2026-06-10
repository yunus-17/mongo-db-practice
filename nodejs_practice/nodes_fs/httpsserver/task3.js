const http = require('http');
const fs = require('fs');
fs.writeFile('student.txt','Name:Yunus \n Department:IT\n',(err)=>{
    if(err){
        console.log("error",err);
        return;
    }
    console.log("data written successfully");

fs.readFile('student.txt','utf-8',(err,data)=>{
    if(err){
        console.log("Error has occured while reading",err);
    }
    

    fs.appendFile('student.txt','CGPA:8.5\n','utf-8',(err,data)=>{
        if(err){
            console.log("Error has occured while appending",err);
        }
        else{
            console.log("File appended successfully");
        }

fs.readFile('student.txt','utf-8',(err,updata)=>{
    if(err){
        console.log("Error has occured while reading",err);
    }
    else{
        console.log(updata);
    }
            });
        });
    });
});
const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        console.log("welcome to home page");
        res.write("welcome");
        res.end();
    }
    else if(req.url==='/students'){
        fs.readFile('student.txt','utf-8',(err,data)=>{
            if(err){
                console.log("Error has occured while reading",err);  
                res.writeHead(404,{'Content-Type':'text/html'});
                res.write("404 not found");
                res.end();
            }
            else{
                console.log(data);
            }
        });
            const students =[
                {"id":1,
                    "name":"Yunus",
                
                },
                {
                    "id":2,
                    "name":"Rahul",
                }
            ]
            res.write(JSON.stringify(students))
            res.end();
        
    }

});
server.listen(4000,()=>{
    console.log("server is running on port 4000");
})