// ==========================================================
// STEP 9: MODULES (import / export)
// Playwright e kothay lage? Prottek test file ar Page Object file alada thake.
// import { test, expect } from '@playwright/test'  <-- eta module import.
//
// ** AGE EKTA KAJ: package.json e "type": "module" thakte hobe. **
// (Amar deoa package.json e ache. Tomar ta te na thakle add koro.)
//
// Run: node 09-modules.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// Named import: { } er vitore, naam hubohu mile thakte hobe
import { BASE_URL, add, greet } from "./09-helpers.js";
// Default import: { } chara, naam nijer moto deowa jay
import randomEmail from "./09-helpers.js";
// Built-in Node module-o import kora jay
import { readFileSync } from "fs";

console.log(BASE_URL);
console.log(add(2, 3));
console.log(greet("Nowshin"));
console.log(randomEmail());

// Rename kore import (as)
import { add as sum } from "./09-helpers.js";
console.log(sum(10, 20));

// Notes:
// - Local file import e path "./" diye shuru ar ".js" extension lage
// - Named export er import { } e, default export er import { } chara
// - Playwright e: import { test, expect } from '@playwright/test';  (named)
//                 import { LoginPage } from '../pages/LoginPage.js';

console.log("package.json er size:", readFileSync("./package.json").length, "bytes");

// ---------- PART 2: PRACTICE ----------

// Q1. Nije notun file banao: 09-mathUtils.js
//     Tate export koro: multiply(a, b), subtract(a, b), ar const PI = 3.14 (named export).
//     Ei file e tarpor import kore print koro.
// TODO:


// Q2. 09-mathUtils.js e ekta DEFAULT export add koro: function isEven(n)
//     Import kore use koro.
// TODO:


// Q3. Ekta "testData.js" file banao jeta export kore:
//     export const users = [{ username: "valid", password: "1234" }, ...]
//     export const config = { baseUrl: "...", timeout: 5000 }
//     Ei file import kore users er upor loop chalao.
// TODO:


// Q4. Import rename (as) practice: 09-mathUtils.js er multiply ke "times" naame import koro.
// TODO:


// Q5. Error khuje ber koro: 09-helpers.js theke { addd } import korle ki error ashe?
//     (Eta try kore error message porte shekho, tarpor thik kore dao.)
// Amar observation:


// BONUS: Ekta utils/ folder banao, tate string-helpers.js rakho, ar "./utils/string-helpers.js" path diye import koro.
