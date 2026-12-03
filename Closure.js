/*
It is a fn that remembers variables from the outer fn even after the outer fn have finished execution.

*/
function outer() {

    let name = "Anasooya";

    function inner() {
        console.log(name);
    }

    return inner;
}

const x = outer();

x();