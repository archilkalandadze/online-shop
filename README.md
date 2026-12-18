# Online Shop

Node.js 20+ and npm are required.

1. Open this folder in VS Code.
2. In Terminal run `npm install`.
3. Run `npm start` and open http://localhost:8080.
4. In a separate terminal run `npm test` for Jest tests.
5. Optional: `npm run lint` and `npm run format`.

The browser runs compiled vanilla JavaScript, without a frontend framework. Products come from DummyJSON; sample data is used if the request fails. The cart is stored in localStorage, search in sessionStorage, and compact view in a cookie.

Files: src/shop.ts contains types, classes and business logic; src/main.ts contains DOM, events, API and storage; shop.test.js contains Jest tests; dist contains compiled JavaScript.
