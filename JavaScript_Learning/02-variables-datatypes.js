// ==========================================================
// STEP 2: VARIABLES & DATA TYPES
// Playwright e kothay lage? URL, username, password, expected text,
// timeout, retry count, test result: sob kichu variable e rakhte hoy.
// Run: node 02-variables-datatypes.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) const = value change hobe na (default hishebe eta-i use koro)
const baseUrl = "https://example.com";
const browserName = "chromium";

// 2) let = value pore change hote pare
let retryCount = 0;
retryCount = retryCount + 1;
console.log("Retry count:", retryCount);

// 3) const re-assign korle error hoy. Niche line uncomment kore run koro:
// baseUrl = "https://google.com";   // TypeError: Assignment to constant variable.

// 4) var = purono style. Use korbe na (scope er jhamela ache).

// 5) Data types
const username = "nowshin"; // string
const timeoutMs = 30000; // number
const price = 49.99; // number (decimal-o number)
const isLoggedIn = false; // boolean
let selectedCity; // undefined (value deoa hoyni)
const errorMessage = null; // null (ichche kore "kichu nai" bujhano)

// 6) typeof diye type dekha jay
console.log(typeof username); // string
console.log(typeof timeoutMs); // number
console.log(typeof isLoggedIn); // boolean
console.log(typeof selectedCity); // undefined
console.log(typeof errorMessage); // object  <-- JS er famous bug, null er type "object" dekhay

// 7) Naming rule: camelCase use koro (loginButton, userName). Space/dash dewa jay na.

console.log("-----", baseUrl, browserName, price);

// ---------- PART 2: PRACTICE ----------
// Rule: prothome nije try koro, tarpor run kore output mel khao.

// Q1. const e tomar naam, let e tomar bayos rakho.
//     Print koro: "Amar naam ___, bayos ___"
// TODO:


// Q2. Bayos 1 bochor bariye abar print koro.
//     (Bayos er jonno const naki let lagbe? Kano?)
// TODO:


// Q3. Test data banao: const loginUrl, const user, const pass, let loggedIn = false.
//     Login hoye gele loggedIn ke true koro, tarpor print koro.
// TODO:


// Q4. typeof diye ei 5 ta value er type print koro:
//     "hello", 42, true, undefined, null
//     null er type ki ashe? Kano eta surprising?
// TODO:


// Q5. Output predict koro (age comment e likho, tarpor run kore dekho):
//     console.log("5" + 3);
//     console.log("5" - 3);
//     console.log(0.1 + 0.2);
//     console.log(10 / 3);
// Amar prediction:


// Q6. (Playwright scenario) Ekta product er productName, price, quantity, inStock rakho.
//     totalPrice = price * quantity calculate kore print koro.
// TODO:


// BONUS: let a = 5; let b = 10;
//     Kono extra variable chara a ar b er value swap koro. (Hint: google "JS destructuring swap")
