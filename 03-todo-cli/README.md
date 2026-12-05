# Todo.js
A small command-line todo manager in Node.js.
It adds, lists, checks off and removes items, and stores them in a local JSON file.
Built to practice async file I/O, argument parsing and centralized error handling.
## Usage
```bash
node todo.js add <text>       # add an item
node todo.js list             # show all items
node todo.js check <number>   # toggle done / not done
node todo.js remove <number>  # delete an item
```

`<number>` is the position shown by `list`.

### Example

```bash
$ node todo.js add "Buy groceries"
$ node todo.js list
- Todo List -
1 [ ] Buy groceries
$ node todo.js check 1
$ node todo.js list
- Todo List -
1 [X] Buy groceries
```
Items are stored in `todos.json` in the folder you run the command from.
