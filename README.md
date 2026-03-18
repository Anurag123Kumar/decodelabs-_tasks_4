# DecodeLabs — Frontend Project 4: Form Design & Validation 🔐

> **Industrial Training Kit · Batch 2026 · Powered by DecodeLabs**
> **Optional Mastery Phase** — Engineering the Architecture of Trust

A production-grade, fully accessible form with custom JavaScript validation, regex logic gates, ARIA tethers, and dynamic UI feedback. This is the capstone of the DecodeLabs frontend series — moving from user interaction (Project 3) into **data integrity** and **application security**.

---

## 📋 Project Overview

| Field        | Details                                      |
|--------------|----------------------------------------------|
| **Project**  | Project 4 — Form Design & Validation        |
| **Batch**    | 2026                                         |
| **Track**    | Frontend Development                         |
| **Status**   | Optional Mastery Phase                       |
| **Goal**     | Create a form and validate user inputs using JavaScript |
| **Builds on**| Project 3 (Interactive Web Elements)        |

---

## 🗂️ File Structure

```
project-4/
├── index.html    # Semantic HTML5 form structure + ARIA attributes
├── style.css     # Mobile-first CSS with dark mode + validation state classes
├── script.js     # Full validation engine — regex, blur, submit, ARIA, live payload
└── README.md     # This file
```

---

## ✅ Implementation Checklist

All key requirements from the project brief are implemented:

- [x] **Input fields** — name, email, phone, password, confirm password, track select, GitHub URL, bio textarea, terms checkbox
- [x] **Error messages** — per-field, dynamically injected on blur and submit
- [x] **Success message** — success banner displayed on approved payload
- [x] **Basic validation logic** — empty checks, regex pattern matching, cross-field comparison
- [x] **`event.preventDefault()`** — browser HTTP refresh blocked; custom validation is the sole gatekeeper
- [x] **`novalidate`** on `<form>` — HTML5 browser popups disabled; full JS control
- [x] **ARIA accessibility** — `aria-invalid`, `aria-describedby`, `role="alert"`, `aria-live`

---

## 🏗️ The IPO Validation Pipeline

The entire form is architected around the **Input → Process → Output** model from the brief:

| Phase | Role | Implementation |
|-------|------|----------------|
| **Input (Structure)** | The semantic HTML perimeter where data is collected | `<form>`, `<label>`, `<input>`, `<button type="submit">` |
| **Process (Gatekeeper)** | JS and Regex logic gates that inspect the data | `event.preventDefault()` + 8 validator functions + Regex patterns |
| **Output (Communicator)** | Dynamic UI and ARIA systems that guide the user | Error/success DOM injection, `aria-invalid`, live payload JSON |

---

## 🔍 Validation Logic (script.js)

### Regex Inspectors

Five dedicated regex patterns are used as the field-level logic gates:

| Field | Regex | Rule |
|-------|-------|------|
| Full Name | `/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,60}$/` | Letters only, 2–60 chars, supports accented/international characters |
| Email | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | Requires `@`, domain, and TLD — catches typos without over-engineering |
| Phone | `/^(\+91[\s-]?)?[6-9]\d{9}$/` | 10-digit Indian mobile, optional `+91` prefix, starts with 6–9 |
| Password | `/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/` | Uppercase + lowercase + digit + special char + min 8 characters |
| GitHub URL | `/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/?$/` | Must start with `https://github.com/` followed by a valid username |

### Validation Strategy

**Blur validation** — each field validates when the user leaves it (`blur` event), giving immediate non-interrupting feedback without screaming errors mid-typing.

**Submit validation** — all 8 validators run on submit as the final gatekeeper. A single failure blocks the payload and focuses the first invalid field for accessibility.

**Cross-field validation** — Confirm Password is compared against Password directly in JavaScript — a rule impossible with HTML5 alone.

**Password strength meter** — a 4-level strength score (Weak / Fair / Good / Strong) updates live as the user types, scored against length, case, digit, and special character criteria.

