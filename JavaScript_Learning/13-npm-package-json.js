// ==========================================================
// STEP 13: npm & package.json
// Playwright e kothay lage? `npm init playwright@latest` diyei setup hoy.
// package.json e dependency ar test script (npm test) thake. CI/CD o eta use kore.
// Run: node 13-npm-package-json.js
// ==========================================================

import { readFileSync } from "fs";

// ---------- PART 1: LEARN ----------
// Eta mostly terminal er topic. Niche comment e concept, niche code e package.json porar demo.

// 1) npm = Node Package Manager. Onno der banano library (package) install korar tool.
// 2) package.json = tomar project er "ID card":
//    - name, version
//    - scripts: shortcut command ("npm run s02")
//    - dependencies: project cholte jegulo lage
//    - devDependencies: shudhu development/test e jegulo lage (Playwright ekhane thake)
// 3) node_modules/ = install kora package er folder. Boro, tai Git e push korbe NA.
//    .gitignore e "node_modules/" likhe rakho (deoa ache).
// 4) package-lock.json = exact version lock kore. Eta Git e push korbe.
// 5) npx = package install na kore directly chalano (npx playwright test)

// Terminal commands:
//   npm init -y                        // package.json banao
//   npm install dayjs                  // dependency add
//   npm install -D @playwright/test    // dev dependency (-D = devDependencies)
//   npm uninstall dayjs                // remove
//   npm install                        // package.json dekhe sob install (notun clone e lage)
//   npm run s02                        // scripts er command chalano
//   npm test                           // "test" script er shortcut
//   npx playwright test                // Playwright test run

// Package.json porte JS diye:
const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));
console.log("Name:", pkg.name);
console.log("Version:", pkg.version);
console.log("Scripts:", Object.keys(pkg.scripts));
console.log("Dependencies:", pkg.dependencies ?? "(kichu nai ekhono)");
console.log("DevDependencies:", pkg.devDependencies ?? "(kichu nai ekhono)");

// Version symbol: "^1.5.0" = 1.x.x e update hote pare, "~1.5.0" = 1.5.x porjonto, "1.5.0" = exact.

// ---------- PART 2: PRACTICE (terminal + file e kaj) ----------

// Q1. package.json e notun script add koro: "start": "node 01-hello.js"
//     Tarpor `npm start` chalao.
//
// Q2. `npm install dayjs` chalao. package.json e dependencies e ki add holo dekho.
//     node_modules/ folder ta dekho. Tarpor ekta .js file e import dayjs diye aj er date print koro:
//       import dayjs from "dayjs";  console.log(dayjs().format("YYYY-MM-DD"));
//
// Q3. dayjs uninstall koro. package.json theke gelo ki na dekho.
//
// Q4. `npm install -D prettier` chalao. Eta devDependencies e geche ki na dekho.
//     Tarpor "format": "prettier --write ." script add kore `npm run format` chalao.
//
// Q5. .gitignore dekho (node_modules/ ache). `git status` e node_modules dekhacche na keno bujho.
//
// Q6. node_modules folder delete kore `npm install` chalao, abar ashe ki na dekho.
//     (Notun machine e clone korle ei kajta-i korte hoy.)
//
// Q7. Version symbol: "^1.5.0" ar "~1.5.0" er difference nijer vashay likho:
//     Amar answer:
//
// Q8. Tomar js-for-playwright repo ta commit kore GitHub e push koro, tarpor ekta README.md add koro
//     (kon step e ki shikhecho 1-2 line e likho). Push koro.
//
// BONUS (Playwright er age preview): ekta alada folder e `npm init playwright@latest` chalao
//     (JavaScript select koro). Ki ki file/folder toiri holo dekho. Ekhono test likhte hobe na, shudhu structure dekho.
