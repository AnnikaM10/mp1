let one = document.getElementById("one");
let two = document.getElementById("two");
let output = document.getElementById("output");

function doAdd() {
    output.innerHTML = String(Number(one.value) + Number(two.value));
    if (Number(output.innerHTML) < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function doSubtract() {
    console.log("doSubtract called");
    output.innerHTML = String(Number(one.value) - Number(two.value));
    if (Number(output.innerHTML) < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function doMultiply() {
    output.innerHTML = String(Number(one.value) * Number(two.value));
    if (Number(output.innerHTML) < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function doDivide() {
    output.innerHTML = String(Number(one.value) / Number(two.value));
    if (Number(two.value) === 0) {
        output.innerHTML = "⚠ Division by 0 is not possible";
        output.style.color = "black";
    }
    if (Number(output.innerHTML) < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function doPower() {
    let base = Number(one.value);
    let exponent = Number(two.value);
    let result = 1;

    for (let i = 0; i < exponent; i++) {
        result *= base;
    }

    output.innerHTML = String(result);
    if (Number(output.innerHTML) < 0) {
        output.style.color = "red";
    } else {
        output.style.color = "black";
    }
}

function doClear() {
    one.value = "";
    two.value = "";
    output.innerHTML = "";
    output.style.color = "black";
}
