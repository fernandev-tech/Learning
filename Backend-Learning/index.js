import { introduceUser, name, profession, } from "./user.js"
console.log("Name, Profession, age and a short description:\n")

const age = 18

console.log(`My name's ${name}. I'm a ${profession} and I am ${age}.`)

const introd = introduceUser()
console.log(introd)

/*

node index.js

*/