const http = require("http");
const { parse } = require("path");
const { json } = require("stream/consumers");

let products = [
    { productId: 1, name: "Television", price: 35000, Category: "Electronics" },
    { productId: 2, name: "Mobile", price: 15000, Category: "Electronics" },
    { productId: 3, name: "Mouse", price: 500, Category: "Accesories" },
    { productId: 4, name: "Chair", price: 35000, Category: "Hardware" },
]

const server = http.createServer((req, res) => {

    res.setHeader("Contnet-Type", "application/json");

    //GET Method
    if (req.url === "/products" && req.method === "GET")
        res.end(JSON.stringify(products))

    //POST Method
    else if (req.url === "/products" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        })
        req.on("end", () => {
            let product = (JSON.parse(body));
            products.push(product);
            res.statusCode = 201;
            res.end(JSON.stringify(body))
        })
    }

    //put
    else if (req.url.startsWith("/products/") && req.method === "PUT") {

    const id = Number(req.url.split("/")[2]);
    const index = products.findIndex(item => item.productId === id);
    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        const updateProduct = JSON.parse(body);

        if (index === -1) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: "product Not Found" }));
        }

        products[index] = { id: id, ...updateProduct };
        res.end(JSON.stringify({ message: "Product Updated!", product: updateProduct }));
    });
}


    //Delete Method
    else if (req.url.startsWith("/products/") && req.method === "DELETE") {
        const id = Number(req.url.split("/")[2]);
        const index = products.findIndex(item => item.productId === id);

        if (index === -1) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: "product Not Found" }))
        }

        const deletedproduct = products.splice(index, 1);
        res.statusCode = 200;
        res.end(JSON.stringify({ Message: "Deletd User", product: deletedproduct[0] }))
    }


})

server.listen(5000, () => {
    console.log("Started On Port:5000");
})