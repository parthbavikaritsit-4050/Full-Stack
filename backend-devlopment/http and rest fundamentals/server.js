const http=require("http");

const server=http.createServer((req,res)=>{
    res.end("Hello From Node Server!");
});

server.listen(3000,()=>{console.log("server Started");
})