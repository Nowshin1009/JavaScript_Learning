// ==========================================================
// STEP 10: CLASSES (Page Object Model er jonno)
// Playwright e kothay lage? POM = prottek page er jonno ekta class,
// jar vitore locator + action (login(), search()) thake.
// Run: node 10-classes.js
// ==========================================================

// ---------- PART 1: LEARN ----------

// 1) Basic class: constructor + property + method
class User {
  constructor(name, role) {
    this.name = name; // this = ei object nije
    this.role = role;
  }
  describe() {
    return `${this.name} is a ${this.role}`;
  }
}
const u1 = new User("Nowshin", "tester"); // new diye object (instance) banao
const u2 = new User("Rahim", "developer");
console.log(u1.describe());
console.log(u2.describe());

// 2) Inheritance: extends
class Admin extends User {
  constructor(name) {
    super(name, "admin"); // parent constructor call
  }
  deleteUser() {
    return `${this.name} deleted a user`;
  }
}
const admin = new Admin("Karim");
console.log(admin.describe(), "|", admin.deleteUser());

// 3) Page Object Model (POM) demo
// Asol Playwright e "page" real browser page hoy. Ekhane fake page diye shekhchi.
class FakePage {
  fill(selector, value) {
    console.log(`  [fill]  ${selector} = ${value}`);
  }
  click(selector) {
    console.log(`  [click] ${selector}`);
  }
}

class LoginPage {
  constructor(page) {
    this.page = page;
    // Locator gulo ek jaygay rakho. UI change hole shudhu ekhane update korte hobe.
    this.usernameInput = "#username";
    this.passwordInput = "#password";
    this.loginButton = "#login-btn";
  }

  login(username, password) {
    this.page.fill(this.usernameInput, username);
    this.page.fill(this.passwordInput, password);
    this.page.click(this.loginButton);
  }
}

const page = new FakePage();
const loginPage = new LoginPage(page);
console.log("Login test:");
loginPage.login("nowshin", "1234");

// Real Playwright e eta emon dekhabe (async/await Step 11 e shikhbo):
//   async login(u, p) { await this.page.fill('#username', u); ... }

// ---------- PART 2: PRACTICE ----------

// Q1. Ekta Car class banao: constructor(brand, year). method: getAge() jeta (2026 - year) return kore.
//     2 ta car banao, age print koro.
// TODO:


// Q2. BankAccount class: constructor(owner, balance = 0).
//     method deposit(amount), withdraw(amount) (balance er beshi hole "Insufficient balance" print), showBalance().
//     Test koro.
// TODO:


// Q3. Q1 er Car class ke extend kore ElectricCar banao. Extra property: batteryKwh. Extra method: describeBattery().
// TODO:


// Q4. (POM) SearchPage class banao FakePage diye:
//     locators: searchBox "#search", searchButton "#search-btn"
//     method: search(keyword) => fill kore click kore.
// TODO:


// Q5. (POM) CartPage class banao: addToCart(productName), removeFromCart(productName), checkout().
//     Prottek method e FakePage er click/fill call koro.
// TODO:


// Q6. LoginPage e ekta notun method add koro: loginAsAdmin() jeta fixed admin credential diye login() call kore.
// TODO:


// BONUS: BasePage class banao jeta constructor e page rakhe ar goto(url) method dey.
//        LoginPage ke BasePage extend koriye dao.
