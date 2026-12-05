# Words.js
A small program for counting words in a file made using Node.js. The program outputs the top five words by frequency and the total word count of the input file in a text file. Error handling was implemented for edge cases such as missing input file, missing arguments and unwritable output path.  

The script counts only consecutive letters and apostrophes as words. Numbers and other special characters are dropped. Case is also ignored for word counting. A known limitation with adding apostrophes for word counting is that `'hello'` among other edge cases is counted as distinct from `hello`.
## Usage
```bash
node words.js <input file> <output file>
```
### Example
Example output of a file full of Lorem Ipsum, written to a text file.  
  
`output.txt`
```text
Top 5 words by frequency
sed : 25
id : 17
et : 17
eget : 16
vitae : 15
Total word count: 1000
```
## What I learned
- How `await` works in JavaScript: it pauses the function it is in until the Promise resolves while the other code can keep running.
- Exit code zero tells whatever ran the script that it was a success and exit code one means that it ended in an error.
- How to do simple regex by matching consecutive letters.
- How to do simple file I/O with Node.js where I handled `ENOENT` (File not found) errors.
- Writing also fails when for example the program tries to write to a file which is inside a folder that doesn't exist.
