# Hello.js
A script for printing command-line arguments and the `PORT` environment variable.  

The script uses `process` for referring to command-line arguments (`process.argv`) and environment variables (`process.env`). Arguments change what the program does while environment variables are set by whatever starts the program (a shell, Docker, a cloud platform). The first two entries in `process.argv` are the path to the node binary and the path to the script so they are removed using `slice(2)` since they are not needed for argument parsing.

## Usage
```bash
[PORT=<number>] node hello.js [arguments]
```
### Examples
```text
$ node hello.js # no arguments
args:  []
PORT env:  (not set)
$ node hello.js foo bar # some arguments
args:  [ 'foo', 'bar' ]
PORT env:  (not set)
$ PORT=3000 node hello.js # environment variable usage
args:  []
PORT env:  3000
```

## What I learned
- Obtaining command-line arguments using `process.argv` while also removing unnecessary parts of the command.
- Environment variables exist so that the process can be run on different platforms with different settings without changing any code.
