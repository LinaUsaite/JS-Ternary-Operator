"use strict"
// 8. Divisible by 5
// Check whether a number is divisible by 5. Output "Divisible" or "Not divisible".

let number = Number(prompt("Enter a number:"));
let divisibleBy5 = number % 5 === 0 ? "Divisible" : "Not divisible";
console.log(divisibleBy5);