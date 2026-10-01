import fs from 'fs'

// fs.readStream = fs.createReadStream("notes.txt",(chunk)=>{
//     console.log("Data Received: ");
//     console.log(chunk);
// })

const readStream = fs.createReadStream("notes.txt")
readStream.on("data",(chunk)=>{
    console.log("Data Received: ");
   console.log(chunk);
})

readStream.on("end", ()=>{
    console.log("Data end");
})

readStream.on("error",(error)=>{
    console.log(error);
})

const writeStream = fs.createWriteStream("output.txt")
writeStream.on("finish",()=>{
    console.log("Write operation Finish");
})

readStream.pipe(writeStream)