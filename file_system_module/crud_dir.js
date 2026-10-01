import fs from 'fs';

fs.mkdir("./myFolder",(err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Folder Successfully Created");
})

fs.mkdir("./folder1/folder2/folder3", {recursive: true} ,(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Folder Created Successfully");
})