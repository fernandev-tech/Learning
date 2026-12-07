# Módulos Nativos do Node.js

## 1. Primeiro módulo: `fs`

`fs` significa **File System**.

É o módulo nativo que permite interagir com o sistema de ficheiros do computador.

Com ele podemos:

- Criar e escrever ficheiros.
- Ler o conteúdo de ficheiros.
- Acrescentar conteúdo a ficheiros existentes.
- Criar diretórios (pastas).
- Eliminar ficheiros.
- Renomear e mover ficheiros.

O `fs` já vem incluído no Node.js, portanto não precisamos de o instalar com `npm`.

### 1.1. Importar o módulo

Vamos utilizar a versão baseada em Promises:

```js
import { writeFile } from "node:fs/promises";
```

Vamos dividir o caminho de importação:

- `node:` identifica explicitamente um módulo nativo do Node.js.
- `fs` significa File System.
- `promises` disponibiliza operações de ficheiros através de Promises.

Portanto, `node:fs/promises` não é uma biblioteca que instalámos. Já vem com Node.js.

## 2. Escrever ficheiros — `writeFile()`

A função `writeFile()` permite escrever conteúdo num ficheiro.

Se o ficheiro ainda não existir, será criado. Se já existir, o conteúdo anterior será substituído por padrão.

Vamos experimentar!

Cria um ficheiro chamado `files.js` na pasta do nosso projeto.

Depois, coloca nele:

```js
import { writeFile } from "node:fs/promises";

await writeFile("message.txt", "Hello from Node.js!");

console.log("File created successfully!");
```

Executa no terminal:

```bash
node files.js
```

Depois verifica a pasta do projeto.

Deverás encontrar um novo ficheiro chamado `message.txt`, com o conteúdo:

```text
Hello from Node.js!
```

### O que acabaste de utilizar?

- `node:fs/promises`: módulo nativo para operações com ficheiros usando Promises.
- `writeFile()`: função que escreve conteúdo num ficheiro.
- `await`: espera que a operação termine antes de continuar aquela sequência de código.
- `console.log()`: apresenta a mensagem no terminal.

### Interpretação do código

```js
await writeFile("message.txt", "Hello from Node.js!");
```

Vamos interpretar:

- `"message.txt"`: nome do ficheiro que queremos criar ou modificar.
- `"Hello from Node.js!"`: conteúdo que queremos escrever.
- `writeFile()`: executa a operação de escrita.
- `await`: espera que a operação termine.

O `await` não bloqueia o Node.js inteiro. Suspende a continuação da sequência de código que está a aguardar, permitindo que o Node continue a tratar outras tarefas.

## 3. Ler ficheiros — `readFile()`

A função `readFile()` permite ler o conteúdo de um ficheiro existente.

Vamos experimentar!

```js
import { readFile } from "node:fs/promises";

const content = await readFile("message.txt", "utf-8");

console.log(content);
```

Executa:

```bash
node files.js
```

Resultado esperado:

```text
Hello from Node.js!
```

### O que significa `"utf-8"`?

É a codificação utilizada para interpretar os dados do ficheiro como texto.

Quando utilizamos `"utf-8"`, recebemos uma string com o conteúdo do ficheiro.

**E se removermos `"utf-8"`?**

```js
const content = await readFile("message.txt");

console.log(content);
```

Neste caso, o Node devolve um `Buffer`.

Um Buffer representa dados binários armazenados na memória.

Exemplo de resultado:

```text
<Buffer 48 65 6c 6c 6f 20 66 72 6f 6d 20 4e 6f 64 65 2e 6a 73 21>
```

Cada valor representa um byte dos dados do ficheiro.

## 4. Acrescentar conteúdo — `appendFile()`

A função `appendFile()` permite acrescentar conteúdo ao que já existe num ficheiro, sem substituir o conteúdo anterior.

Vamos experimentar:

```js
import { appendFile } from "node:fs/promises";

await appendFile("message.txt", "\nLearning Node.js is fun!");

console.log("Content added successfully!");
```

Executa:

```bash
node files.js
```

O conteúdo de `message.txt` ficará assim:

```text
Hello from Node.js!
Learning Node.js is fun!
```

**Diferença entre `writeFile()` e `appendFile()`:**

- `writeFile()`: substitui o conteúdo anterior por padrão.
- `appendFile()`: acrescenta conteúdo ao final do ficheiro.

Nota: se o ficheiro não existir, `appendFile()` também poderá criá-lo.

## 5. Criar diretórios — `mkdir()`

A função `mkdir()` permite criar diretórios (pastas) no sistema de ficheiros.

Exemplo:

```js
import { mkdir } from "node:fs/promises";

await mkdir("documents");

console.log("Directory created successfully!");
```

Executa:

```bash
node files.js
```

Depois verifica se apareceu uma pasta chamada `documents` no projeto.

**Atenção:** por padrão, se o diretório já existir, a operação poderá gerar um erro.

## 6. Eliminar ficheiros — `unlink()`

A função `unlink()` permite eliminar um ficheiro.

Exemplo:

```js
import { unlink } from "node:fs/promises";

await unlink("message.txt");

console.log("File deleted successfully!");
```

Depois de executar, o ficheiro `message.txt` deixará de existir.

**Atenção:** se o ficheiro não existir, a operação poderá gerar um erro.

## 7. Renomear ou mover ficheiros — `rename()`

A função `rename()` permite alterar o nome de um ficheiro ou movê-lo para outro caminho.

Exemplo:

```js
import { rename } from "node:fs/promises";

await rename("message.txt", "new-message.txt");

console.log("File renamed successfully!");
```

Neste exemplo, `message.txt` passa a chamar-se `new-message.txt`.

Também podemos mover um ficheiro para outro diretório, indicando o novo caminho:

```js
await rename("new-message.txt", "documents/new-message.txt");
```

Neste caso, o ficheiro será movido para a pasta `documents`.

## 8. Resumo das operações exploradas

| Função | Responsabilidade |
|---|---|
| `writeFile()` | Escrever ou substituir conteúdo num ficheiro |
| `readFile()` | Ler o conteúdo de um ficheiro |
| `appendFile()` | Acrescentar conteúdo a um ficheiro |
| `mkdir()` | Criar diretórios |
| `unlink()` | Eliminar ficheiros |
| `rename()` | Renomear ou mover ficheiros |

## 9. O que aprendemos?

O módulo `fs` permite que aplicações Node.js interajam com o sistema de ficheiros do computador ou do servidor onde estão a ser executadas.

Estas funcionalidades são úteis em diferentes tipos de desenvolvimento, incluindo backend e aplicações desktop.

No backend, por exemplo, podemos utilizá-las para guardar ficheiros enviados pelos utilizadores, ler configurações e gerar documentos.

Não precisamos de dominar todas as funcionalidades do `fs` neste primeiro contacto. O importante é conhecer as suas capacidades e compreender para que servem as operações principais.

**Próximo módulo: `path` — trabalhar com caminhos de ficheiros e diretórios.**