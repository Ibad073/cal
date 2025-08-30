// let btn1=document.querySelector("#btn1");

// btn1.addEventListener("click",()=>{
//     console.log("1");
// });

let numberButtons = document.querySelectorAll(".number-btn");
let opbtn = document.querySelectorAll(".op-btn");
let display = document.querySelector("#cont");
let equalsButton = document.querySelector(".equals-btn");
let clButton = document.querySelector(".cl-btn");
let bkButton = document.querySelector(".bk-btn");
let perButton = document.querySelector(".per-btn");


// for numbers display

let currentInput = "";

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentInput += button.textContent;
        display.textContent = currentInput;
        // console.log(button.textContent); // Logs the number clicked
    });
});  //If you hardcode console.log(1),
//  it doesn't matter which button the user clicks—it'll always log 1. But by using something like button.textContent, you're telling your code:

// for operators

opbtn.forEach(button=>{
    button.addEventListener("click",()=>{
        // console.log(button.textContent);
        currentInput += button.textContent;
        display.textContent = currentInput;
// console.log(currentInput);
    });
});


//for clear the nums

clButton.addEventListener("click", () => {
    currentInput = "";
    display.textContent = "";
});

//for remove single num

// bkButton.addEventListener("click",()=>{
//      currentInput -= bkButton.textContent;
//     display.textContent = currentInput;
// })


bkButton.addEventListener("click", () => {
    currentInput = currentInput.slice(0, -1);
    display.textContent = currentInput;
});

// main equals

equalsButton.addEventListener("click", () => {
    try {
        let result = eval(currentInput); // it takes string and calculte in maths
        display.textContent = result;  //show in display
        currentInput = result.toString(); // So you can continue calculating
    } catch (error) {   // (like typing 1++1)
        display.textContent = "Error";
        currentInput = "";  // It clears the calculator’s memory so you can start fresh
    }
});


// FOR PERCENTAGE %

perButton.addEventListener("click", () => {
    try {
        let result = eval(currentInput)/100; // it takes string and calculte in maths
        display.textContent = result;  //show in display
        currentInput = result.toString(); // So you can continue calculating
    } catch (error) {   // (like typing 1++1)
        display.textContent = "Error";
        currentInput = "";  // It clears the calculator’s memory so you can start fresh
    }
});

/*
equalsButton.addEventListener("click", () => {
    let result = 0;
    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(secondNumber);

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error";
            break;
        default:
            result = "Error";
    }
    display.textContent = result;
    // Reset for next calculation
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
    isSecond = false;
});

*/