### The Default Threat: `event.preventDefault()`

```javascript
form.addEventListener('submit', (event) => {
    event.preventDefault(); // Stop the memory wipe
    // Custom validation runs safely in browser memory
});
```

Without this, a submit triggers an HTTP request that reloads the page, wiping all JavaScript state and bypassing custom logic entirely.

---

## ♿ Accessibility (ARIA Tether)

Each input is connected to its error message via two ARIA attributes:

```html
<input id="email" aria-invalid="true" aria-describedby="email-error">
<span id="email-error" role="alert" aria-live="polite">Enter a valid email: user@domain.tld</span>
```

| Attribute | Purpose |
|-----------|---------|
| `aria-invalid="true"` | Alerts assistive technology that the current value violates a constraint |
| `aria-describedby` | Physically links the input to its error `<span>` ID so screen readers announce the exact error on focus |
| `role="alert"` | Forces the error to be announced immediately when injected |
| `aria-live="polite"` | Success banner and stat counters are announced without interrupting the user's current focus |

---

## 🎛️ Form Features

### 8 Validated Fields
Full Name, Email Address, Phone Number, Password (with strength meter), Confirm Password (cross-field), Learning Track (select), GitHub URL (optional), Terms checkbox.

### Live Payload Inspector
A sidebar panel renders a live JSON preview of the current form data, updating on every keystroke. The status indicator cycles between `pending` → `rejected` → `approved`.

### Regex Live Tester
An interactive tool in the payload panel lets users test any value against the four built-in regex patterns (email, password, phone, GitHub) in real time, with pass/fail feedback and the raw regex pattern displayed.

### Password Show/Hide Toggle
An eye button toggles `type="password"` ↔ `type="text"` on both password fields, with `aria-label` updates for screen reader compatibility.

### Bio Character Counter
A live counter updates on every keystroke, turning amber at 80% and red at 100% of the 250-character limit.

### Dark Mode Toggle
Theme preference is persisted in `localStorage` and restored on page load.

### Scroll Reveal
`IntersectionObserver` triggers `.is-visible` entrance animations on architecture cards and skill cards as they enter the viewport.

---

## 🎨 CSS State Classes

JavaScript manipulates these CSS classes to drive all visual state changes:

| Class | Applied to | Effect |
|-------|-----------|--------|
| `.is-error` | `<input>` | Red border + error icon visible |
| `.is-valid` | `<input>` | Green border + check icon visible |
| `.is-flipped` | Skill cards | 3D flip reveals code snippet |
| `.is-open` | Accordion items | FAQ panel expands |
| `.is-visible` | Architecture cards | Fade-in slide entrance animation |
| `.is-warn` | Bio counter | Amber text at 80% limit |
| `.is-max` | Bio counter | Red text at 100% limit |

---

## ⚠️ Security Note

Frontend validation is a **user experience layer**, not a security mechanism. JavaScript can be bypassed via browser DevTools or raw HTTP requests. Always implement server-side validation as the authoritative checkpoint before storing or processing any user data.

---

## 🚀 Getting Started

No build tools or dependencies required.

1. Clone or download the three project files
2. Open `index.html` in any modern browser
3. Try submitting the form empty to see all errors fire
4. Fill each field to watch blur validation and the live payload inspector update

---

## 📚 Resources Referenced

- [MDN Web Docs — Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [MDN Web Docs — ARIA: aria-invalid](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-invalid)
- [MDN Web Docs — aria-describedby](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-describedby)
- [MDN Web Docs — Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN Web Docs — Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)

---

## 📬 Contact

| Channel | Details |
|---------|---------|
| 📞 Phone | +91 89330 06408 |
| ✉ Email | decodelabs.tech@gmail.com |
| 🌎 Web | [www.decodelabs.tech](https://www.decodelabs.tech) |
| 📍 Location | Greater Lucknow, India |

---

© 2026 DecodeLabs. All rights reserved.
