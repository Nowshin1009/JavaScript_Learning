// ==========================================================
// STEP 3: OPERATORS & CONDITIONS
// Playwright e kothay lage? Test PASS/FAIL decide korte, status code check,
// "jodi element thake tahole click koro" type logic e.
// Run: node 03-operators-conditions.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) Arithmetic
const a = 10;
const b = 3;
console.log(a + b, a - b, a * b, a / b); // 13 7 30 3.33..
console.log(a % b); // 1  (% = remainder, even/odd check e lage)
console.log(a ** 2); // 100 (power)

// 2) Comparison
console.log(5 > 3, 5 <= 3, 5 !== 6); // true false true

// 3) === vs ==  (SOBCHEYE IMPORTANT)
console.log(5 === "5"); // false  (value + type duitai mile na)
console.log(5 == "5"); // true   (type convert kore, confusing) -> == KOKHONO use korbe na

// 4) Logical operators: && (and), || (or), ! (not)
const isLoggedIn = true;
const hasAccess = false;
console.log(isLoggedIn && hasAccess); // false (duitai true hote hobe)
console.log(isLoggedIn || hasAccess); // true  (ekta true holei hobe)
console.log(!isLoggedIn); // false

// 5) if / else if / else
const statusCode = 404;
if (statusCode === 200) {
  console.log("OK");
} else if (statusCode === 404) {
  console.log("Not Found");
} else {
  console.log("Other error");
}

// 6) Ternary: choto if/else ek line e
const result = statusCode === 200 ? "PASS" : "FAIL";
console.log(result);

// 7) Truthy / Falsy
// Falsy (false er moto kaj kore): false, 0, "", null, undefined, NaN
// Baki sob truthy.
if ("hello") console.log("non-empty string truthy");
if (!"") console.log("empty string falsy");

// ---------- PART 2: PRACTICE ----------

// Q1. let number = 7; % use kore print koro: "7 is odd" othoba "7 is even".
//     Number change kore 3 ta alada value diye test koro.
// TODO:


// Q2. statusCode er jonno classify koro:
//     200-299 => "Success", 400-499 => "Client error", 500+ => "Server error", baki => "Unknown"
//     statusCode 200, 404, 503, 302 diye test koro.
// TODO:


// Q3. const expectedTitle = "Login"; const actualTitle = "login";
//     === diye compare kore PASS/FAIL print koro. Fail keno holo?
//     Pore kivabe case ignore kore compare korbe? (hint: toLowerCase())
// TODO:


// Q4. Predict koro, tarpor run koro:
//     console.log(5 == "5");
//     console.log(0 == false);
//     console.log(null === undefined);
//     console.log("" === 0);
//     console.log(10 > 5 && 3 > 5);
// Amar prediction:


// Q5. Password validation: password.length >= 8 && password !== username hole "Valid", noile "Invalid".
//     Test koro: ("nowshin", "nowshin"), ("nowshin", "abc"), ("nowshin", "strongPass123")
// TODO:


// Q6. Q1 ta ternary diye ek line e likho.
// TODO:


// Q7. marks (0-100) theke grade print koro:
//     80+ => "A+", 70-79 => "A", 60-69 => "B", 40-59 => "C", 40 er niche => "F"
// TODO:


// Q8. Predict koro: kon gulo "truthy" print korbe? (0, "0", [], "", null, "hello", -1)
//     Tarpor if (value) { } diye ekta ekta kore test koro.
// Amar prediction:


// BONUS: Ekta year diye leap year check koro. (4 diye vag jay, kintu 100 diye na, jodi na 400 diye jay)
