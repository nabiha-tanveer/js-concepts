# Advanced JavaScript Concepts (Videos 36–51)

Covers prototypes and the prototype chain, ES6+ features (destructuring, spread/rest, optional chaining), iterators, generators, and ES Modules vs CommonJS.

## Project Structure

```
advanced-js-concepts/
├── 01-prototypes/
│   └── prototype-chain.js
├── 02-es6-syntax/
│   └── es6-features.js
├── 03-generators-iterators/
│   └── generators-iterators.js
├── 04-es-modules/
│   ├── commonjs-example/
│   │   ├── mathUtils.js
│   │   └── main.js
│   └── esm-example/
│       ├── mathUtils.mjs
│       └── main.mjs
└── README.md
```

## Topics Covered

1. Prototype Chain — Object.create, constructor functions with prototype, manual inheritance, class/extends/super
2. ES6+ Syntax — destructuring, spread/rest operators, optional chaining, nullish coalescing
3. Generators & Iterators — manual iterators, generator functions, infinite sequences, custom iterables with Symbol.iterator
4. ES Modules vs CommonJS — require/module.exports vs import/export

## How to Run

```bash
node 01-prototypes/prototype-chain.js
node 02-es6-syntax/es6-features.js
node 03-generators-iterators/generators-iterators.js
node 04-es-modules/commonjs-example/main.js
node 04-es-modules/esm-example/main.mjs
```

---
**Author:** Nabiha Tanveer
