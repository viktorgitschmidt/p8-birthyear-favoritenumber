

let birthYear = 1940;
let favoriteNumber = 21;
let currentYear = 2026;

let minimumPensionAge = 67;
let minimumAdultAge = 18;
let minimumTeenagerAge = 13;
let minimumChildAge = 0;

let age = currentYear - birthYear;

if (age >= minimumPensionAge) {
  console.log ("You are an pensioner");
}

else if (age >= minimumAdultAge) {
  console.log ("You are an adult!");
}

else if (age >= minimumTeenagerAge) {
  console.log ("You are a teenager!");
}

else if (age >= minimumChildAge) {
  console.log ("you are a child");
}

else {
  console.log ("You are future human!");
}

console.log("Age is " + age);

if (age > favoriteNumber) {
  console.log("Your favorite number is greater!");
}

else if (age < favoriteNumber) {
  console.log("Your favorite number is greater!");
}

else {
  console.log ("They are equal!");
}
 if (favoriteNumber % 2 === 0) {
  console.log("Your favorite number is even!");
 }
else {
  console.log("Your favorite number is odd!");
 }
