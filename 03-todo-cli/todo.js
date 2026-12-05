import fs from "node:fs/promises";

const TODOS_FILE = "todos.json";

const USAGE = "Usage: node todo.js add <text> | remove <integer> | check <integer> | list";

function toIndex(todos, raw) {
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > todos.length) {
        throw new Error(`Invalid item number: ${raw}`);
    }
    return n - 1;
}


// To and from json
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

// Commands
function addTodo(todos, item) { 
    const nextId = Math.max(0, ...todos.map(todo => todo.id)) + 1;
    todos.push({ id: nextId, title: item, done: false});
}

function removeTodo(todos, raw) { 
    todos.splice(toIndex(todos, raw), 1);
}

function checkTodo(todos, raw) { 
    const index = toIndex(todos, raw);
    todos[index].done = !todos[index].done;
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

async function main() {
    // Get data:
    const todos = await loadTodos();

    // Switch case for commands
    const args = process.argv.slice(2);
    switch (args[0]) {
        case "add":
            if (!item?.trim()) throw new Error("Missing todo text");
            addTodo(todos, args[1]);
            await saveTodos(todos);
            break;
        case "remove":
            removeTodo(todos, args[1]);
            await saveTodos(todos);
            break;
        case "check":
            checkTodo(todos, args[1]);
            await saveTodos(todos);
            break;
        case "list":
            listTodos(todos);
            break;
        default:
            throw new Error(USAGE);
    }
}

main().catch(err => { console.error(err.message); process.exit(1); });
