import http from "node:http";
import fs from "node:fs/promises";

const PORT = Number(process.env.PORT) || 3000;
const TODOS_FILE = "todos.json";

function send(res, status, body, headers = {}) {
    res.statusCode = status;
    for (let [type, content] of Object.entries(headers)) {
        res.setHeader(type, content);
    }
    return res.end(body);
}

async function parseRequest(req) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    return Buffer.concat(chunks).toString("utf8");
}

http.createServer(async (req, res) => {
    try {
        if (req.url === "/health") {
            if (req.method === "GET") {
                return send(res, 200, JSON.stringify({ ok: true }), { "Content-Type": "application/json" });
            } else {
                return send(res, 405, "Not allowed", { "Allow": "GET", "Content-Type": "text/plain" });
            }
        } else if (req.url === "/") {
            if (req.method === "GET") {
                return send(res, 200, "Hello World!", { "Content-Type": "text/plain" });
            } else {
                return send(res, 405, "Not allowed", { "Allow": "GET", "Content-Type": "text/plain" });
            }
        } else if (req.url === "/todos") {
            if (req.method === "GET") {
                const todos = await loadTodos();
                return send(res, 200, JSON.stringify(todos), { "Content-Type": "application/json" });
            } else if (req.method === "POST") {
                const todos = await loadTodos();
                let newTodo;
                try {
                    const data = JSON.parse(await parseRequest(req));
                    if (typeof data?.title !== "string" || !data.title.trim()) {
                        throw new Error("Body must be JSON with a non-empty string 'title'.");
                    }
                    newTodo = addTodo(todos, data.title);
                } catch (error) {
                    return send(res, 400, error.message, { "Content-Type": "text/plain" });
                }
                await saveTodos(todos);
                return send(res, 201, JSON.stringify(newTodo), { "Content-Type": "application/json" });
            } else {
                return send(res, 405, "Not allowed", { "Allow": "GET, POST", "Content-Type": "text/plain" });
            }
        } else {
            return send(res, 404, "Not found", { "Content-Type": "text/plain" });
        }
    } catch (error) {
        console.error(error);
        return send(res, 500, "Internal Server Error", { "Content-Type": "text/plain" });
    }
}).listen(PORT, () => console.log(`Listening on port ${PORT}.`));


// TODO Logic:
async function loadTodos() {
    try {
        return JSON.parse(await fs.readFile(TODOS_FILE, "utf8") || "[]");
    } catch (error) {
        if (error.code === "ENOENT") {
            return []
        }
        throw error;
    }
}
async function saveTodos(todos) {
    await fs.writeFile(TODOS_FILE, JSON.stringify(todos, null, 2));
}

function addTodo(todos, item) { 
    if (!item?.trim()) throw new Error("Missing todo text");
    const nextId = Math.max(0, ...todos.map(todo => todo.id)) + 1;
    const newTodo = { id: nextId, title: item, done: false};
    todos.push(newTodo);
    return newTodo;
}