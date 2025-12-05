/*
function prepareBiryani(callback) {
    setTimeout(() => {
        console.log("step 1: Buy chicken and clean it");
        callback()
    }, 2000)

}

function prepareMasala(callback) {
    setTimeout(() => {
        console.log("step 2: Prepare masala for the chicken");
        callback()
    }, 3000)

}

function cookRice(callback) {
    setTimeout(() => {
        console.log("step 3: Cooking the rice");
        callback()
    }, 5000)

}

function cooker(callback) {
    setTimeout(() => {
        console.log("step 4: Put all the masala, chicken and rice");
        callback()
    }, 6000)

}

function waitforsometimetocook(callback) {
    setTimeout(() => {
        console.log("step 5: Leave it for sometime to cook property");
        callback()
    }, 7000)

}

function biryaniDone(callback) {
    setTimeout(() => {
        console.log("step 6: Yummy biryani is done");
        callback()
    }, 8000)

}

function serve(callback) {
    setTimeout(() => {
        console.log("step 7: serve the biryani");
        callback()
    }, 1000)

}


prepareBiryani(() => {
    prepareMasala(() => {
        cookRice(() => {
            waitforsometimetocook(() => {
                biryaniDone(() => {
                    serve()
                })
            })
        })
    })

})
*/
//we are doing nested callback, multiple callbacks 


//Practice self
function prepareBiryani(callback) {
    setTimeout(() => {
        console.log("step1: Buy chicken and clean chicken");
        callback()
    },2000);
}

function prepareMasala(callback) {
    setTimeout(() => {
        console.log("step2: Prepare masala for the chicken");
        callback()
    },3000);
}

function cookRice(callback) {
    setTimeout(() => {
        console.log("step3: Cooking the rice");
        callback()
    },4000);
}
function cooker(callback) {
    setTimeout(() => {
        console.log("step4: Put all the masala, chicken and rice");
        callback()
    },6000);
}
function waitforsometimetocook(callback) {
    setTimeout(() => {
        console.log("step5: Leave it for sometime to cook property");
        callback()
    },7000);
}

prepareBiryani(() => {
    prepareMasala(() => {
        cookRice(() => {
            cooker(() => {
                waitforsometimetocook(() => {

                })

            })

        })
    })

})
