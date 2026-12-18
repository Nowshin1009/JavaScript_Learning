// ==========================================================
// STEP 8: TEMPLATE STRINGS & STRING METHODS
// Playwright e kothay lage? Dynamic URL/selector banate, page title ba text check korte,
// text clean korte (trim), price theke number ber korte, random email banate.
// Run: node 08-strings.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) Template string: backtick ( ` ) + ${}
const user = "Nowshin";
const baseUrl = "https://example.com";
console.log(`Hello ${user}, 2 + 3 = ${2 + 3}`);
console.log(`${baseUrl}/users/${user}/profile`);
// Multi-line-o likha jay:
console.log(`Line 1
Line 2`);

// 2) Common string methods
const text = "  Welcome to Playwright Testing  ";
console.log(text.length);
console.log(text.trim()); // age-pichoner space remove (Playwright e khub lage)
console.log(text.toUpperCase());
console.log(text.toLowerCase());

const t = text.trim();
console.log(t.includes("Playwright")); // true
console.log(t.startsWith("Welcome")); // true
console.log(t.endsWith("Testing")); // true
console.log(t.indexOf("to")); // koto index e (na thakle -1)

// 3) slice, split, replace
console.log(t.slice(0, 7)); // "Welcome"
console.log(t.split(" ")); // array banay: ["Welcome","to",...]
console.log(t.replace("Testing", "Automation")); // prothom ta replace
console.log("a-b-c".replaceAll("-", "_")); // sob gulo

// 4) Price theke number ber kora (real scenario)
const priceText = "Total: $45.50";
const number = Number(priceText.replace("Total: $", ""));
console.log(number + 4.5); // 50

// 5) Character access
console.log(t[0], t.charAt(1));

// 6) padStart: 7 => "07"
console.log(String(7).padStart(2, "0"));

// 7) Random / unique email (signup test e)
const uniqueEmail = `test_${Date.now()}@mail.com`;
console.log(uniqueEmail);

// ---------- PART 2: PRACTICE ----------

// Q1. Template string diye print koro: "Nowshin is a Manual Tester and is learning Playwright"
//     (name, role, tool alada variable e rakho)
// TODO:


// Q2. const section = "products"; const id = 42;
//     URL banao: https://example.com/products/42
// TODO:


// Q3. const raw = "   Login Page   ";
//     a) trim koro  b) length koto (trim er age/pore)  c) lowercase kore "login page" e convert
// TODO:


// Q4. const title = "Dashboard | MyApp";
//     a) "Dashboard" ache ki na  b) "MyApp" diye shesh hoy ki na  c) "|" diye split kore prothom part ber koro (trim shoho)
// TODO:


// Q5. const price = "$1,299.99";
//     "$" ar "," remove kore number e convert koro, tarpor 10% discount bad dao.
// TODO:


// Q6. const email = "Nowshin.Test@Gmail.com";
//     a) lowercase koro  b) "@" er age ar pore alada koro (split)  c) domain print koro
// TODO:


// Q7. Ekta function likho: generateEmail(prefix) => `${prefix}_${Date.now()}@test.com`
//     2 bar call kore dekho duita alada ashe ki na.
// TODO:


// Q8. const errorMsg = "Error: Invalid password. Try again.";
//     Check koro message e "Invalid" ache ki na, ar "Error: " bad diye clean message print koro.
// TODO:


// Q9. "playwright" word ta ulta kore print koro. (hint: split("") -> reverse() -> join(""))
// TODO:


// BONUS: const sentence = "i am learning playwright";
//        Prottek word er prothom okkhor boro hat (capitalize) koro: "I Am Learning Playwright"
