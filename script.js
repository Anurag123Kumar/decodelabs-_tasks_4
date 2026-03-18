/* ============================================================
   DecodeLabs — Project 4 | script.js
   Form Design & Validation — The Deployed Validation Engine
   IPO Pattern: Input (HTML) → Process (JS/Regex) → Output (UI/ARIA)
   ============================================================ */

'use strict';

/* ============================================================
   DARK MODE TOGGLE
   Input: click on .js-theme-toggle
   Process: read current data-theme, flip it
   Output: data-theme attribute updated, icon swapped
   ============================================================ */
const themeToggleBtn = document.querySelector('.js-theme-toggle');
const themeIcon      = themeToggleBtn?.querySelector('.theme-icon');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('dl-theme', theme);
}

if (themeToggleBtn) {
    // Restore saved preference
    const saved = localStorage.getItem('dl-theme') || 'light';
    applyTheme(saved);

    themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
}

/* ============================================================
   SKILL CARD FLIP
   Input: click on .js-flip-card
   Process: toggle is-flipped class
   Output: 3D CSS flip animation
   ============================================================ */
document.querySelectorAll('.js-flip-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
    // Keyboard support
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('is-flipped');
        }
    });
});

/* ============================================================
   ACCORDION
   Input: click on .js-accordion-trigger
   Process: toggle is-open class, update aria-expanded, hidden
   Output: panel reveals/hides with transition
   ============================================================ */
const accordionItems = document.querySelectorAll('.js-accordion-item');

accordionItems.forEach(item => {
    const trigger = item.querySelector('.js-accordion-trigger');
    const panel   = item.querySelector('.accordion-panel');
    const icon    = trigger.querySelector('.accordion-icon');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        // Close all
        accordionItems.forEach(other => {
            other.classList.remove('is-open');
            other.querySelector('.js-accordion-trigger')?.setAttribute('aria-expanded', 'false');
            const p = other.querySelector('.accordion-panel');
            if (p) p.hidden = true;
            const ic = other.querySelector('.accordion-icon');
            if (ic) ic.textContent = '+';
        });

        // Open clicked
        if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            panel.hidden = false;
            if (icon) icon.textContent = '−';
        }
    });
});

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
const revealEls = document.querySelectorAll('.arch-card, .skill-card');
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   STATS — animated counters
   ============================================================ */
const elValidCount = document.querySelector('.js-valid-count');
const elErrorCount = document.querySelector('.js-error-count');
const elFieldCount = document.querySelector('.js-field-count');

let totalErrors = 0;
let totalValid  = 0;
let totalFilled = 0;

function bumpStat(el, newValue) {
    if (!el) return;
    el.textContent = newValue;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 300);
}

/* ============================================================
   =====================================================
   VALIDATION ENGINE — The Deployed Architecture
   =====================================================
   ============================================================ */

/* ---------- REGEX INSPECTORS ---------- */
const REGEX = {
    name:     /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,60}$/,
    email:    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone:    /^(\+91[\s-]?)?[6-9]\d{9}$/,
    password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
    github:   /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/?$/,
};

/* ---------- HELPER: show/clear field error ---------- */
function showFieldError(inputEl, errorEl, message) {
    inputEl.classList.add('is-error');
    inputEl.classList.remove('is-valid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.hidden = false;
    totalErrors++;
    if (elErrorCount) bumpStat(elErrorCount, totalErrors);
}

function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('is-error');
    inputEl.setAttribute('aria-invalid', 'false');
    errorEl.hidden = true;
    errorEl.textContent = '';
}

function showFieldSuccess(inputEl) {
    inputEl.classList.add('is-valid');
    inputEl.classList.remove('is-error');
    inputEl.setAttribute('aria-invalid', 'false');
}

/* ---------- INDIVIDUAL FIELD VALIDATORS ---------- */

