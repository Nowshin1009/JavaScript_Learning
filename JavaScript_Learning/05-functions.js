// ==========================================================
// STEP 5: FUNCTIONS (normal + arrow)
// Playwright e kothay lage? Helper function (login, randomEmail),
// ar test(...) nijei ekta function jeta tumi pass koro (callback).
// Run: node 05-functions.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) Normal function
function greet(name) {
  return "Hello, " + name;
}
console.log(greet("Nowshin"));

// 2) Return na korle undefined paoa jay
function noReturn() {
  const x = 5; // kichu return kora hoyni
}
console.log(noReturn()); // undefined

// 3) Default parameter
function login(user, role = "customer") {
  return `${user} logged in as ${role}`;
}
console.log(login("nowshin")); // role default
console.log(login("admin1", "admin"));

// 4) Arrow function (modern style, Playwright e eta-i beshi dekha jay)
const add = (a, b) => {
  return a + b;
};
// Ek line hole {} ar return lagbe na:
const square = (n) => n * n;
console.log(add(2, 3), square(4));

// 5) Function value er moto: onno function e pass kora jay (CALLBACK)
function runTest(testName, testFunction) {
  console.log("Running:", testName);
  testFunction(); // pass kora function ekhane cholche
  console.log("Done:", testName);
}
runTest("login test", () => {
  console.log("  -> doing login steps");
});
// Playwright er test('name', async () => {...}) ekdom eibhabe kaj kore!

// 6) Scope: function er vitorer variable bahire pawa jay na
function scopeDemo() {
  const inside = "I am inside";
  return inside;
}
// console.log(inside); // ReferenceError

// ---------- PART 2: PRACTICE ----------

// Q1. add(a, b) normal function likho. add(10, 20) print koro.
// TODO:


// Q2. isEven(n) function likho, true/false return korbe. 4, 7, 0 diye test koro.
// TODO:


// Q3. welcome(name, greeting = "Hello") likho.
//     welcome("Nowshin") => "Hello, Nowshin!"   welcome("Nowshin", "Hi") => "Hi, Nowshin!"
// TODO:


// Q4. Q1 ar Q2 ke arrow function e convert koro.
// TODO:


// Q5. calculateTotal(price, quantity, discount = 0) likho.
//     discount percentage (10 mane 10%). calculateTotal(100, 2) => 200, calculateTotal(100, 2, 10) => 180
// TODO:


// Q6. getFullName(firstName, lastName) likho jeta "Iffat Ara" type full name return kore.
// TODO:


// Q7. Callback: repeat(times, action) likho. action function ta "times" bar cholbe.
//     repeat(3, () => console.log("Clicking retry button"));
// TODO:


// Q8. Predict koro: ei function ta ki print korbe? Kano?
//     function test() { const x = 1; }
//     console.log(test());
// Amar prediction:


// BONUS: generateEmail(prefix) likho: prefix + Date.now() + "@test.com" return korbe.
//        (Playwright e unique email diye signup test e eta lage)
