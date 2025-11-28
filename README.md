# Single Calculator

A simple single-page calculator built with HTML, CSS, and JavaScript.

Files:

- `index.html` — main page
- `styles.css` — styling
- `script.js` — logic (clicks + keyboard)

Usage:

- Open `index.html` in your browser.
- Buttons and keyboard both work. Keys supported: digits, `.`, `+ - * /`, `%`, `Enter` to evaluate, `Backspace` to delete, `Escape` to clear.
 - Open `index.html` in your browser.
 - Buttons and keyboard both work. Keys supported: digits, `.`, `+ - * /`, `%`, `Enter` to evaluate, `Backspace` to delete, `Escape` to clear.
 - There's a "Show result in Ge'ez" toggle (enabled by default). When on, integer results will be displayed using Ethiopian Ge'ez numerals; the Arabic numeric result appears underneath for reference. Decimal results show the integer part in Ge'ez followed by the fractional part in Arabic digits.

Open quickly from PowerShell (Windows):

```powershell
cd "c:\Agentic AI"; start index.html
```

Notes:

- Expression validator allows digits, parentheses, `+ - * /` and `.`. Percent (`%`) is interpreted as division by 100 (e.g. `50%` => `0.5`).
- The implementation uses a minimal safe evaluation approach. Avoid pasting untrusted expressions into the input if you modify the code.

Backend & Login
- A simple Node.js + Express backend is included to handle user registration and login with a SQLite database.
- Start the server and open the login page:

```powershell
cd "c:\Agentic AI"
npm install
npm start
# then open http://localhost:3000/public/login.html in your browser
```

Security notes:
- Passwords are hashed with `bcryptjs` before storage.
- The server uses cookie sessions (`express-session`) — for production replace the session secret with a secure value and consider HTTPS + secure cookie settings.
