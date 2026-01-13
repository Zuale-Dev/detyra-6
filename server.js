const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/login.html') {
        fs.readFile(path.join(__dirname, 'login.html'), (err, data) => {
            if (err) {
                res.writeHead(404, {'Content-Type': 'text/plain'});
                res.end("Gabim: Skedari login.html nuk u gjet!");
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
    } 

    else if (req.method === 'POST' && req.url === '/login') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end("Success");
    } 

    else {
        res.writeHead(404);
        res.end("Faqja nuk egziston. Shko te /login.html");
    }
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Serveri eshte aktiv ne: http://localhost:${PORT}/login.html`);
});