import http from "node:http";

const PORT = process.env.PORT ?? 3000;

http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/health") {
        res.setHeader("Content-Type", "application/json");
        return res.end(JSON.stringify({ ok: true}));
    }
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Not found");
}).listen(PORT, () => console.log(`Listening on port ${PORT}.`));