const http=require("http");

const server=http.createServer((req,res)=>{
    
    const url=req.url;
    if(url=="/")
        res.end("Hello From Node Server!");
    
    else if(url=="/about")
        res.end("This Is About Page");
    
    else if(url=="/users")
        res.end("This Is Users Page");

    else{
        res.statusCode=404;
        res.end("Page not found");
    }
});

server.listen(3000,()=>{console.log("server Started");
})