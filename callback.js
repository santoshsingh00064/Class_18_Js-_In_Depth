//Callback is a function passed as an argument to another function
//We are going to pass one function to another function - callback

//main function

/*
function calculate(a, b, callback) {
    callback(a,b)
}

function add(a, b) {
    console.log("add", a + b)
}

function sub(a, b) {
    console.log("sub", a - b)
}

function division(a, b) {
    console.log("div", a / b)
}

calculate(10, 30, add)
calculate(10, 30, sub)
calculate(10, 30, division)
*/

// Practice self
function calculate(a, b, callback) {
    callback(a,b)
}

function add(a, b) {
    console.log("add", a + b)
}

function sub(a, b) {
    console.log("sub", a - b)
}
function div(a, b) {
    console.log("div", a / b)
}
calculate(10, 20, add)
calculate(30, 40, sub)
calculate(20, 4, div)
