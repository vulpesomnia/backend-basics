# Hello.js
I ran the attached `hello.js` script with node in three different ways:
```bash
node hello.js
node hello.js foo bar
PORT=3000 node hello.js
```
The results were:
```bash
# First command:
args:  []
PORT env:  (not set)
# Second command:
args:  [ 'foo', 'bar' ]
PORT env:  (not set)
# Third command:
args:  []
PORT env:  3000
```

The script is able to reference environment variables such as `PORT` and `argv` gives command arguments which are read in the script. The first two entries in `argv` are the path to the node binary and the path to the script so they are sliced.
