// EVENT lOOP PHASES
// 1. Timers Phase
// 2. Pending Callbacks Phase
// 3. Idle, Prepare Phase
// 4. Poll Phase
// 5. Check Phase
// 6. Close Callbacks Phase

// setTimeout and setInterval are part of Timers Phase ki Queue mein store hote hai 
// TCP(connection) Error handled in Pending Callbacks Phase
// ideal,prepare Phase is used internally by Node.js
// Poll Phase is used to retrieve new I/O events
// Check Phase is used to execute setImmediate() callbacks
// close phase is used to close the callbacks of closed events like socket.on('close', callback)

// Queues in Event Loop
// Microtask Queue is used to execute process.nextTick() and Promises callbacks and async await functions
// process.nextTick() is used to execute a callback function after the current operation completes and before the event loop continues // highest priority in the event loop

import fs from "fs";
console.log("Synchronous Task")

setTimeout(() => {
    console.log("SetTimeout");
},2000)

setInterval(function () {
    console .log("SetInterval");
},2000)

fs.writeFile("notes.txt", "Hello ELCE-B",function(err){
    if(err){
        console.log(err);
        return;
    }
    setTimeout(() => {
        console.log("setTimeout inside fs Write method");
    },0)
    setImmediate(() => {
        console.log("setImmediate inside fs Write method");
    })
    console.log("File has Been Written");
})
setImmediate(() => {
    console.log("SetImmediate");
})

console.log("Another Synchronous Task")

Promise.resolve().then(() => {
    console.log("Promise Resolved");
})

process.nextTick(() => {
    console.log("next Tick");
})