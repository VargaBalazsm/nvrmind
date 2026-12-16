const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { url } = require("node:inspector");

let products = [
    {
        "id": 1,
        "name": "NVRMIND Oversized Hoodie",
        "price": "12990",
        "image": "oversized_hoodie.png",
        "color": "Black",
        "size": "L",
        "category": "Hoodie",
        "description": "Premium oversized black hoodie with original NVRMIND graffiti logo on the back.",
        "quantity": 20
    },
    {
        "id": 2,
        "name": "NVRMIND Essential T-Shirt",
        "price": "6990",
        "image": "essentials_tshirt.png",
        "color": "White",
        "size": "M",
        "category": "T-Shirt",
        "description": "Minimal white oversized T-shirt featuring the NVRMIND logo on the chest.",
        "quantity": 35
    },
    {
        "id": 3,
        "name": "NVRMIND Black Sweater",
        "price": "4690",
        "image": "black_sweater.png",
        "color": "Black",
        "size": "S",
        "category": "Sweater",
        "description": "Classic black sweater with a clean NVRMIND streetwear design.",
        "quantity": 20
    },
    {
        "id": 4,
        "name": "NVRMIND Graphic Tee",
        "price": "7990",
        "image": "graphic_tee.png",
        "color": "Black",
        "size": "XL",
        "category": "T-Shirt",
        "description": "Black oversized graphic tee with a bold NVRMIND back print.",
        "quantity": 25
    },
    {
        "id": 5,
        "name": "NVRMIND Zip Hoodie",
        "price": "14990",
        "image": "zip_hoodie.png",
        "color": "Grey",
        "size": "L",
        "category": "Zip Hoodie",
        "description": "Grey zip-up hoodie with subtle NVRMIND branding and oversized fit.",
        "quantity": 15
    },
    {
        "id": 6,
        "name": "NVRMIND Streetwear Cap",
        "price": "5990",
        "image": "streetwear_cap.png",
        "color": "Black",
        "size": "One Size",
        "category": "Cap",
        "description": "Black adjustable baseball cap with embroidered NVRMIND logo.",
        "quantity": 30
    },
    {
        "id": 7,
        "name": "NVRMIND Essential Hoodie",
        "price": "11990",
        "image": "essential_hoodie.png",
        "color": "White",
        "size": "M",
        "category": "Hoodie",
        "description": "Clean white oversized hoodie with minimalist black NVRMIND chest branding.",
        "quantity": 18
    },
    {
        "id": 8,
        "name": "NVRMIND Baggy Sweatpants",
        "price": "9990",
        "image": "baggy.png",
        "color": "Black",
        "size": "L",
        "category": "Pants",
        "description": "Relaxed fit black sweatpants with NVRMIND logo detail.",
        "quantity": 22
    },
    {
        "id": 9,
        "name": "NVRMIND Logo Beanie",
        "price": "4990",
        "image": "beanie.png",
        "color": "Black",
        "size": "One Size",
        "category": "Beanie",
        "description": "Minimal black knitted beanie with NVRMIND embroidered branding.",
        "quantity": 28
    },
    {
        "id": 10,
        "name": "NVRMIND Long Sleeve",
        "price": "8490",
        "image": "longsleeve.png",
        "color": "White",
        "size": "XL",
        "category": "Long Sleeve",
        "description": "White oversized long sleeve shirt with bold NVRMIND streetwear graphics.",
        "quantity": 16
    }
]

