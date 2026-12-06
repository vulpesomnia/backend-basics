import http from "node:http";

const PORT = Number(process.env.PORT) || 3000;

function send(res, status, body, headers = {}) {
    res.statusCode = status;
    for (let [type, content] of Object.entries(headers)) {
        res.setHeader(type, content);
    }
    return res.end(body);
}

http.createServer((req, res) => {
    if (req.url === "/health") {
        if (req.method === "GET") {
            return send(res, 200, JSON.stringify({ok: true}), {"Content-Type": "application/json"});
        } else {
            return send(res, 405, "Not allowed.", {"Allow": "GET", "Content-Type" : "text/plain"});
        }
    } else if (req.url === "/") {
        if (req.method === "GET") {
            return end(res, 200, "Hello World!", {"Content-Type": "text/plain"});
        } else {
            return send(res, 405, "Not allowed.", {"Allow": "GET", "Content-Type" : "text/plain"});
        }
    } else {
        return send(res, 404, "Not found", {"Content-Type": "text/plain"});
    }
}).listen(PORT, () => console.log(`Listening on port ${PORT}.`));