"use strict"
// 6. Max of Two Numbers
// Given two numbers, use a ternary to print the larger one.

let a = Number(prompt("Enter a number 1:"));
let b = Number(prompt("Enter a number 2:"));
let larger = a > b ? a : b;
console.log("The larger number is:", larger);