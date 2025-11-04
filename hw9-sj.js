//
//  hw9.js
//  
//
//  Created by Simran Shetye on 10/30/25.
//
// Exercise 1: Complex Arithmetic and Standard Rules
// Calculate: 3 + 5 (10 / 2) - (8 - 4)
var finalResult = 3 + 5 = (10 / 2) - (8 - 4);
console.log(finalResult); // Expected output: 24

// Exercise 2: Case Sensitivity Test
var projectIdentifier = "COMP484";
// 'ProjectIdentifier' is treated as a completely different variable name, not the same as 'projectIdentifier'.
ProjectIdentifier = "JS_Advanced"; // This creates a new global variable
projectIdentifier = "JS_Advanced";
console.log(projectIdentifier);

// Exercise 3: String Quoting Challenge
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log(courseDescription);

// Exercise 4: Escaping and Console Output
var errorMessage = 'An internal server error occured: \"Access Denied\"';
console.log(errorMessage);

// Exercise 5: Type Coercion with Non-Plus Operators
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB;
var resultMultiplication = valueA * valueB;
console.log(resultSubtraction);
console.log(resultMultiplication);
console.log(typeof resultSubtraction);
console.log(typeof resultMultiplication);

// Set 2: Operations and Type Theory

// Exercise 6: Understanding 'null' and 'undefined' Types
var unassignedVar;
var explicitNull = null;
console.log(typeof unassignedVar);
console.log(typeof explicitNull);

// Exercise 7: Boolean Assignment and Type Identification
var isBlocking = true;
console.log(typeof isBlocking);
isBlocking = "true";
console.log(typeof isBlocking);

// Exercise 8: Invalid Variable Naming
// var 1stPlace = "Gold"; // Invalid: variable names cannot start with a number.
// var user name = "Simran"; // Invalid: spaces are not allowed in variable names.
// var @score = 100; // Invalid: special characters like @ are not allowed.

// Exercise 9: Chained Shorthand Arithmetic
var counterValue = 50;
counterValue /= 5;
counterValue -= 3;
console.log(counterValue);

// Exercise 10: Prefix vs. Postfix Unary Operators
var x = 10;
var y_post = x++;
console.log(y_post);
console.log(x);

x = 10;
var z_pre = ++x;
console.log(z_pre);
console.log(x);

// Set 3: Advanced Logic and Comparisons

// Exercise 11: Loose Equality and Coercion
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
    console.log("0 and false are loosely equal.");
}

// Exercise 12: Strict Inequality Test
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB) {
    console.log("Versions are not strictly equal.");
} else {
    console.log("Versions are strictly equal.");
}

// Exercise 13: Logical OR and AND Combination
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;

if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
    console.log("Access granted.");
} else {
    console.log("Access denied.");
}

// Exercise 14: Simulating XOR using Nested Consitionals
var conditionA = true;
var conditionB = false;

if ((conditionA || conditionB) && !(conditionA && conditionB)) {
    console.log("XOR Success");
} else {
    console.log("XOR Fail");
}

// Exercise 15: Converting IF/ELSE to Ternary Operator
var scriptLoadType = "deferred";
var loadStatus;

if (scriptLoadType === "deferred") {
    loadStatus = "Non-blocking";
} else {
    loadStatus = "Potentially Blocking";
}

var loadStatusTernary = (scriptLoadType === "deffered") ? "Non-blocking" : "Potentially Blocking";
console.log(loadStatus);
console.log(loadStatusTernary);

// Set 4: Integration and Application

// Exercise 16: Commenting and Code Structure
/*
 calculateRenderTime is intended to measure how long it takes for the browser to parse HTML and execute JavaScript, helping optimize page performance.
 */
function calculateRenderTime() {
    // Placeholder for render time logic
}

// Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY)
var today = new Date();
var month = today.getMonth() + 1;
var day = today.getDate();
var year = today.getFullYear();
var formattedDate = "Today is " + month + "/" + day "/" + year;
console.log(formattedDate);

// Exercise 18: Mixed Type Arithmetic Explanation
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2;
var diffResult = val1 - val2;
console.log(sumResult);
console.log(diffResult);

// Exercise 19: Conditional based on Type Check
var dataInput = 484;
if (typeof dataInput === "number") {
    console.log("Input is numeric.");
} else {
    dataInput = true;
    console.log(typeof dataInput);
}

// Exercise 20: Simulating DOM Manipulation Timing Faliure (Conceptual)
/*
 If this script runs in the <head> without defer or async, the DOM may not be ready, causing:
 "Cannot set property 'innerHTML' of null" because document.body hasn't loaded yet
 */

var heading = document.createElement("h1");
heading.innerHTML = "Interactive Layer Loaded";
document.body.appendChild(heading);

