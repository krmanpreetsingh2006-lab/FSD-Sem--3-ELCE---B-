const fs =require('fs');

fs.writeFileSync("notes.txt", "Hello World");

const data = fs.readFileSync("notes.txt",{encoding:"utf-8"});
// console.log(data);

fs.appendFileSync("notes.txt", " Hello Node.js");
const newData = fs.readFileSync("notes.txt",{encoding:"utf-8"});
console.log(newData);

fs.rmSync("notes.txt");