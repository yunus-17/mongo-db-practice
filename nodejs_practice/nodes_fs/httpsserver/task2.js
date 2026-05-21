//creating a http server with array of json and using stringfy
const http = require('http');
//const fs = require('fs');
    const server = http.createServer((req,res)=>{
        if(req.url==='/'){
            res.writeHead(200,{'Content-Type':'application/json'});
            res.write("welcome to home page");
            res.end();
        }

        else if(req.url=='/students'){
            
            const students = [
                {
                    name:"yunus",
                    Age:24,
                    City:"Bangalore"
                },
                {
                    name:"basha",
                    Age:25,
                    City:"Hyderabad",
                },
                {
                    name:"sai",
                    Age:26,
                    City:"Chennai",
                }
            ]
            res.writeHead(200,{'Content-Type':'application/json'});
            res.end(JSON.stringify(students));  
        }

            
        });
server.listen(5000,()=>{
    console.log("server is running on port 3000");
});