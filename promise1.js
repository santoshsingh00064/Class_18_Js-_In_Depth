
//all same code
//create the promise
let pizzaPromise = new Promise(function(resolve, reject) {

    let pizzaReady = false;

    if (pizzaReady) {
        resolve("pizza is delivered")
    } else[
        reject("pizza is over")
    ]
})

//using the promise to find the final output
pizzaPromise
    .then(function(result) {
        console.log(result)
    })
    .catch(function(error){
        console.log(error)
    })


/*
//create the promise
let pizzaPromise = new Promise(function (resolve, reject) {
    let pizzaReady = false;
    if (pizzaReady) {
        resolve("pizza is delivered")
    } else {
        reject("pizza is over")
    }
})

// using the promise to find the final output
pizzaPromise
    .then(function (result) {
        console.log(result)
    })
    .catch(function (error) {
        console.log(error)
    })
*/


/*
/// comet
// Create the promise
let pizzaPromise = new Promise(function (resolve, reject) {
    let pizzaReady = false;

    if (pizzaReady) {
        resolve("pizza is delivered");
    } else {
        reject("pizza is over");
    }
});

// Use the promise
pizzaPromise
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
*/
