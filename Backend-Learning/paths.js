import path from "node:path";

const filePath = path.join("documents", "report.txt");

console.log(filePath);

/*
node:path: importa o módulo nativo.
path: nome que demos ao módulo importado.
path.join(): junta segmentos para formar um caminho válido.
filePath: guarda o caminho resultante.*/