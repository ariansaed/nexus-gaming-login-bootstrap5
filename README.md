<div align="center">

# NEXUS — Gaming Login & Register Page (Bootstrap 5, RTL)

**A free, responsive login and sign-up template with glassmorphism, neon glow and a smooth flip-card transition.**
Pure HTML, CSS and a little vanilla JavaScript on top of Bootstrap 5. RTL and Persian (Farsi) ready.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap-5.3-7952b3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![RTL ready](https://img.shields.io/badge/RTL-ready-success)
[![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/REPO-NAME?style=social)](https://github.com/YOUR-USERNAME/REPO-NAME/stargazers)

[**Live demo**](https://ariansaed.github.io/nexus-gaming-login-bootstrap5/) · [فارسی](README.fa.md) · [Report a bug](https://github.com/ariansaed/nexus-gaming-login-bootstrap5/issues)

<img src="assets/login.webp" alt="NEXUS gaming login page: dark glass card with neon gradient button and glowing background" width="860">

</div>

## Table of contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Customization](#customization)
- [Connect it to a backend](#connect-it-to-a-backend)
- [Project structure](#project-structure)
- [Accessibility](#accessibility)
- [Browser support](#browser-support)
- [Roadmap](#roadmap)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Features

- **Login and register in one card.** A flip transition switches between the two forms. The card height adapts to the visible form.
- **Built with Bootstrap 5.3 (RTL build).** Layout and utilities come from Bootstrap; the look is plain, readable CSS in a single `<style>` block.
- **Gaming look.** Glassmorphism card, animated neon orbs, grid overlay and an animated gradient button.
- **Responsive.** Tested from a 360 px phone to a 1366 px laptop. The register form fits without page scrolling on typical screens.
- **RTL and Persian ready.** Uses the [Vazirmatn](https://github.com/rastikerdar/vazirmatn) font; switching to LTR is a two-line change (see [Customization](#customization)).
- **Small and dependency-light.** One HTML file, Bootstrap CSS from a CDN (with Subresource Integrity) and no Bootstrap JavaScript.
- **Good defaults for forms.** Proper `label`/`for` pairs, `autocomplete` hints, show/hide password, client-side password confirmation check.
- **Respects reduced motion.** Animations are disabled for users who ask for it.
- **SEO-ready demo page.** Title, description, canonical URL, Open Graph / Twitter tags and JSON-LD are included.

## Screenshots

| Login | Register |
| --- | --- |
| <img src="assets/login.webp" alt="Login form on desktop" width="420"> | <img src="assets/register.webp" alt="Register form on desktop with two-column layout" width="420"> |

**Mobile**

<img src="assets/mobile.webp" alt="Register and login forms on a phone-sized screen" width="420">

## Quick start

**Option 1 — open the file**

```bash
git clone https://github.com/ariansaed/nexus-gaming-login-bootstrap5.git
cd REPO-NAME
# then open index.html in your browser
```

**Option 2 — serve it locally**

```bash
npx serve .
```

**Option 3 — GitHub Pages**

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Your demo will be available at `https://github.com/ariansaed/nexus-gaming-login-bootstrap5/`.

> The page loads Bootstrap and the Vazirmatn font from CDNs, so it needs an internet connection the first time.

## Customization

All colors live in CSS variables at the top of the `<style>` block in `index.html`:

```css
:root {
  --nx-bg: #070914;          /* page background */
  --nx-text: #eef2ff;        /* main text */
  --nx-label: #e2e8f0;       /* field labels */
  --nx-muted: #94a3b8;       /* secondary text */
  --nx-placeholder: #475569; /* input placeholder */
  --nx-blue: #93c5fd;        /* links */
  --nx-violet: #c4b5fd;      /* accents */
  --nx-rose: #fda4af;        /* error text */
}
```

- **Button gradient:** edit the `linear-gradient(...)` in `.neon-button`.
- **Background orbs:** change the colors in `.orb-blue`, `.orb-violet`, `.orb-cyan`, `.orb-pink`, or their `animation` durations (17 s – 23 s) to make them faster or slower.
- **Flip speed:** change the `transform 1.05s` value in `.auth-stage`.
- **Switch to LTR (English):** set `<html lang="en" dir="ltr">`, load `bootstrap.min.css` instead of `bootstrap.rtl.min.css` (and update the `integrity` hash), then translate the labels.
- **Remove a field:** delete its block in the HTML; the grid layout adapts automatically.

## Connect it to a backend

The forms are plain HTML forms. In the demo, the submit handlers only show a message. To send real requests:

1. Add `action` and `method="post"` to `#loginForm` and `#registerForm`.
2. Remove the demo `submit` handlers in the script at the bottom of `index.html` (keep the password-confirmation check if you like it).
3. Validate again on the server — client-side checks are only a convenience.

Field names you can rely on: `email`, `password`, `remember`, `name`, `phone`, `password_confirmation`.

Example for a Laravel Blade view:

```blade
<form id="loginForm" method="POST" action="{{ route('login') }}">
  @csrf
  <input name="email" type="email" ...>
  <input name="password" type="password" ...>
</form>
```

## Project structure

```text
.
├── index.html              # the whole template (HTML + CSS + JS)
├── assets/
│   ├── favicon.svg
│   ├── social-preview.png  # 1280×640 image for Open Graph / GitHub social preview
│   ├── login.webp
│   ├── register.webp
│   └── mobile.webp
├── scripts/
│   └── configure.mjs       # fills in your username / name / repo in the files
├── sitemap.xml
├── LICENSE
├── README.md
└── README.fa.md
```

## Accessibility

What is already in place:

- Visible labels connected to inputs, `autocomplete` attributes, visible keyboard focus.
- The hidden form is removed from the tab order and from screen readers (`inert` + `aria-hidden`).
- `prefers-reduced-motion` support.

Known gaps (contributions welcome, see the roadmap):

- Placeholder text and input borders have low contrast on the dark glass background.
- The show-password button and the checkbox are smaller than the recommended 48 × 48 px touch target.

## Browser support

Developed and checked in Chromium. It uses `backdrop-filter`, the `inert` attribute and `ResizeObserver`, which current versions of Chrome, Edge, Firefox and Safari support. Please open an issue if you find a problem in another browser.

## Roadmap

- [ ] Raise placeholder and border contrast to meet WCAG AA
- [ ] Larger touch targets for the checkbox and show-password button
- [ ] Optional light theme
- [ ] Laravel Blade / Livewire version
- [ ] Optional Material 3 style variant

## FAQ

**How do I make a login page with Bootstrap 5?**
Use Bootstrap's grid and form utilities for layout, then style the card and inputs with your own CSS. This repository is a complete example you can copy.

**Does it work with right-to-left languages?**
Yes. The page uses `dir="rtl"` and Bootstrap's RTL stylesheet, and the demo text is Persian.

**Can I use it in a commercial project?**
Yes. It is MIT licensed. Keep the license notice in your copy.

**Does it include authentication logic?**
No. It is a front-end template; connect the forms to your own backend.

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first so we can discuss the idea. Keep the template dependency-light and test the result at phone and laptop sizes.

## License

[MIT](LICENSE) © 2026 YOUR-NAME

## Acknowledgements

- [Bootstrap](https://getbootstrap.com/) — MIT
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) font by Saber Rastikerdar — SIL Open Font License
