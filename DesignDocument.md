# Design Document

## 🔧 Architecture

This project is a client-side URL shortener built with React using Create React App (CRA).  
It uses:

- React + React Router for SPA navigation
- Material UI for UI components
- LocalStorage for data persistence
- Custom logging middleware to simulate server-side logging

---

## 🧩 Component Responsibilities

- **App.js**: Defines all the routes and acts as the entry point of the app.
- **ShortenerPage.js**:
  - Lets users input URLs, optional shortcodes, and validity.
  - Generates short links and stores metadata in localStorage.
- **StatsPage.js**:
  - Reads localStorage and shows short URL info including click history and expiration.
- **RedirectPage.js**:
  - Handles redirection based on shortcode.
  - Increments click count and logs timestamp + referrer.
- **logger.js**:
  - Custom middleware to send logs to the given backend endpoint via `fetch()`.

---

## 🌐 Routing Strategy

| Route | Component         | Purpose                        |
|-------|-------------------|--------------------------------|
| `/`   | ShortenerPage     | Main page to create short URLs |
| `/stats` | StatsPage      | View all shortened URLs and stats |
| `/:shortcode` | RedirectPage | Handles redirection to original URL |

React Router v6 is used with `<Routes>` and `<Route>`.

---

## 📝 Logging Usage

The `logEvent()` function from `LoggingMiddleware/logger.js` is used to simulate backend logging.

Example:
```js
logEvent("Home.js: useEffect", "INFO", "frontend", "User landed on home", token);
