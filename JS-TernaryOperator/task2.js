"use strict"
// 2. Adult or Minor
// Given an age variable, print "Adult" if age ≥ 18, otherwise "Minor".

let Age = Number(prompt("Enter your age"));
let result = Age >= 18 ? "Adult" : "Minor";
console.log(result);