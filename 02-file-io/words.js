import { readFile, writeFile } from 'node:fs/promises';

const [inputPath, outputPath] = process.argv.slice(2);
const input = process.argv.slice(2);

if (input.length !== 2) {
    console.error("Usage: node words.js [Input path] [Output path]");
    process.exit(1);
}
let words;
try {
    words = (await readFile(inputPath, 'utf8')).toLowerCase().match(/[\p{L}']+/gu) ?? [];
    const counts = new Map();

    let total = 0
    for (const word of words) {
        counts.set(word, (counts.get(word) ?? 0) + 1);
        total += 1
    }

    const top5 = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5);
    let output = "Top 5 words by frequency\n";

    top5.forEach(([word, count]) => {
        output += `${word} : ${count}\n`;
    });
    output += `Total word count: ${total}`
    await writeFile(outputPath, output);
} catch (error) {
    if (error.code === "ENOENT") {
        console.error(`File not found: ${error.path}`);
    } else {
        console.error(error.message);
    }
    process.exit(1);
}