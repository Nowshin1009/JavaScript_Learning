// ==========================================================
// STEP 11: ASYNC: Promise, async/await   *** SOBCHEYE IMPORTANT ***
// Playwright e kothay lage? Browser er kaj (goto, click, fill, expect) shob
// "async", mane somoy lage. Tai prottek step er age `await` lage.
// await bhule gele test flaky hoy ba fail kore. 80% beginner ei vul kore.
// Run: node 11-async-await.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// Helper: ms por resolve hoy emon Promise
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Fake login: 0.5s por success ba fail dey (Promise)
function fakeLogin(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === "1234") resolve(`${username} logged in`);
      else reject(new Error("Wrong password"));
    }, 500);
  });
}

async function main() {
  // 1) Synchronous vs async: setTimeout porer line er jonno wait kore na
  console.log("1. Start");
  setTimeout(() => console.log("3. (setTimeout) ami pore ashbo"), 0);
  console.log("2. End of sync code");
  await delay(100);

  // 2) Promise: 3 ta state: pending -> fulfilled (resolve) / rejected (reject)
  // 3) .then / .catch style (purono, Playwright e kom use hoy)
  fakeLogin("nowshin", "1234")
    .then((msg) => console.log("then:", msg))
    .catch((err) => console.log("catch:", err.message));
  await delay(700);

  // 4) async/await style (Playwright e eta-i use hoy)
  // async function e await use kora jay. await mane: "eta shesh hoye jak, tarpor pore jao"
  try {
    const msg = await fakeLogin("nowshin", "1234");
    console.log("await success:", msg);
    await fakeLogin("nowshin", "wrong"); // eta reject hobe
  } catch (err) {
    console.log("await error:", err.message);
  }

  // 5) await bhule gele ki hoy? Promise { <pending> } pai, asol value na
  const forgot = fakeLogin("a", "1234");
  console.log("await chara:", forgot); // Promise { <pending> }
  console.log("await shoho:", await forgot);

  // 6) Sequential vs Parallel
  let start = Date.now();
  await delay(500);
  await delay(500);
  console.log("Sequential ms ~", Date.now() - start); // ~1000

  start = Date.now();
  await Promise.all([delay(500), delay(500)]); // ek sathe
  console.log("Parallel ms ~", Date.now() - start); // ~500

  // 7) Playwright er asol shape (ekhon run hobe na, shudhu dekho):
  //   test('login test', async ({ page }) => {
  //     await page.goto('https://example.com');
  //     await page.fill('#username', 'nowshin');
  //     await page.click('#login-btn');
  //     await expect(page.locator('h1')).toHaveText('Dashboard');
  //   });
  // Dekho: async function + prottek line e await.
}

main();

// ---------- PART 2: PRACTICE ----------
// Practice er jonno nicher practice() function e code likho,
// tarpor niche "practice();" line uncomment koro.

async function practice() {
  // Q1. delay(1000) await kore, tarpor "1 second por" print koro.
  // TODO:

  // Q2. Predict koro, tarpor run koro (kon order e print hobe?):
  //     console.log("A");
  //     setTimeout(() => console.log("B"), 0);
  //     console.log("C");
  // Amar prediction:

  // Q3. fakeLogin("rahim", "1234") await kore result print koro.
  // TODO:

  // Q4. fakeLogin("rahim", "wrong") try/catch diye handle koro. Error message print koro.
  // TODO:

  // Q5. 3 ta fakeLogin ek sathe Promise.all diye chalao (3 ta alada user). Result array print koro.
  //     Somoy kom lage ki na Date.now() diye check koro.
  // TODO:

  // Q6. async function fetchProducts() likho: 300ms delay kore ["Laptop", "Phone"] return kore.
  //     Call kore await diye pao, loop kore print koro.
  // TODO:

  // Q7. Retry: async function loginWithRetry() likho.
  //     Prothome wrong password diye try, fail hole 2 bar retry (3rd attempt e sothik password "1234").
  //     Prottek attempt e "Attempt N" print koro.
  // TODO:

  // Q8. Bug khuje ber koro (await bhule jawa). Ki vul? Fix koro:
  //     async function bug() {
  //       const result = fakeLogin("x", "1234");
  //       console.log("Result:", result.toUpperCase()); // TypeError. Kano?
  //     }
  // Amar observation:
}

// practice();   // <-- practice shesh hole eta uncomment koro

// BONUS: Promise.race([delay(100), delay(500)]) ki kore? Test kore dekho.
