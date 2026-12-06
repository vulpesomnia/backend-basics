# Todo.js
A small command-line todo manager in Node.js.
It adds, lists, checks off and removes items, and stores them in a local JSON file.  

Todo list numbers are positions so they change after `remove`. If `todos.json` is missing the program starts with an empty list. The `id` of todos is stored and not used currently.

## Usage

```bash
node todo.js add <text>       # add an item
node todo.js list             # show all items
node todo.js check <number>   # toggle done / not done
node todo.js remove <number>  # delete an item
```

`<number>` is the position shown by `list`.

### Example

```text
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

## What I learned
- How to implement centralized error handling by throwing errors and catching them at the top level.
- How asynchronous functions can be used for I/O handling with `await`: `writeFile` has to be awaited to handle its errors.
- JSON handling using the methods `JSON.parse` and `JSON.stringify`. Empty files need handling since `JSON.parse("")` throws an error.
