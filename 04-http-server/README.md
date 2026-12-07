# Server.js
An HTTP server built on Node's `node:http` module. The server implements an API for managing todos.


## Usage
### Start Server
The default port is 3000 for the server.
```bash
[PORT=<number>] node server.js
```

### Routes
| Method | Path | Description | Success | Possible Errors |
| ------ | ---- | ----------- | ------- | ------ |
| GET    | `/` | Returns a greeting | `200` | - |
| GET   | `/health` | Returns JSON object `{"ok" : true}` | `200` | - |
| GET    | `/todos` | Returns todo list from `todos.json` | `200` | `500` |
| POST   | `/todos` | Add new item to todo list and save it to `todos.json` | `201` | `400`, `500` |

Unknown paths return status code `404` and unsupported methods in a known path return status code `405` with an `Allow` header.

The POST request for `/todos` requires a body with a JSON object with a non-empty string `title`.
### Example Requests
```bash
curl -i localhost:3000/health # GET request
curl -i -X POST localhost:3000/todos -H 'Content-Type: application/json' -d '{ "title": "Buy groceries" }' # POST request
```

## What I learned
- What HTTP methods there are and how to use them.
- How to collect the request body since it's a stream.
- What HTTP status codes mean: 400 being the client's fault and 500 being the server's fault.
- How race conditions work: an `await` makes it so a new request can be processed before the current one finishes, which can result in unwanted behavior.

## Limitations
Concurrent `POST` requests can overwrite each other: every client receives `201 Created`, but only the last write survives in `todos.json`.
