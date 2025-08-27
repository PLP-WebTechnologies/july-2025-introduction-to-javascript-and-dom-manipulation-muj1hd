/* ======================
   Part 1: Variable Declarations and Conditionals
   ====================== */
let userName = "John"; // using let
const maxAge = 18;    // using const
var isMember = true;  // using var

/* Conditional example */
document.getElementById("check-age-btn").addEventListener("click", () => {
    const age = parseInt(document.getElementById("age-input").value);
    const result = document.getElementById("age-result");

    if (age >= maxAge) {
        result.textContent = "You are an adult!";
    } else if (age > 0) {
        result.textContent = "You are a minor!";
    } else {
        result.textContent = "Please enter a valid age.";
    }
});

/* ======================
   Part 2: Custom Functions
   ====================== */
function greetUser(name) {
    return `Hello, ${name}! Welcome to the page.`;
}

function multiplyNumbers(a, b) {
    return a * b;
}

console.log(greetUser(userName)); // Testing custom function
console.log("5 * 3 =", multiplyNumbers(5, 3));

/* ======================
   Part 3: Loops Examples
   ====================== */
const numberList = document.getElementById("number-list");

// For loop example: add numbers 1 to 5 to the list
for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Number ${i}`;
    numberList.appendChild(li);
}

// While loop example: count down from 3 in console
let count = 3;
while (count > 0) {
    console.log(`Countdown: ${count}`);
    count--;
}

/* ======================
   Part 4: DOM Interactions
   ====================== */
// 1. Change text on button click
document.getElementById("change-btn").addEventListener("click", () => {
    document.getElementById("message").textContent = "The text has been changed!";
});

// 2. Change the page title color
document.getElementById("page-title").style.color = "#007BFF";

// 3. Add hover effect dynamically
document.getElementById("change-btn").addEventListener("mouseover", () => {
    document.getElementById("change-btn").style.backgroundColor = "#28a745";
});
document.getElementById("change-btn").addEventListener("mouseout", () => {
    document.getElementById("change-btn").style.backgroundColor = "#007BFF";
});
