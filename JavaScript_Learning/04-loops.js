// ==========================================================
// STEP 4: LOOPS
// Playwright e kothay lage? Multiple URL visit, table er sob row check,
// retry logic, ekta list er sob item verify korte.
// Run: node 04-loops.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) for loop: (shuru; shorto; step)
for (let i = 1; i <= 3; i++) {
  console.log("for loop:", i);
}

// 2) while loop: kotobar cholbe jana nei, shorto thakle chole
let attempts = 0;
while (attempts < 3) {
  attempts++;
  console.log("while attempt:", attempts);
}

// 3) for...of : array er sob item ek ek kore (Playwright e sobcheye beshi use hoy)
const browsers = ["chromium", "firefox", "webkit"];
for (const browser of browsers) {
  console.log("Testing on:", browser);
}

// 4) break (loop theke ber hoye jao) ar continue (ei round skip koro)
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // 2 skip
  if (i === 4) break; // 4 e thamo
  console.log("i =", i); // 1, 3
}

// 5) Index shoho array loop
for (let i = 0; i < browsers.length; i++) {
  console.log(i, browsers[i]);
}

// ---------- PART 2: PRACTICE ----------

// Q1. 1 theke 10 porjonto print koro.
// TODO:


// Q2. 1 theke 100 er sum ber koro. (Answer 5050 howa uchit)
// TODO:


// Q3. 1 theke 20 er moddhe shudhu even number print koro.
// TODO:


// Q4. 5 er pahar (multiplication table) print koro: "5 x 1 = 5" ... "5 x 10 = 50"
// TODO:


// Q5. const urls = ["/home", "/login", "/cart", "/profile"];
//     for...of diye print koro: "Visiting: https://example.com/home" (sob URL er jonno)
// TODO:


// Q6. while loop diye retry simulate koro:
//     let attempt = 0; maxRetry = 3. Prottek attempt e "Attempt N failed, retrying..." print koro.
//     Last e "Gave up after 3 attempts" print koro.
// TODO:


// Q7. const results = ["PASS", "PASS", "FAIL", "PASS", "FAIL"];
//     a) kotota PASS ar kotota FAIL count koro.
//     b) prothom FAIL kon index e ache ber koro (break use koro).
// TODO:


// Q8. const tests = ["login", "search", "SKIP", "checkout", "SKIP"];
//     "SKIP" gulo continue diye bad diye baki gulo print koro.
// TODO:


// Q9. Ulta gune: 10 theke 1 porjonto print koro.
// TODO:


// BONUS: Nested loop diye ei pattern print koro:
// *
// **
// ***
// ****
