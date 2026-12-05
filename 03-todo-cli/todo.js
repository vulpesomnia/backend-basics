import fs from "node:fs";

const TODOS_FILE = "todos.json";

// To and from json
async function loadTodos() { 
    fs.readFile(TODOS_FILE, "utf8", (err, data) => {
        if (err) {
            console.error(err);
            process.exit(1);
        }
        return JSON.parse(data ?? "[]");
    });
}
async function saveTodos(todos) { 
    fs.writeFile(TODOS_FILE, todos, (err) => {
        if (err) {
            console.error(err);
            process.exit(1);
        }
    });
 }

// Commands
async function addTodo(todos, item) { }
async function removeTodo(todos, item) { }
async function checkTodo(todos, item) { }
async function listTodos(todos) { }

let todos;
// Get data:
try {
    todos = await loadTodos();
} catch (error) {
    if (error.code === "ENOENT") {
        console.error("No 'todos.json' file found.");
        process.exit(1);
    }
}
// Data format:
// [{ "id": 1, "title": "Buy milk", "done": false }]

// Switch case for commands
const args = process.argv.slice(2);
switch(args[0]) {
    case "add":
        try {
            addTodo(todos, args[1]);
        } catch (error) {
            console.error(error);
            process.exit(1);
        }
        break;
    case "remove":
        break;
    case "done":
        break;
    case "list":
        break;
    default:
        console.error("Usage: node todo.js [add/remove/done/list] [string/number]")
        process.exit(1);
}
