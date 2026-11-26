import express from 'express'
import fs from "fs/promises"
const app = express();

app.use(express.json());
app.use(express.static("public"));

function simpleMiddleware(req,res,next){
    console.log("Customer Middleware")
    next();
}
app.use(simpleMiddleware);
const bookData = JSON.parse(await fs.readFile("./data/books.json"));

app.get('/api/v1/books', (req,res)=>{
    try{res.status(200).json({
        status: "success",
        data: {
            books: bookData
        }
    })
}
    catch (error){
        res.status(500).json({
        status: "Fail",
        message: "Internal Server Error",
        reason: error.message
        })
    }
});

app.get('/api/v1/books/:id', (req,res)=>{
   try{
    const book = bookData.find(book => book.id === Number(req.params.id));
    if (!book) {
        return res.status(404).json({
            status: "fail",
            message: "No Book found for this " + req.params.id + "."
        });
    }
    res.status(200).json({
        status: "success",
        data: {
            book
        }
    });
}
    catch (error){
        //json json data
        res.status(500).json({
        status: "Fail",
        message: "Internal Server Error",
        reason: error.message
        })
    }
});

app.post('/api/v1/books', async (req, res) => {
    // console.log(req.body)
    // res.send("POST Request Received")
    try{
    bookData.push(req.body)
    await fs.writeFile('./data/books.json', JSON.stringify(bookData))
    res.status(201).json({
    status: "success",
    data:{
        book: req.body
    },
    })
}catch(error){
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message
        })
    }
});

app.patch('/api/v1/books/:id', async (req, res) => {
    let {id} = req.params;
    let bookToUpdate = bookData.find(book => book.id === Number(id));
    let index = bookData.indexOf(bookToUpdate);
    let updatedBook = Object.assign(bookToUpdate, req.body);
    bookData[index] = updatedBook;
    await fs.writeFile('./data/books.json', JSON.stringify(bookData));
    res.status(200).json({
        status: "success",
        data: {
            book: updatedBook
        },
    })
})

app.delete('/api/v1/books/:id',(req,res) => {
    const deleteBook = bookData.find(book => book.id === req.params.id)
    const books = bookData.filter(book => book.id != req.params.id)

    res.status(200).json({
        status: "Success",
        data: {
            books:books
        }
    })
})

app.listen(8000,() =>{
    console.log("Server is running...")
})