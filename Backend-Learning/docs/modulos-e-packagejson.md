# Node.js — Módulos e package.json

## 1. O que é um módulo?

Um **módulo é um ficheiro JavaScript que contém código organizado e que pode partilhar funcionalidades com outros ficheiros.**

Por exemplo:

- `user.js`: funcionalidades relacionadas com utilizadores.
- `math.js`: funções matemáticas.
- `database.js`: funcionalidades relacionadas com a base de dados.

Cada módulo pode disponibilizar funcionalidades para serem utilizadas noutros módulos.

## 2. Import e Export

`import` e `export` são declarações de módulo (*module declarations*) que fazem parte do JavaScript moderno, definido pelo ECMAScript.

Permitem partilhar e reutilizar código entre módulos.

### Export

Utilizamos `export` para disponibilizar uma funcionalidade de um módulo.

```js
// math.js

export function sum(a, b) {
  return a + b;
}
```

### Import

Utilizamos `import` para aceder a uma funcionalidade disponibilizada por outro módulo.

```js
// index.js

import { sum } from "./math.js";

const result = sum(10, 20);

console.log(result); // 30
```

**Distinção importante:**

- ECMAScript define a sintaxe e o funcionamento dos módulos.
- Node.js implementa suporte a esses módulos no seu ambiente de execução.

Estes conceitos não são exclusivos do React ou Next.js.

---

## 3. O que é package.json?

O `package.json` é um ficheiro de configuração e descrição de um projeto Node.js/npm.

Pode guardar informações como:

- Nome e versão do projeto.
- Descrição.
- Sistema de módulos utilizado.
- Dependências instaladas.
- Scripts para executar tarefas.

**Importante:** o `package.json` não serve apenas para projetos que utilizam bibliotecas ou frameworks. Também pode existir num projeto sem qualquer dependência externa.

### Como criar?

Executamos no terminal:

```bash
npm init -y
```

Este comando inicializa um projeto npm e cria automaticamente o ficheiro `package.json`, utilizando valores predefinidos.

O `-y` significa aceitar automaticamente as opções sugeridas.

### Exemplo simplificado

```json
{
  "name": "backend-learning",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {},
  "author": "",
  "license": "ISC"
}
```

## 4. É obrigatório ter package.json?

Não!

Podemos executar JavaScript com Node.js sem ter um `package.json`.

Por exemplo:

```bash
node index.js
```

O Node.js não exige esse ficheiro para executar um programa JavaScript.

Também podemos utilizar módulos ES sem `package.json`, utilizando a extensão `.mjs`.

No entanto, o `package.json` é muito útil para organizar configurações, dependências e scripts do projeto.

---

## 5. O que significa "type": "module"?

O Node.js suporta dois sistemas principais de módulos:

| Sistema | Sintaxe |
|---|---|
| ES Modules (ESM) | `import` e `export` |
| CommonJS (CJS) | `require()` e `module.exports` |

Quando utilizamos ficheiros `.js`, o Node.js precisa de determinar qual sistema de módulos deve interpretar.

Ao acrescentarmos `"type": "module"` no `package.json`, indicamos que os ficheiros `.js` daquele pacote devem ser interpretados como ES Modules.

### Exemplo

```json
{
  "name": "backend-learning",
  "version": "1.0.0",
  "type": "module"
}
```

Agora podemos utilizar normalmente:

```js
import { sum } from "./math.js";

export function sum(a, b) {
  return a + b;
}
```

### Alternativa: extensão .mjs

Também podemos utilizar a extensão `.mjs` para identificar diretamente um ficheiro como ES Module, sem depender da configuração `"type": "module"`.

---

## 6. Resumo para revisão

- **Módulo:** ficheiro JavaScript que organiza código e pode disponibilizar funcionalidades para outros módulos.
- **export:** disponibiliza funcionalidades de um módulo.
- **import:** permite utilizar funcionalidades de outro módulo.
- **package.json:** ficheiro que descreve e configura um projeto Node.js/npm.
- **npm init -y:** inicializa o projeto npm e cria o `package.json`.
- **type: module:** indica que os ficheiros `.js` do pacote utilizam ES Modules.

### Ideia principal

Não precisamos de instalar Express, Prisma ou outras bibliotecas para trabalhar com módulos ou ter um `package.json`.

Podemos começar com JavaScript puro e organizar o nosso código em vários módulos.