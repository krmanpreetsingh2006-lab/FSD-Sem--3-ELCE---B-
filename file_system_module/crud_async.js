import fs from 'fs';

fs.writeFile("notes.txt", "Hello Harsh!", (err) => {
    if(err){
        console.log(err);
        return;
    }
    console.log("File created successfully");
});

fs.readFile("notes.txt",(err,data) =>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Data :", data.toString('utf8'));
});

fs.appendFile("notes.txt","Deep Learning is the Future of AI",(err) =>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Data appended successfully");
})

fs.rm("notes.txt", (err) => {
    if(err){
        console.log(err);
        return;
    }
    console.log("File deleted");
});