/* Full Name */
function validateName(showErrors) {
    const input = document.getElementById('full-name');
    const errEl = document.getElementById('name-error');
    if (!input || !errEl) return true;
    const val = input.value.trim();

    if (val === '') {
        if (showErrors) showFieldError(input, errEl, 'Full name is required.');
        else clearFieldError(input, errEl);
        return false;
    }
    if (!REGEX.name.test(val)) {
        if (showErrors) showFieldError(input, errEl, 'Name must be 2–60 characters and contain only letters.');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Email */
function validateEmail(showErrors) {
    const input = document.getElementById('email');
    const errEl = document.getElementById('email-error');
    if (!input || !errEl) return true;
    const val = input.value.trim();

    if (val === '') {
        if (showErrors) showFieldError(input, errEl, 'Email address is required.');
        return false;
    }
    if (!REGEX.email.test(val)) {
        if (showErrors) showFieldError(input, errEl, 'Enter a valid email: user@domain.tld');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Phone */
function validatePhone(showErrors) {
    const input = document.getElementById('phone');
    const errEl = document.getElementById('phone-error');
    if (!input || !errEl) return true;
    const val = input.value.trim();

    if (val === '') {
        if (showErrors) showFieldError(input, errEl, 'Phone number is required.');
        return false;
    }
    if (!REGEX.phone.test(val)) {
        if (showErrors) showFieldError(input, errEl, 'Enter a valid 10-digit Indian mobile number.');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Password — returns strength level 0–4 */
function getPasswordStrength(val) {
    let score = 0;
    if (val.length >= 8)                      score++;
    if (/[A-Z]/.test(val))                    score++;
    if (/[a-z]/.test(val) && /[0-9]/.test(val)) score++;
    if (/[#?!@$%^&*-]/.test(val))            score++;
    return score;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];

function validatePassword(showErrors) {
    const input     = document.getElementById('password');
    const errEl     = document.getElementById('password-error');
    const fillEl    = document.querySelector('.js-strength-fill');
    const labelEl   = document.querySelector('.js-strength-label');
    if (!input || !errEl) return true;
    const val = input.value;

    // Update strength meter
    const level = val.length === 0 ? 0 : getPasswordStrength(val);
    if (fillEl) fillEl.setAttribute('data-level', level);
    if (labelEl) labelEl.textContent = val.length === 0 ? 'Strength' : STRENGTH_LABELS[level] || 'Weak';

    if (val === '') {
        if (showErrors) showFieldError(input, errEl, 'Password is required.');
        return false;
    }
    if (!REGEX.password.test(val)) {
        if (showErrors) showFieldError(input, errEl, 'Password needs: uppercase, lowercase, number, special char (#?!@$%^&*-), min 8 characters.');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Confirm Password — cross-field check */
function validateConfirm(showErrors) {
    const input     = document.getElementById('confirm-password');
    const pwInput   = document.getElementById('password');
    const errEl     = document.getElementById('confirm-error');
    if (!input || !errEl || !pwInput) return true;

    if (input.value === '') {
        if (showErrors) showFieldError(input, errEl, 'Please confirm your password.');
        return false;
    }
    if (input.value !== pwInput.value) {
        if (showErrors) showFieldError(input, errEl, 'Passwords do not match.');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Track (select) */
function validateTrack(showErrors) {
    const input = document.getElementById('track');
    const errEl = document.getElementById('track-error');
    if (!input || !errEl) return true;

    if (input.value === '') {
        if (showErrors) showFieldError(input, errEl, 'Please select a learning track.');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* GitHub (optional) */
function validateGithub(showErrors) {
    const input = document.getElementById('github');
    const errEl = document.getElementById('github-error');
    if (!input || !errEl) return true;
    const val = input.value.trim();

    if (val === '') {
        clearFieldError(input, errEl);
        input.classList.remove('is-valid');
        return true; // optional
    }
    if (!REGEX.github.test(val)) {
        if (showErrors) showFieldError(input, errEl, 'Must be a valid GitHub URL: https://github.com/username');
        return false;
    }
    clearFieldError(input, errEl);
    showFieldSuccess(input);
    return true;
}

/* Terms checkbox */
function validateTerms(showErrors) {
    const input = document.getElementById('terms');
    const errEl = document.getElementById('terms-error');
    if (!input || !errEl) return true;

    if (!input.checked) {
        if (showErrors) showFieldError(input, errEl, 'You must agree to the Terms of Service to register.');
        return false;
    }
    clearFieldError(input, errEl);
    return true;
}

/* ============================================================
   BLUR (on-leave) VALIDATION
   Each field validates when the user leaves it — no interruption
   while typing.
   ============================================================ */
const blurMap = [
    { id: 'full-name',        fn: () => validateName(true) },
    { id: 'email',            fn: () => validateEmail(true) },
    { id: 'phone',            fn: () => validatePhone(true) },
    { id: 'password',         fn: () => validatePassword(true) },
    { id: 'confirm-password', fn: () => validateConfirm(true) },
    { id: 'track',            fn: () => validateTrack(true) },
    { id: 'github',           fn: () => validateGithub(true) },
];

blurMap.forEach(({ id, fn }) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('blur', fn);
});

// Re-validate confirm if password changes after confirm was touched
const pwEl = document.getElementById('password');
if (pwEl) {
    pwEl.addEventListener('input', () => {
        validatePassword(false);
        const confirmEl = document.getElementById('confirm-password');
        if (confirmEl && confirmEl.value !== '') validateConfirm(true);
    });
}

/* ============================================================
   CHARACTER COUNTER — Bio textarea
   ============================================================ */
const bioTextarea  = document.getElementById('bio');
const charCounterEl = document.querySelector('.js-char-counter');

if (bioTextarea && charCounterEl) {
    bioTextarea.addEventListener('input', () => {
        const len = bioTextarea.value.length;
        const max = parseInt(bioTextarea.getAttribute('maxlength'), 10) || 250;
        charCounterEl.textContent = `${len} / ${max}`;
        charCounterEl.classList.remove('is-warn', 'is-max');
        if (len >= max) charCounterEl.classList.add('is-max');
        else if (len >= max * 0.8) charCounterEl.classList.add('is-warn');
    });
}

/* ============================================================
   PASSWORD SHOW/HIDE TOGGLE
   ============================================================ */
document.querySelectorAll('.js-toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const field    = document.getElementById(targetId);
        if (!field) return;
        const isText = field.getAttribute('type') === 'text';
        field.setAttribute('type', isText ? 'password' : 'text');
        btn.setAttribute('aria-label', isText ? 'Show password' : 'Hide password');
        btn.querySelector('span').textContent = isText ? '👁️' : '🙈';
    });
});

/* ============================================================
   LIVE PAYLOAD INSPECTOR
   Builds a JSON preview from current field values
   ============================================================ */
const payloadOutput = document.querySelector('.js-payload-output');
const payloadDot    = document.querySelector('.js-payload-dot');

function buildPayload() {
    const name    = document.getElementById('full-name')?.value.trim()  || '';
    const email   = document.getElementById('email')?.value.trim()       || '';
    const phone   = document.getElementById('phone')?.value.trim()       || '';
    const track   = document.getElementById('track')?.value              || '';
    const github  = document.getElementById('github')?.value.trim()      || '';
    const bio     = document.getElementById('bio')?.value.trim()         || '';
    const terms   = document.getElementById('terms')?.checked            ?? false;

    // Count how many required fields have data
    let filled = 0;
    if (name)  filled++;
    if (email) filled++;
    if (phone) filled++;
    if (track) filled++;
    if (terms) filled++;
    if (totalFilled !== filled) { totalFilled = filled; bumpStat(elFieldCount, filled); }

    const payload = {
        name:    name  || null,
        email:   email || null,
        phone:   phone || null,
        track:   track || null,
        github:  github || null,
        bio:     bio   || null,
        termsAccepted: terms,
        status: 'pending',
    };

    return JSON.stringify(payload, null, 2);
}

function updatePayload(status = 'pending') {
    if (!payloadOutput) return;
    const json = buildPayload();
    // Replace status field
    const updated = json.replace('"status": "pending"', `"status": "${status}"`);
    payloadOutput.textContent = updated;

    if (payloadDot) {
        payloadDot.className = 'payload-dot';
        if (status === 'approved')       payloadDot.classList.add('payload-dot--valid');
        else if (status === 'rejected')  payloadDot.classList.add('payload-dot--error');
        else                             payloadDot.classList.add('payload-dot--pending');
    }
}

// Update payload on any input
document.getElementById('registration-form')?.querySelectorAll('input, select, textarea')
    .forEach(el => el.addEventListener('input', () => updatePayload()));

// Initialize
updatePayload();

/* ============================================================
   FORM SUBMIT — The Main Gatekeeper
   Phase 2: Shield — event.preventDefault() + run all validators
   ============================================================ */
const regForm      = document.getElementById('registration-form');
const successBanner = document.getElementById('success-banner');
const submitStatus = document.getElementById('submit-status');

if (regForm) {
    regForm.addEventListener('submit', (event) => {
        /* ---- PHASE 2: SHIELD — Stop the memory wipe ---- */
        event.preventDefault();

        /* ---- PHASE 2: GATEKEEPER — Run all validators ---- */
        const results = [
            validateName(true),
            validateEmail(true),
            validatePhone(true),
            validatePassword(true),
            validateConfirm(true),
            validateTrack(true),
            validateGithub(true),
            validateTerms(true),
        ];

        const allValid = results.every(Boolean);

        if (!allValid) {
            /* ---- PHASE 3: COMMUNICATOR — Report failure ---- */
            updatePayload('rejected');
            if (submitStatus) {
                submitStatus.textContent = 'Submission blocked. Please fix the errors above.';
            }

            // Focus first error field for accessibility
            const firstError = regForm.querySelector('[aria-invalid="true"]');
            if (firstError) firstError.focus();
            return;
        }

        /* ---- PHASE 3: COMMUNICATOR — Approved payload ---- */
        totalValid++;
        bumpStat(elValidCount, totalValid);
        updatePayload('approved');

        // Show success banner
        if (successBanner) {
            successBanner.hidden = false;
            successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (submitStatus) {
            submitStatus.textContent = 'Registration successful! Your payload has been approved.';
        }

        // Reset form after short delay
        setTimeout(() => {
            regForm.reset();
            // Clear all validation states
            regForm.querySelectorAll('.field-input').forEach(el => {
                el.classList.remove('is-valid', 'is-error');
                el.setAttribute('aria-invalid', 'false');
            });
            regForm.querySelectorAll('.field-error').forEach(el => { el.hidden = true; });
            const fillEl = document.querySelector('.js-strength-fill');
            if (fillEl) fillEl.setAttribute('data-level', '0');
            const labelEl = document.querySelector('.js-strength-label');
            if (labelEl) labelEl.textContent = 'Strength';
            if (charCounterEl) charCounterEl.textContent = '0 / 250';
            updatePayload();
        }, 4000);
    });
}

// Close success banner
document.querySelector('.js-success-close')?.addEventListener('click', () => {
    if (successBanner) successBanner.hidden = true;
});

/* ============================================================
   REGEX LIVE TESTER (Payload Panel)
   ============================================================ */
const regexSelect  = document.querySelector('.js-regex-select');
const regexInput   = document.querySelector('.js-regex-input');
const regexResult  = document.querySelector('.js-regex-result');
const regexPattern = document.querySelector('.js-regex-pattern');

const REGEX_MAP = {
    email:    { rx: REGEX.email,    label: 'Email Pattern' },
    password: { rx: REGEX.password, label: 'Password Policy' },
    phone:    { rx: REGEX.phone,    label: 'Phone Number' },
    github:   { rx: REGEX.github,   label: 'GitHub URL' },
};

function runRegexTest() {
    if (!regexSelect || !regexInput || !regexResult) return;
    const key  = regexSelect.value;
    const val  = regexInput.value;
    const map  = REGEX_MAP[key];
    if (!map) return;

    if (regexPattern) regexPattern.textContent = map.rx.toString();

    if (val === '') {
        regexResult.innerHTML = '<span class="regex-badge">Enter a value above</span>';
        return;
    }

    const pass = map.rx.test(val);
    regexResult.innerHTML = pass
        ? `<span class="regex-badge regex-badge--pass">✓ VALID — passes ${map.label}</span>`
        : `<span class="regex-badge regex-badge--fail">✕ INVALID — fails ${map.label}</span>`;
}

regexSelect?.addEventListener('change', () => {
    if (regexInput) regexInput.value = '';
    runRegexTest();
});
regexInput?.addEventListener('input', runRegexTest);

// Initialize pattern display
if (regexPattern && REGEX_MAP.email) regexPattern.textContent = REGEX_MAP.email.rx.toString();
