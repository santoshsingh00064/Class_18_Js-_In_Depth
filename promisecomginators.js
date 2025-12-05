
//promise.all

// waits for all promises to resolve
// if any promise rejects, the whole promise will reject immediately

//const promise1 = Promise.resolve("order is ready")

/*
const promise1 = new Promise((resolve, reject) => {
    resolve("Order is ready")
})

const promise2 = Promise.resolve("order is peaked")

const promise3 = Promise.resolve("order is delivered")

Promise.all([promise1, promise2, promise3])
    .then(result => {
        console.log(result)
    })
    .catch(err => {
        console.log(err)
    })

//----------------

//promise
//returns the first promise that rejected or resolved

const promise4 = new Promise(resolve =>
    setTimeout(() => resolve("Order is ready"), 2000))

const promise5 = new Promise(resolve =>
    setTimeout(() => resolve("Order is not ready"), 1000))

const promise6 = new Promise(resolve =>
    setTimeout(() => resolve("Order is picked"), 100))

Promise.race([promise4, promise5, promise6])
    .then(result => console.log(result))
*/

//promise.allSelected

//waits for all the promise to settle, resolve or 


//Practice self
const promise1 = new Promise((resolve, reject) => {
    resolve("Order is ready")
})
const promise2 = Promise.resolve("order is peaked")

const promise3 = Promise.resolve("order is delivered")

Promise.all([promise1, promise2, promise3])
    .then(result => {
        console.log(result)
    })
    .catch(err => {
        console.log(err)
    })


const promise4 = new Promise(resolve =>
    setTimeout(() => resolve("Order is ready"), 2000))

const promise5 = new Promise(resolve =>
    setTimeout(() => resolve("Order is not ready"), 1000))

const promise6 = new Promise(resolve =>
    setTimeout(() => resolve("Order is peaked"), 100))

Promise.race([promise4, promise5, promise6])
    .then(result => console.log(result))