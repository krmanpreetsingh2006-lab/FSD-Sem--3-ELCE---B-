const promise1 = new Promise((resolve,reject) => {
    let success = true;
    if(success){
        resolve({
            username: "John Doe",
            location: "New York",
            role: "ML Engineer"
        });
    }else{
        reject("User data fetch failed");
    }
})
promise1.then((response)=>{
    console.log(response);
})
.catch((error)=> {
    console.log(error);
});
