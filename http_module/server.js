import http from 'http'

const server = http.createServer((req,res)=>{
    // res.statusCode = 200;
    // res.setHeader("Content-Type","text/plain")
    res.writeHead(200, {
        "content-Type": "text/plain"
    })
    // res.setHeader("Content-Type","application/json")
    // res.setHeader("Content-Type","text/html")
    // res.end("Hello From Server");
    if(req.url === '/'){
        res.end("Home Page")
    }else if(req.url === "/about"){
        res.end("About Page");
    }
    else{
        res.end("Page not found");
    }
}) 

server.listen(3000,()=>{
    console.log("Server is running.....");
})