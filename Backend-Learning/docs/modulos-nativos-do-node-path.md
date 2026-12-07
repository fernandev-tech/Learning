# Módulos Nativos do Node.js — Path

**Data:** 07/12/2026

## 1. Introdução ao módulo `path`

`path` é um módulo nativo do Node.js que permite trabalhar com caminhos de ficheiros e diretórios.

Com ele podemos construir, analisar e manipular caminhos de forma mais segura e consistente.

Uma das suas vantagens é tratar dos separadores de caminhos adequados ao sistema operativo.

Por exemplo:
- Linux utiliza `/`.
- Windows utiliza `\`.

O módulo `path` trata dessas diferenças quando utilizamos as suas funcionalidades apropriadas.

## 2. Importar o módulo

Para utilizar o módulo `path`, podemos fazer:

```js
import path from "node:path";
```

Aqui:

- `node:` identifica explicitamente um módulo nativo do Node.js.
- `path` é o módulo que queremos utilizar.
- `path` é também o nome que escolhemos para referenciar o módulo no nosso código.

Não precisamos de instalar este módulo com npm, pois já vem incluído no Node.js.

## 3. Juntar caminhos — `path.join()`

A função `path.join()` permite juntar vários segmentos para formar um caminho.

Exemplo:

```js
import path from "node:path";

const filePath = path.join("documents", "report.txt");

console.log(filePath);
```

Resultado no Linux:

```text
documents/report.txt
```

### Interpretação

- `"documents"`: primeiro segmento do caminho.
- `"report.txt"`: segundo segmento do caminho.
- `path.join()`: junta os segmentos e forma um caminho.
- `filePath`: variável que guarda o caminho resultante.

Uma vantagem de `path.join()` é tratar dos separadores adequados ao sistema operativo.

## 4. Obter a extensão — `path.extname()`

A função `path.extname()` permite obter a extensão de um ficheiro a partir do seu caminho.

Exemplo:

```js
import path from "node:path";

const filePath = "documents/report.pdf";

console.log(path.extname(filePath));
```

Resultado:

```text
.pdf
```

Neste exemplo, `path.extname()` identificou e devolveu a extensão do ficheiro.

## 5. Obter o nome do ficheiro — `path.basename()`

A função `path.basename()` permite obter o último segmento de um caminho, que normalmente corresponde ao nome do ficheiro.

Exemplo:

```js
import path from "node:path";

const filePath = "documents/report.pdf";

console.log(path.basename(filePath));
```

Resultado:

```text
report.pdf
```

## 6. Obter o diretório — `path.dirname()`

A função `path.dirname()` permite obter a parte do caminho correspondente ao diretório que contém o ficheiro.

Exemplo:

```js
import path from "node:path";

const filePath = "documents/report.pdf";

console.log(path.dirname(filePath));
```

Resultado:

```text
documents
```

## 7. Resumo das funcionalidades exploradas

| Função | Responsabilidade |
|---|---|
| `path.join()` | Junta segmentos para formar um caminho |
| `path.extname()` | Obtém a extensão de um ficheiro |
| `path.basename()` | Obtém o último segmento do caminho |
| `path.dirname()` | Obtém o diretório do caminho |

## 8. O que aprendemos?

O módulo `path` permite trabalhar com caminhos de ficheiros e diretórios sem precisar de manipular manualmente os separadores.

É útil quando precisamos de construir caminhos, identificar ficheiros ou analisar a localização de recursos dentro de um projeto.

Não precisamos de dominar todas as funcionalidades do módulo neste primeiro contacto. O importante foi compreender a sua finalidade e experimentar algumas das operações mais comuns.

## 9. Próxima etapa

Com o primeiro contacto com os módulos nativos `fs` e `path`, concluímos a exploração básica dos módulos nativos prevista no nosso roadmap.

**Próxima etapa: Express.js — começar a construir servidores e APIs HTTP com Node.js.**