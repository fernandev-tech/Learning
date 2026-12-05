# Módulos Nativos do Node

## 1. Primeiro módulo: `fs`

`fs` significa File System.

É o módulo nativo que permite interagir com o sistema de ficheiros do computador.

Por exemplo, podemos utilizá-lo para ler e escrever ficheiros.

Vamos começar com uma pequena experiência.

Cria um ficheiro chamado files.js na pasta do nosso projeto.

Depois, coloca nele:

```js
import { writeFile } from "node:fs/promises";

await writeFile("message.txt", "Hello from Node.js!");

console.log("File created successfully!");
```
E executa no terminal

```js
node files.js
```

Depois verifica a pasta do projeto.

Deverás encontrar um novo ficheiro chamado message.txt, com o conteúdo:

```bash
Hello from Node.js!
```

O que acabaste de utilizar?

- node:fs/promises: módulo nativo para operações com ficheiros usando Promises.
- writeFile(): função que escreve conteúdo num ficheiro.
- await: espera que a operação termine antes de continuar.
- console.log(): apresenta a mensagem no terminal.

Interpretação do código:

```js
import { writeFile } from "node:fs/promises";
```

`writeFile`

É uma função disponibilizada pelo módulo fs/promises. A sua responsabilidade é escrever conteúdo num ficheiro.

`node:fs/promises`

É o caminho de importação de um módulo nativo do Node.js.

Vamos dividir o nome:
- `node`: identifica explicitamente um módulo nativo do Node.js.
- `fs` significa File System.
- promises disponibiliza as operações de ficheiros através de Promises.
Portanto, não é uma biblioteca que instalámos. Já vem com Node.js.

3. E esta parte?

```js
await writeFile("message.txt", "Hello from Node.js!");
```
Vamos interpretar:

- "message.txt": nome do ficheiro que queremos criar ou modificar.
- "Hello from Node.js!": conteúdo que queremos escrever.
- writeFile(): executa a operação de escrita.
- await: espera que a operação termine.