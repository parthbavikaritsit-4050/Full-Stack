const http = require("http");

const server = http.createServer((req, res) => {
    
    if (req.url === "/users" && req.method === "GET") {
        res.end("GET:Display User");
    }
    
    else if (req.url === "/users" && req.method === "POST") { // Fixed: Changed "Post" to "POST"
        
        let body = "";
        
        req.on("data", (chunk) => {
            body += chunk;
        })
        
        req.on("end", () => {
            
            console.log("Received Data: ", body);
            // res.writeHead(201, { 'Content-Type': 'application/json' });
            res.statusCode=201;
            res.setHeader('Content-Type','application/json')
            res.end(body); //send JSON response
        })
        
    }

    else {
        res.statusCode = 404; 
        res.end("Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server Started on port 3000");
});
