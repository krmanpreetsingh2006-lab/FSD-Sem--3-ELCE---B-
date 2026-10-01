function greet(username, callback,callback2) {
    console.log("Welcome")
    setTimeout(() => {
        callback(callback2)
    }, 1000)
}
greet("HARSH", (username)=> {
    console.log(username)
}, (username)=> {
    console.log("Callback 2:", username)
})