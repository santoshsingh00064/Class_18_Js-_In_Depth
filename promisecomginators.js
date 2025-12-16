
// ===============================
// Promise.all
// waits for all promises to resolve
// if any promise rejects, the whole promise rejects immediately

const p1 = new Promise((resolve) => {
    resolve("Order is ready");
});

const p2 = Promise.reject("Order is not packed");
const p3 = Promise.resolve("Order is delivered");

Promise.all([p1, p2, p3])
    .then(result => {
        console.log("Promise.all:", result);
    })
    .catch(err => {
        console.log("Promise.all Error:", err);
    });


// ===============================
// Promise.race
// returns the first resolved or rejected promise

const p4 = new Promise(resolve =>
    setTimeout(() => resolve("Order is ready"), 2000)
);

const p5 = new Promise(resolve =>
    setTimeout(() => resolve("Order is not ready"), 1000)
);

const p6 = new Promise(resolve =>
    setTimeout(() => resolve("Order is picked"), 100)
);

Promise.race([p4, p5, p6])
    .then(result => console.log("Promise.race:", result));


// ===============================
// Promise.allSettled
// waits for all promises to settle (resolve or reject)

const p7 = Promise.resolve("Order is ready");
const p8 = Promise.reject("Order is not packed");
const p9 = Promise.resolve("Order is delivered");

Promise.allSettled([p7, p8, p9])
    .then(result => {
        console.log("Promise.allSettled:", result);
    });


// ===============================
// Promise.any
// returns the first fulfilled promise
// ignores rejected promises

const p10 = Promise.reject("Order is cancelled");
const p11 = Promise.reject("Order is not packed");
const p12 = Promise.resolve("Order is delivered");

Promise.any([p10, p11, p12])
    .then(result => {
        console.log("Promise.any:", result);
    })
    .catch(err => {
        console.log("Promise.any Error:", err);
    });
