import { createServer } from "node:http";

const server = createServer((req, res) => {
    res.end("Hello from Node.js Server!");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

