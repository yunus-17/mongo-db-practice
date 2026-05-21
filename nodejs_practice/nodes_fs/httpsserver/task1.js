//creating a simpole http server with 3 routes /, /about, /contact
const http = require('http');
const fs = require('fs');
const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.write("welcome to home page");
        res.end();
    }
    else if(req.url == '/about'){
        res.write("WElcome to about page");
        res.end();

    }
    else if(req.url=='/contact'){
        fs.readFile('sample.txt','utf-8',(err,data)=>{
            if(err){
                res.writeHead(404,{'Content-Type':'text/html'});
                res.write("404 not found");
                res.end();
            }
            else{
                res.end(data);
            }
        });

    }

});
server.listen(3000,()=>{
    console.log("server is running on port 3000");
});