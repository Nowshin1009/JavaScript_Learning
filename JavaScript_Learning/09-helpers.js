// ==========================================================
// 09-helpers.js: eta 09-modules.js er jonno helper file.
// Eikhane function EXPORT kora hoy, onno file e IMPORT kora hoy.
// ==========================================================

// Named export: ekta file theke onek ta export kora jay
export const BASE_URL = "https://example.com";

export function add(a, b) {
  return a + b;
}

export const greet = (name) => `Hello, ${name}!`;

// Default export: ekta file theke ekta main jinis (ekta-i hote pare)
export default function randomEmail() {
  return `user_${Date.now()}@test.com`;
}
