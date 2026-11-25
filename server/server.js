const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { url } = require("node:inspector");



const server = http.createServer((request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (request.method === "OPTIONS") {

    response.writeHead(204);
    response.end();
    return;
  }
  const staticFiles = {
    "css/style.css": { file: "style.css", contentType: "text/css; charset=utf-8" },
    "javascipt/app.js": { file: "app.js", contentType: "text/javascript; charset=utf-8" },
    "products/products.json": { file: "products.json", contentType: "application/json" },

  };
  const staticFile = staticFiles[request.url];
  console.log(request.method, request.url)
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

    if (request.method === "GET" && "index.html") {
      fs.readFile(path.join(__dirname, "index.html"), (error, content) => {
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
    return;
  }

  // Products get point
  if (request.method === "GET" && request.url == "/api/products") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(products));
    return;
  }

});
