import fs from 'fs/promises';

fs.writeFile("notes.txt", "FS Module")
.then((response)=>{
    console.log("response :",response);
})
.catch((err) => {
    console.log(err);
});

fs.readFile("notes.txt")
.then((response)=>{
    console.log("response :" ,response.toString('utf-8'));
})
.catch((err) => {
    console.log("err:",err.message);
})

async function updateFile(filename){
    await fs.appendFile(filename,"Convolution Neural Network")
    console.log("File Updated Successfully");
}
updateFile("notes.txt")