function sendNotFound(response) {
    fs.readFile(path.join(__dirname, "../assets/html/404.html"), (error, content) => {
        if (error) {
            console.error("Could not load the 404 page:", error);
            response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            response.end("Could not load the error page.");
            return;
        }
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        response.end(content);
    });
}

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
        "/footer.html": { file: "../assets/fetch/footer.html", contentType: "text/html; charset=utf-8" },
        "/hoodies.html": { file: "../assets/html/hoodies.html", contentType: "text/html; charset=utf-8" },
        "/products.html": { file: "../assets/html/products.html", contentType: "text/html; charset=utf-8" },
        "/about.html": { file: "../assets/html/about.html", contentType: "text/html; charset=utf-8" },
        "/tshirts.html": { file: "../assets/html/tshirts.html", contentType: "text/html; charset=utf-8" },
        "/sweater.html": { file: "../assets/html/sweater.html", contentType: "text/html; charset=utf-8" },
        "/ziphoodie.html": { file: "../assets/html/ziphoodie.html", contentType: "text/html; charset=utf-8" },
        "/caps.html": { file: "../assets/html/caps.html", contentType: "text/html; charset=utf-8" },
        "/pants.html": { file: "../assets/html/pants.html", contentType: "text/html; charset=utf-8" },
        "/beanie.html": { file: "../assets/html/beanie.html", contentType: "text/html; charset=utf-8" },
        "/longsleeve.html": { file: "../assets/html/longsleeve.html", contentType: "text/html; charset=utf-8" },
        "/cart.html": { file: "../assets/html/cart.html", contentType: "text/html; charset=utf-8" },





        "/essentials_tshirt.png": { file: "../assets/images/products/essentials_tshirt.png", contentType: "image/png; charset=utf-8" },
        "/oversized_hoodie.png": { file: "../assets/images/products/oversized_hoodie.png", contentType: "image/png; charset=utf-8" },
        "/baggy.png": { file: "../assets/images/products/baggy.png", contentType: "image/png; charset=utf-8" },
        "/black_sweater.png": { file: "../assets/images/products/black_sweater.png", contentType: "image/png; charset=utf-8" },
        "/graphic_tee.png": { file: "../assets/images/products/graphic_tee.png", contentType: "image/png; charset=utf-8" },
        "/longsleeve.png": { file: "../assets/images/products/longsleeve.png", contentType: "image/png; charset=utf-8" },
        "/streetwear_cap.png": { file: "../assets/images/products/streetwear_cap.png", contentType: "image/png; charset=utf-8" },
        "/zip_hoodie.png": { file: "../assets/images/products/zip_hoodie.png", contentType: "image/png; charset=utf-8" },
        "/beanie.png": { file: "../assets/images/products/beanie.png", contentType: "image/png; charset=utf-8" },
        "/essential_hoodie.png": { file: "../assets/images/products/essential_hoodie.png", contentType: "image/png; charset=utf-8" },
        "/about_us_pics.png": { file: "../assets/images/about_us_pics.png", contentType: "image/png; charset=utf-8" },


        "/logo.png": { file: "../assets/logo/logo.png", contentType: "image/png; charset=utf-8" },
        "/logowhite.png": { file: "../assets/logo/logowhite.png", contentType: "image/png; charset=utf-8" },
        "/banner.png": { file: "../assets/banner/banner.png", contentType: "image/png; charset=utf-8" },
        "/models_1.png": { file: "../assets/images/models/models_1.png", contentType: "image/png; charset=utf-8" },
        "/models_2.png": { file: "../assets/images/models/models_2.png", contentType: "image/png; charset=utf-8" },
        "/models_3.png": { file: "../assets/images/models/models_3.png", contentType: "image/png; charset=utf-8" },
        "/banner2.png": { file: "../assets/images/models/banner2.png", contentType: "image/png; charset=utf-8" },


    };
    const staticFile = staticFiles[request.url];
    if (request.method === "GET" && staticFile) {
        fs.readFile(path.join(__dirname, staticFile.file), (error, content) => {
            if (error) {
                if (error.code === "ENOENT") {
                    sendNotFound(response);
                    return;
                }
                console.error("Could not load static file:", error);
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
    if (request.method === "GET" && request.url === "/orderbyAscending") {
        const orderbyAscending = products.sort((a, b) => a.price - b.price);
        response.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
        });
        console.log(request.url)

        response.end(JSON.stringify(orderbyAscending))
        return;
    }
    if (request.method === "GET" && request.url === "/orderbyDescending") {
        const orderbyDescending = products.sort((a, b) => b.price - a.price);
        response.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
        });
        console.log(request.url)
        response.end(JSON.stringify(orderbyDescending))
        return;
    }
    if (request.method === "GET" && request.url === "/nameasc") {
        const orderByName = products.sort((a, b) => {
            if (a.name < b.name) {
                return -1;
            }
            if (a.name > b.name) {
                return 1;
            }
            if (a.name === b.name) {
                return 0;
            }
        });
        response.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
        });
        console.log(request.url)
        response.end(JSON.stringify(orderByName))
        return;
    }
    if (request.method === "GET" && url.pathname === "/searchcards") {
        const category = url.searchParams.get("category");

        const searchcards = products.filter(product =>
            product["category"] === category
        );

        response.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
        });

        response.end(JSON.stringify(searchcards));
        return;
    }
    if (request.method === "GET" && url.pathname === "/getcategories") {
        const categories = [];

        products.forEach(product => {
        const category = product["category"];

        if (!categories.includes(category)) {
            categories.push(category);
        }
        });

        response.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
        });

        response.end(JSON.stringify(categories));
        return;
    }
    if (request.method === "GET" && request.url == "/products.json") {
        response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify(products));
        console.log(products);
        return;
    }
    sendNotFound(response);
});
server.listen(3000, "127.0.0.1", () => {
    console.log("A szerver fut: http://127.0.0.1:3000");
});