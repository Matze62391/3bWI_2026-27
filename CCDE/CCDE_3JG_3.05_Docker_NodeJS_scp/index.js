const http = require("http");
const fs = require("fs");
const path = require("path");

const mottoPath = path.join(__dirname, "motto.txt");

const server = http.createServer((req, res) => {
    const motto = fs.existsSync(mottoPath)
    ? fs.readFileSync(mottoPath, "utf8").trim()
    : "Kein Motto gefunden";

    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Node.js im Container läuft!\nAktuelles Motto: ${motto}\n`);
});

// Define the port to listen on
const PORT = 3000;
const SERVER_IP_ADDR = '0.0.0.0';

// Start the server and listen on the specified port
server.listen(PORT, SERVER_IP_ADDR, () => {
    console.log(`Server running at http://${SERVER_IP_ADDR}:${PORT}/`);
});
