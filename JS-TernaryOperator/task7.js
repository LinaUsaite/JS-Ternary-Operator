"use strict"
// 7. Valid Username
// Given a username, print:

// "Valid" if it has at least 4 characters
// "Too short" otherwise
let username = prompt("Enter user name");
let result = username.length >= 4 ? "Valid" : "Too short";
console.log(result);