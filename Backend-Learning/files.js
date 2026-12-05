import { writeFile, readFile } from "node:fs/promises";

await writeFile("message.txt", "Fernando");

console.log("First operation completed!");

console.log("Second operation completed!");

// Ler dado
const content = await readFile("message.txt", "utf-8");

console.log(content);

// node files.js