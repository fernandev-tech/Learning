import { writeFile } from "node:fs/promises";

await writeFile("student.txt", "Fernando");

console.log("First operation completed!");

console.log("Second operation completed!");

// node files.js