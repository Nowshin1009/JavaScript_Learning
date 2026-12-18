// ==========================================================
// STEP 7: OBJECTS & DESTRUCTURING
// Playwright e kothay lage? Test data (user, product), config,
// ar playwright.config.js er sobkichu object. Array of objects = test data table.
// Run: node 07-objects.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) Object = key: value pair er set
const user = {
  name: "Nowshin",
  age: 24,
  isTester: true,
  skills: ["manual", "api"],
  address: { city: "Dhaka", country: "Bangladesh" }, // nested object
};

// 2) Access: dot ba bracket
console.log(user.name);
console.log(user["age"]);
console.log(user.address.city); // nested
console.log(user.skills[0]);

// 3) Add / change / delete
user.email = "nowshin@test.com";
user.age = 25;
delete user.isTester;
console.log(user);

// 4) Keys, values, entries
console.log(Object.keys(user));
console.log(Object.values(user));
for (const [key, value] of Object.entries({ a: 1, b: 2 })) {
  console.log(key, "=>", value);
}

// 5) Destructuring: object theke value ek line e ber kora
const { name, email } = user;
console.log(name, email);
const { city } = user.address;
console.log(city);
// rename + default value
const { name: fullName, phone = "N/A" } = user;
console.log(fullName, phone);

// 6) Function parameter e destructuring (Playwright e khub dekha jay: async ({ page }) => ...)
function printUser({ name, age }) {
  console.log(`${name} is ${age}`);
}
printUser(user);

// 7) Spread: copy / merge
const defaults = { browser: "chromium", headless: true };
const myConfig = { ...defaults, headless: false, timeout: 5000 };
console.log(myConfig);

// 8) Array of objects: TEST DATA
const loginData = [
  { username: "valid", password: "1234", expected: "success" },
  { username: "valid", password: "wrong", expected: "error" },
];
for (const data of loginData) {
  console.log(`Test: ${data.username}/${data.password} => ${data.expected}`);
}

// 9) JSON
const json = JSON.stringify({ a: 1 });
console.log(json, JSON.parse(json));

// ---------- PART 2: PRACTICE ----------

// Q1. Ekta "product" object banao: name, price, inStock, tags (array).
//     name ar price alada kore print koro.
// TODO:


// Q2. product e "discount: 10" add koro, inStock change kore false koro, tags delete koro.
// TODO:


// Q3. Object.keys ar Object.values diye product er sob key ar value print koro.
// TODO:


// Q4. Destructuring diye product theke name ar price ber koro.
//     price ke "productPrice" naame rename koro. "category" na thakle default "General".
// TODO:


// Q5. Ekta config object banao: { baseUrl, timeout, retries }.
//     Spread diye notun config banao jeta timeout 10000 kore, ar "headless: true" add kore.
// TODO:


// Q6. Nested object: const order = { id: 101, customer: { name: "A", address: { city: "Dhaka" } }, items: [...] }
//     customer name, city, ar prothom item er naam print koro.
// TODO:


// Q7. Array of objects:
//     const users = [
//       { name: "A", role: "admin", active: true },
//       { name: "B", role: "customer", active: false },
//       { name: "C", role: "customer", active: true },
//     ];
//     a) shudhu active user gulo filter koro
//     b) sob user er name er array banao (map)
//     c) prothom "admin" role er user find koro
// TODO:


// Q8. loginData (upore) er upor loop chalao, protita er jonno {username, password} destructure kore
//     "Trying X with Y" print koro.
// TODO:


// BONUS: Ekta function likho: createUser(name, role = "customer") jeta object return kore { name, role, createdAt: Date.now() }.
