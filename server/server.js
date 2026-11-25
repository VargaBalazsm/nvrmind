const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { url } = require("node:inspector");

let products = [
    {
        "id": 1,
        "name": "NVRMIND Oversized Hoodie",
        "price": "12990",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "L",
        "product-type": "Hoodie",
        "description": "Premium oversized black hoodie with original NVRMIND graffiti logo on the back.",
        "quantity": 20
    },
    {
        "id": 2,
        "name": "NVRMIND Essential T-Shirt",
        "price": "6990",
        "product-image": "",
        "product-site": "",
        "color": "White",
        "size": "M",
        "product-type": "T-Shirt",
        "description": "Minimal white oversized T-shirt featuring the NVRMIND logo on the chest.",
        "quantity": 35
    },
    {
        "id": 3,
        "name": "NVRMIND Black Sweater",
        "price": "4690",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "S",
        "product-type": "Sweater",
        "description": "Classic black sweater with a clean NVRMIND streetwear design.",
        "quantity": 20
    },
    {
        "id": 4,
        "name": "NVRMIND Graphic Tee",
        "price": "7990",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "XL",
        "product-type": "T-Shirt",
        "description": "Black oversized graphic tee with a bold NVRMIND back print.",
        "quantity": 25
    },
    {
        "id": 5,
        "name": "NVRMIND Zip Hoodie",
        "price": "14990",
        "product-image": "",
        "product-site": "",
        "color": "Grey",
        "size": "L",
        "product-type": "Zip Hoodie",
        "description": "Grey zip-up hoodie with subtle NVRMIND branding and oversized fit.",
        "quantity": 15
    },
    {
        "id": 6,
        "name": "NVRMIND Streetwear Cap",
        "price": "5990",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "One Size",
        "product-type": "Cap",
        "description": "Black adjustable baseball cap with embroidered NVRMIND logo.",
        "quantity": 30
    },
    {
        "id": 7,
        "name": "NVRMIND Essential Hoodie",
        "price": "11990",
        "product-image": "",
        "product-site": "",
        "color": "White",
        "size": "M",
        "product-type": "Hoodie",
        "description": "Clean white oversized hoodie with minimalist black NVRMIND chest branding.",
        "quantity": 18
    },
    {
        "id": 8,
        "name": "NVRMIND Baggy Sweatpants",
        "price": "9990",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "L",
        "product-type": "Pants",
        "description": "Relaxed fit black sweatpants with NVRMIND logo detail.",
        "quantity": 22
    },
    {
        "id": 9,
        "name": "NVRMIND Logo Beanie",
        "price": "4990",
        "product-image": "",
        "product-site": "",
        "color": "Black",
        "size": "One Size",
        "product-type": "Beanie",
        "description": "Minimal black knitted beanie with NVRMIND embroidered branding.",
        "quantity": 28
    },
    {
        "id": 10,
        "name": "NVRMIND Long Sleeve",
        "price": "8490",
        "product-image": "",
        "product-site": "",
        "color": "White",
        "size": "XL",
        "product-type": "Long Sleeve",
        "description": "White oversized long sleeve shirt with bold NVRMIND streetwear graphics.",
        "quantity": 16
    }
]

const server = http.createServer((request, response) => {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    console.log(request.method, request.url)
    if (request.method === "OPTIONS") {

        response.writeHead(204);
        response.end();
        return;
    }
    const staticFiles = {
        "/style.css": { file: "../assets/css/style.css", contentType: "text/css; charset=utf-8" },
        "/app.js": { file: "../assets/javascript/app.js", contentType: "text/javascript; charset=utf-8" },
        "/footer.html": { file: "../assets/fetch/footer.html", contentType: "text/plain; charset=utf-8" },
        "/logo.png": { file: "../assets/logo/logo.png", contentType: "image/png; charset=utf-8" },
        "/logowhite.png": { file: "../assets/logo/logowhite.png", contentType: "image/png; charset=utf-8" },
        "/models_1.png": { file: "../assets/images/models/models_1.png", contentType: "image/png; charset=utf-8" },
        "/models_2.png": { file: "../assets/images/models/models_2.png", contentType: "image/png; charset=utf-8" },
        "/models_3.png": { file: "../assets/images/models/models_3.png", contentType: "image/png; charset=utf-8" },


    };
    const staticFile = staticFiles[request.url];
    if (request.method === "GET" && staticFile) {
        fs.readFile(path.join(__dirname, staticFile.file), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                response.end("A felület fájljai most nem elérhetők.");
                return;
            }
            response.writeHead(200, { "Content-Type": staticFile.contentType });
            response.end(content);
        });
        return;
    }


    const url = new URL(request.url, "http://localhost:3000");

    if (request.method === "GET" && url.pathname === "/") {
        fs.readFile(path.join(__dirname, "../assets/html/home.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                response.end("A felület fájljai most nem elérhetők.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }
    if (request.method === "GET" && url.pathname === "/") {
        fs.readFile(path.join(__dirname, "../assets/html/hoodies.html"), (error, content) => {
            if (error) {
                response.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                response.end("A felület fájljai most nem elérhetők.");
                return;
            }
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(content);
        });
        return;
    }

    // Products get point
    if (request.method === "GET" && request.url == "/") {
        fs.readFile(path.join(__dirname, "../assets/products/products.json"), (error, content) => {
        if (error) {
                response.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                response.end("A felület fájljai most nem elérhetők.");
                return;
        }
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(products));
    });
    return;

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Page Not Found");
    return;
    }
});
server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});