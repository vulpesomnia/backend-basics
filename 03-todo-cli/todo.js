import fs from "node:fs/promises";

const TODOS_FILE = "todos.json";

// To and from json
async function loadTodos() { 
    try {
        return JSON.parse(await fs.readFile(TODOS_FILE, "utf8") || "[]");
    } catch (error) {
        if (error.code === "ENOENT") {
            console.error("No 'todos.json' file found.");
        }
        console.error(error.message);
        process.exit(1);
    }
}
async function saveTodos(todos) {
        fs.writeFile(TODOS_FILE, JSON.stringify(todos), (err) => {
            if (err) {
                console.error(err.message);
                process.exit(1);
            }
        });
}

// Commands
async function addTodo(todos, item) { 
    const nextId = Math.max(0, ...todos.map(todo => todo.id)) + 1;
    todos.push({ id: nextId, title: item, done: false});
}

async function removeTodo(todos, index) { 
    if (todos.length !== 0) {
        if (todos.length < index || index < 1) {
            console.error("Index out of bounds!");
            process.exit(1);
        }
        todos.splice(index - 1, 1);
    } else {
        console.error("Todo list is empty!");
        process.exit(1);
    }
}

async function checkTodo(todos, index) { 
    if (todos.length !== 0) {
        if (todos.length < index || index < 1) {
            console.error("Index out of bounds!");
            process.exit(1);
        }
        todos[index - 1].done = !todos[index - 1].done;
    } else {
        console.error("Todo list is empty!");
        process.exit(1);
    }
}

function listTodos(todos) {
    if (todos.length === 0) {
        console.log("Todo list is empty.")
    } else {
        console.log("- Todo List -");
        for (const [index, todo] of todos.entries()) {
            console.log(`${index + 1} [${todo.done ? "X" : " "}] ${todo.title}`);
        }
    }
}

// Get data:
let todos = await loadTodos();
// Data format:
// [{ "id": 1, "title": "Buy milk", "done": false }]

// Switch case for commands
const args = process.argv.slice(2);
switch (args[0]) {
    case "add":
        if (typeof args[1] == "string") {
            addTodo(todos, args[1]);
        } else {
            console.error("Usage: node todo.js [add/remove/check/list] [string/number]")
            process.exit(1);
        }
        break;
    case "remove":
        if (typeof parseInt(args[1]) == "number") {
            removeTodo(todos, args[1]);
        } else {
            console.error("Usage: node todo.js [add/remove/check/list] [string/number]")
            process.exit(1);
        }
        break;
    case "check":
        if (typeof parseInt(args[1]) == "number") {
            removeTodo(todos, args[1]);
        } else {
            console.error("Usage: node todo.js [add/remove/check/list] [string/number]")
            process.exit(1);
        }
        checkTodo(todos, args[1]);
        break;
    case "list":
        listTodos(todos);
        break;
    default:
        console.error("Usage: node todo.js [add/remove/check/list] [string/number]")
        process.exit(1);
}

saveTodos(todos);
