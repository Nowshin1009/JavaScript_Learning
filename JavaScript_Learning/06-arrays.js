// ==========================================================
// STEP 6: ARRAYS & ARRAY METHODS (map, filter, find)
// Playwright e kothay lage? Ekta list er sob item (menu, table row, product name)
// ek sathe ber kore verify korte, e.g. locator.allTextContents() ekta array dey.
// Run: node 06-arrays.js
// ==========================================================

// ---------- PART 1: LEARN ----------

const fruits = ["apple", "banana", "mango"];

// 1) Access, length
console.log(fruits[0], fruits.length); // apple 3 (index 0 theke shuru!)
console.log(fruits[fruits.length - 1]); // last item

// 2) Add / remove
fruits.push("orange"); // sheshe add
fruits.pop(); // shesh ta remove
fruits.unshift("grape"); // shurute add
fruits.shift(); // shuru ta remove
console.log(fruits);

// 3) includes, indexOf
console.log(fruits.includes("banana")); // true
console.log(fruits.indexOf("mango")); // 2   (na thakle -1)

// 4) forEach: protita item e kichu koro (kono nutun array dey na)
fruits.forEach((f) => console.log("Fruit:", f));

// 5) map: protita item BODLE NOTUN array banao
const upper = fruits.map((f) => f.toUpperCase());
console.log(upper);

// 6) filter: shorto mele shudhu oigulo rakho
const prices = [50, 120, 80, 300, 20];
const expensive = prices.filter((p) => p > 100);
console.log(expensive); // [120, 300]

// 7) find: shorto mela PROTHOM item (na pele undefined)
const firstBig = prices.find((p) => p > 100);
console.log(firstBig); // 120

// 8) some / every
console.log(prices.some((p) => p > 250)); // keu ekjon holei true
console.log(prices.every((p) => p > 10)); // shobai hote hobe

// 9) slice, join, reduce
console.log(prices.slice(1, 3)); // index 1 theke 3 er age porjonto
console.log(fruits.join(", ")); // string banay
const total = prices.reduce((sum, p) => sum + p, 0); // sob jog
console.log(total);

// 10) sort (number er jonno compare function lage)
const sorted = [...prices].sort((a, b) => a - b); // [...] = copy, original thik thake
console.log(sorted);

// ---------- PART 2: PRACTICE ----------

// Q1. const colors = ["red", "green", "blue", "yellow", "black"];
//     a) 3rd item print koro  b) last item print koro  c) length print koro
// TODO:


// Q2. "white" shesh e add koro, prothom item "red" remove koro. Array print koro.
// TODO:


// Q3. map diye numbers = [1, 2, 3, 4, 5] er prottek ta ke double koro.
// TODO:


// Q4. filter diye prices = [250, 40, 999, 120, 75] theke 100 er niche gulo ber koro.
// TODO:


// Q5. find diye emails = ["a@gmail.com", "admin@test.com", "b@yahoo.com"] theke
//     prothom "admin" wala email ber koro. (hint: includes)
// TODO:


// Q6. const menu = ["Home", "Products", "Cart", "Login"];
//     a) "Cart" menu te ache ki na (includes)
//     b) menu er sob item lowercase kore notun array banao
//     c) "Home | Products | Cart | Login" format e print koro (join)
// TODO:


// Q7. scores = [45, 78, 90, 33, 67]
//     a) shobai pass (>= 40) ki na (every)  b) keu 90+ pelo ki na (some)
//     c) sum ar average ber koro (reduce)    d) boro theke choto sort koro
// TODO:


// Q8. Playwright scenario: allTextContents() theke ashlo ei array:
//     const raw = ["  Laptop ", "Phone", "  Tablet", "Phone "];
//     Trim kore (trim() method) clean array banao, tarpor duplicate "Phone" bad dao.
//     (hint: Set: [...new Set(cleanArray)])
// TODO:


// BONUS: Ekta array theke sobcheye boro number ber koro (Math.max + spread: Math.max(...arr)).
