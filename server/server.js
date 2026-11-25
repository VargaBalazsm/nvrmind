const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { url } = require("node:inspector");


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
        "/navbar.html": { file: "../assets/fetch/navbar.html", contentType: "text/plain; charset=utf-8" },
        "/footer.html": { file: "../assets/fetch/footer.html", contentType: "text/plain; charset=utf-8" },
        "/logo.png": { file: "../assets/logo/logo.png", contentType: "image/png; charset=utf-8" },
        "/models_2.png": { file: "../assets/images/models/models_2.png", contentType: "image/png; charset=utf-8" },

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