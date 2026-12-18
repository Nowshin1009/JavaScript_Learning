// ==========================================================
// STEP 12: ERROR HANDLING (try / catch / finally)
// Playwright e kothay lage? Test fail hole screenshot nite, optional element
// na pele crash na kore skip korte, cleanup (browser close) korte.
// Run: node 12-error-handling.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) try / catch: error hole program crash na kore catch e jay
try {
  const result = JSON.parse("{ invalid json }"); // error hobe
  console.log(result);
} catch (error) {
  console.log("Caught:", error.message);
}
console.log("Program cholche... crash hoyni");

// 2) Common error type
try {
  const user = null;
  console.log(user.name); // null er property pawa jay na
} catch (error) {
  console.log(error.name, "-", error.message); // TypeError
}

// 3) finally: error hok ba na hok, shobshomoy cholbe (cleanup er jonno)
try {
  console.log("Browser open");
  throw new Error("Test failed");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Browser close (cleanup)"); // Playwright e browser.close() ekhane hoy
}

// 4) Nije error throw kora: throw new Error("message")
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}
try {
  console.log(divide(10, 2));
  console.log(divide(5, 0));
} catch (e) {
  console.log("Caught:", e.message);
}

// 5) Async function e try/catch (await er sathe)
const failAfter = (ms) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout!")), ms));

async function asyncDemo() {
  try {
    await failAfter(200);
  } catch (e) {
    console.log("Async caught:", e.message);
  } finally {
    console.log("Async finally");
  }
}
asyncDemo();

// 6) Real Playwright pattern (shudhu dekho):
//   try {
//     await page.click('#optional-popup-close', { timeout: 2000 });
//   } catch (e) {
//     console.log('Popup ashe nai, ekta problem na');
//   }

// ---------- PART 2: PRACTICE ----------

// Q1. JSON.parse("abc") try/catch e rekhe error message print koro.
// TODO:


// Q2. const data = undefined; data.length access koro try/catch diye. error.name ki ashe?
// TODO:


// Q3. function checkAge(age) likho: age < 0 ba age > 150 hole throw new Error("Invalid age").
//     Valid ar invalid duita diye test koro (try/catch).
// TODO:


// Q4. try/catch/finally likho: try te error throw koro, catch e message print koro,
//     finally te "Cleanup done" print koro. Output order mile ki na dekho.
// TODO:


// Q5. function login(user, pass): user ba pass empty hole Error throw korbe ("Username/Password required").
//     3 ta test case try/catch diye cholao, PASS/FAIL print koro.
// TODO:


// Q6. async function riskyApi() likho jeta 300ms por reject kore. Try/catch/await diye handle koro.
// TODO:


// Q7. Predict koro: ei code er output order ki?
//     try { console.log("A"); throw new Error("x"); console.log("B"); }
//     catch { console.log("C"); }
//     finally { console.log("D"); }
// Amar prediction:


// Q8. Retry with error handling: function flakyStep() 3 bar er moddhe 2 bar error dey, 3rd bar success.
//     for loop + try/catch diye maxRetry = 3 retry logic likho.
// TODO:


// BONUS: Custom error class: class ValidationError extends Error { constructor(msg){ super(msg); this.name = "ValidationError"; } }
//        throw kore catch e error.name check koro.
