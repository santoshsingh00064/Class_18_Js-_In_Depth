//promise is the object in the javascript that contains 3 states 
/*
1) pending State
2) resolved State(fulfilled)
3) rejected
*/

/*
// Create the promise
let giveMePromise = new Promise(function(resolve, reject) {
    let goMovie = false;
    
    if (goMovie) {
        resolve("going to movie");
    } else {
        reject("not going to movie");
    }
});

// Using the promise
giveMePromise
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);  // Fixed: use 'error' parameter
    });
*/


// Practice self
//Create to promise
let giveMePromise = new Promise(function(resolve, reject) {
    let goMovie = false;

    if (goMovie) {
        resolve("going to movie");
    } else {
        reject("not going to movie");
    }
});

giveMePromise
.then(function(result) {
    console.log(result);
})
.catch(function(error) {
    console.log(error);
})