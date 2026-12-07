import { writeFile, readFile, appendFile, mkdir } from "node:fs/promises";

// Criar o ficheiro
await writeFile("message.txt", "Fernando");

console.log("First operation completed!");

console.log("Second operation completed!");

// Ler informação do ficheiro
const content = await readFile("message.txt", "utf-8");

console.log(content);

// Acrescentar conteúdo

await appendFile("message.txt", "\n Adicionando conteúdo")

console.log(content)

await appendFile("message.txt", "\nLearning Node.js is fun!");

console.log("Content added successfully!");

console.log(content);

await mkdir("documents")
console.log("Directory created successfully!");

// node files.js