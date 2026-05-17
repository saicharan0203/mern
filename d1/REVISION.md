# JavaScript Revision Notes for `script.js`

This file explains the topics used in `script.js`, adds missing topics worth revising, and provides concise exercises you can push to GitHub for quick review.

---

## 1 — Core Topics Present in `script.js`

- Asynchronous JavaScript: `setTimeout()` is used to simulate async tasks and show non-blocking behavior.
- Callback functions: functions passed into other functions and called when async work finishes (`checkingInventory`, `createOrder`, `chargePayment`, `sendInvoice`).
- Callback Hell / Pyramid of Doom: nested callbacks in `main()` illustrate readability and maintenance problems.
- Promises (example is commented out): `new Promise((res, rej) => { ... })` with `.then()` and `.catch()`.
- `fetch()` API: network request, `response.json()`, iterating `data.results`, and `.catch()` for errors.

---

## 2 — Important Missing / Expanded Topics (added here)

### a) `async` / `await` (recommended)
- Use to write sequential asynchronous code that reads like synchronous code.
- Example:
```js
async function fetchUsers() {
  try {
    const res = await fetch('https://randomuser.me/api/?results=5');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    data.results.forEach(u => console.log(u.name.first, u.name.last));
  } catch (err) {
    console.error('Fetch failed', err);
  }
}
```

### b) Robust `fetch()` usage
- Always check `response.ok` before calling `response.json()`.
- Use `AbortController` to cancel long requests.
- Use proper `fetch` options when sending data (method, headers, body, credentials).

Example with timeout:
```js
const controller = new AbortController();
const id = setTimeout(() => controller.abort(), 5000);
try {
  const res = await fetch(url, { signal: controller.signal });
  clearTimeout(id);
  // handle res
} catch (err) {
  if (err.name === 'AbortError') console.warn('Request aborted');
}
```

### c) Promise utilities
- `Promise.all()` — wait for many promises (fails fast on any rejection).
- `Promise.allSettled()` — wait for all and inspect outcomes.
- `Promise.race()` — first settled Promise wins.

### d) Error handling patterns
- Use `.catch()` with Promises and `try/catch` with `async/await`.
- Surface informative errors (status codes, network vs parse errors).

### e) Event loop, microtasks vs macrotasks
- `setTimeout()` callbacks are macrotasks; promise callbacks run in the microtask queue.
- This affects observable order when mixing timers and promises.

### f) Modern ES (useful review)
- Modules (`import` / `export`), template literals, destructuring, spread/rest, default params.
- `let` / `const` vs `var` and block scoping.

### g) Browser vs Node differences
- `fetch()` is available in modern browsers; Node.js has `fetch` in newer versions or via `node-fetch`.
- DOM APIs exist only in the browser.

### h) Security and networking basics
- CORS: why cross-origin requests may be blocked and how servers opt-in.
- Avoid exposing secrets in client code; use environment variables on servers.

### i) Performance and caching
- Browser caching headers; `Cache-Control`, `ETag`.
- Debounce/throttle patterns for UI-driven requests.

### j) Testing, debugging, and tooling
- Use browser DevTools to inspect network calls, breakpoints, and the call stack.
- Unit test async code with frameworks like Jest (use `done`/async/await or return Promises).
- Lint with ESLint and format with Prettier.

### k) Best practices and readability
- Prefer `async/await` or promise chains over deeply nested callbacks.
- Extract repeated logic into small reusable functions.
- Always handle errors and edge cases (network failures, null data).

---

## 3 — Short Examples (quick reference)

- Convert callback flow to Promises (skeleton):
```js
function checkingInventory() {
  return new Promise(res => setTimeout(() => res('inventory ok'), 2000));
}

checkingInventory()
  .then(createOrder)
  .then(chargePayment)
  .then(sendInvoice)
  .catch(err => console.error('Order pipeline error', err));
```

- `fetch()` with `async/await` and `response.ok` check is shown above.

---

## 4 — Exercises (practice and push to GitHub)

- Exercise 1: Rewrite `main()` so each step returns a Promise; chain them and add proper error handling.
- Exercise 2: Re-implement the `fetch()` call with `async/await`, check `response.ok`, and handle timeouts with `AbortController`.
- Exercise 3: Create a small README in this folder that documents how to run examples and lists the key concepts.

---

## 5 — Quick Git commands to push this file

Run these from `d1` or the repo root:

```bash
git add d1/REVISION.md
git commit -m "docs: expand revision notes for script.js (async, fetch, best practices)"
git push
```

---

Update this file as you learn: add short code snippets or links to MDN and practice problems. Keep each entry focused so `REVISION.md` remains an effective quick-review resource.
