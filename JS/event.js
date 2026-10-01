// for register use .on
// for triggering use .emit

import EventEmitter from "events";

const emitter = new EventEmitter();

emitter.on("orderPlaced",(orderName, value) => {
    console.log(`Order Placed: ${orderName} with value ${value}`);
});
emitter.on("orderPlaced", () => {
    console.log('Notification sent to the user');
});
emitter.on("orderPlaced", () => {
    console.log('Preparing invoice');
});
emitter.on("orderPlaced", () => {
    console.log('Inventory updated');
});
// trigger the event
emitter.emit("orderPlaced","Iphone Duo", 229000);
console.log(emitter.listenerCount("OrderPlaced"));
console.log(emitter.eventNames());
emitter.removeAllListeners()
emitter.removeListener()

