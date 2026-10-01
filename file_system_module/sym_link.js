import fs from 'fs'

fs.symlink("notes.txt", "link.txt",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Symbolic Link Created");
})

fs.lstat("./link.txt",(err,stats) => {
    if(err){
        console.log(err)
        return;
    }
    console.log("Is Symbolic link",stats.isSymbolicLink());
})

fs.rename("info.txt", "notes.txt",(err) => {
    if(err){
        console.log(err);
        return;
    }
    console.log("File name changed");
})