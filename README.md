<div align="center">

<a href="https://sanskarphougat.vercel.app">
  <img src="docs/readme/banner.svg" alt="Sanskar Phougat — I build software that has to keep secrets, and then try to break it." width="100%">
</a>

<br/>

**[🔗 Live site](https://sanskarphougat.vercel.app)** &nbsp;·&nbsp;
**[📄 Cybersecurity resume (PDF)](https://sanskarphougat.vercel.app/Sanskar_Phougat_Cybersecurity_Resume.pdf)** &nbsp;·&nbsp;
[The longer story](https://sanskarphougat.vercel.app/story) &nbsp;·&nbsp;
[Learning log](https://sanskarphougat.vercel.app/timeline)

<br/>

[![Live](https://img.shields.io/badge/live-sanskarphougat.vercel.app-72B6A8?style=flat-square&logo=vercel&logoColor=white&labelColor=0B1117)](https://sanskarphougat.vercel.app)
![React 19](https://img.shields.io/badge/React-19-72B6A8?style=flat-square&logo=react&logoColor=white&labelColor=0B1117)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-72B6A8?style=flat-square&logo=typescript&logoColor=white&labelColor=0B1117)
![Vite 7](https://img.shields.io/badge/Vite-7-72B6A8?style=flat-square&logo=vite&logoColor=white&labelColor=0B1117)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-72B6A8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=0B1117)
![TanStack](https://img.shields.io/badge/TanStack-Router_·_Query-72B6A8?style=flat-square&labelColor=0B1117)

</div>

---

The portfolio of **Sanskar Phougat**, a final-year Electronics and Communication Engineering student at JIIT Noida working on application security, applied cryptography and secure backends.

It's built to read like a **security research notebook**, not a template. Each project is written up as a case study: the problem it answers, the real numbers, and a small diagram of **where the plaintext lives**.

<p align="center">
  <a href="https://sanskarphougat.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset="docs/readme/hero-light.png">
      <img src="docs/readme/hero-dark.png" alt="Home page hero: name, tagline, and a reference card with focus, current role, TryHackMe rank, certifications and the latest learning-log entry." width="100%">
    </picture>
  </a>
  <br/>
  <sub>The home page. This picture follows your GitHub theme; the site itself has a dark/light toggle.</sub>
</p>

## Contents

- [A quick tour](#a-quick-tour)
- [Featured work](#featured-work)
- [Design system](#design-system)
- [How it works](#how-it-works)
- [Accessibility and quality](#accessibility-and-quality)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Contact](#contact)

## A quick tour

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/readme/case-study-dark.png" alt="MedVault case study: problem statement, three figures, and a data-flow diagram with an amber trust boundary.">
      <p><b>Case studies, not cards.</b> Every project gets a sticky metadata rail, verified figures, a data-flow diagram with the trust boundary in amber, and expandable implementation and security notes.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/readme/experience-light.png" alt="Experience timeline and a credentials ledger with certifications, public record and in-progress training.">
      <p><b>Experience and credentials.</b> A timeline of roles and education, plus a ledger of certificates and public records that link to where they can be checked.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/readme/story-dark.png" alt="The Story page header with a contents rail.">
      <p><b><a href="https://sanskarphougat.vercel.app/story">The longer story</a>.</b> A long read in fourteen short chapters, with a contents rail that tracks where you are.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/readme/learning-log-light.png" alt="Learning log page with totals, month-grouped entries, filters and an activity grid.">
      <p><b><a href="https://sanskarphougat.vercel.app/timeline">Learning log</a>.</b> Every study session, loaded live from the <a href="https://github.com/Sanskar-bot/Daily-Learnings">Daily-Learnings</a> repo. Search it, filter by difficulty or tag, or jump in from the activity grid.</p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/readme/mobile-dark.png" alt="Home page on a phone, dark theme." width="260">
  &nbsp;&nbsp;&nbsp;
  <img src="docs/readme/mobile-light.png" alt="Home page on a phone, light theme." width="260">
  <br/>
  <sub>On a phone: the same page in both themes.</sub>
</p>

## Featured work

| | Project | What it is | Links |
|---|---|---|---|
| **P-01** | **MedVault** | Zero-trust medical records. Encrypted in the browser (AES-256-GCM, key wrapped with RSA-4096), so the server only holds ciphertext. 25 security issues found and fixed in my own review, kept fixed by 200+ tests. | [Source](https://github.com/Sanskar-bot/medical-data-decentralisation) |
| **P-02** | **E2E Encryption Attack Lab** | A live man-in-the-middle demo: swap public keys mid-handshake and read an "end-to-end encrypted" chat, until fingerprint verification stops it. | [Source](https://github.com/Sanskar-bot/E2E-Encryption-Attack-Lab) |
| **P-03** | **PhishingCheck4U** | Explainable phishing analysis: 15 named rules (SPF, DKIM, DMARC…) plus WHOIS, AbuseIPDB and VirusTotal lookups. About 90% accuracy on 500 samples. | [Source](https://github.com/Sanskar-bot/PhishingCheck4U) |
| **P-04** | **PassGuard** | Offline password-strength checks. Breach lookups use k-anonymity, so only a 5-character SHA-1 prefix ever leaves the browser. | [**Live**](https://passguard-two.vercel.app) · [Source](https://github.com/Sanskar-bot/PassGuard) |
| **P-05** | **Gatepass** | Ticket booking built test-first. A 20-thread test caught an overbooking race (7 tickets sold for 5 seats); one conditional SQL `UPDATE` fixed it. | [**Live**](https://gatepass-three-pi.vercel.app) · [Source](https://github.com/Sanskar-bot/gatepass) |
| | **Clarifact** | AI fact-checking browser extension backed by Amazon Bedrock. | [**Live**](https://clarifact-web.onrender.com/) · [Source](https://github.com/Sanskar-bot/clarifact) |

## Design system

<img src="docs/readme/palette.svg" alt="Colour palette. Dark: background #0B1117, surface #131D26, text #E8EEF3, teal #72B6A8, amber #C3A16D. Light: background #F4F6F8, surface #FFFFFF, text #18232D, teal #28796F, amber #87683B." width="100%">

| | Decision | Why |
|---|---|---|
| **Colour** | Graphite plus one teal accent. Amber appears only at trust boundaries. | Calm and technical. No neon, gradients or glassmorphism competing with the content. |
| **Type** | IBM Plex Sans for reading, IBM Plex Mono only for labels, dates and figures. | Mono marks data; it isn't decoration. |
| **Layout** | Hairline rules, a 12-column grid, generous whitespace. | Reads like a report, not a stack of cards. |
| **Motion** | One vocabulary: 160 ms for controls, 260 ms for panels, 560 ms for a one-time reveal, all on a shared ease-out curve. | Every motion means something, and all of it switches off under `prefers-reduced-motion`. |
| **Themes** | Dark by default, light on request. The choice persists, never flashes on load, and cross-fades when switched. | Both themes are designed, not inverted. |

## How it works

```mermaid
flowchart LR
    V["Vercel<br/>static SPA build"] -->|HTML, CSS, JS, PDF| B["Visitor's browser<br/>React 19 + TanStack Router"]
    B -->|"fetch timeline.json + stats.json"| G["GitHub raw<br/>Sanskar-bot/Daily-Learnings"]
    G -->|"cached by TanStack Query"| B
    B -->|"theme choice"| L[("localStorage")]
```

- **No backend.** The site is a static single-page app on Vercel, and `vercel.json` rewrites every route to `index.html`.
- **Live learning log.** `/timeline` and the home-page preview read JSON straight from the Daily-Learnings repo, so a new note there shows up here without a redeploy.
- **One source of truth.** Personal details and links live in [`src/lib/site.ts`](src/lib/site.ts); every project write-up lives in [`src/data/projects.ts`](src/data/projects.ts).

**A theme with no flash.** A tiny blocking script in `index.html` applies the saved theme before anything paints:

```mermaid
sequenceDiagram
    participant H as index.html (blocking script)
    participant P as First paint
    participant R as React (useTheme)
    H->>H: read localStorage "portfolio-theme"
    H->>P: set data-theme on <html>, so the right colours from frame one
    R->>R: useSyncExternalStore keeps every toggle in sync
    R->>H: on switch: add .theme-switching for 320 ms (cross-fade), then save
```

## Accessibility and quality

- **Semantic structure:** a skip link, landmarks, one `h1` per page, labelled sections, and diagrams that are real ordered lists, so screen readers can follow them.
- **Keyboard:** visible teal focus rings everywhere. The mobile menu moves focus in, returns it on close, and closes on <kbd>Esc</kbd>. Expandable panels use `aria-expanded`, and collapsed content is `inert`.
- **Reduced motion:** honoured globally, including smooth scrolling.
- **Responsive:** checked at 390 px, 820 px and 1440 px with no horizontal overflow and a clean console.
- **SEO:** page titles, meta description, Open Graph and Twitter tags, a favicon, a `theme-color` per theme, and a proper 404 page.
- **Honest content:** every number on the site comes from a repo, a certificate or a public profile. Nothing is estimated.

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 19, TypeScript 5.8 |
| Routing | TanStack Router (file-based routes, client-rendered) |
| Data | TanStack Query |
| Styling | Tailwind CSS 4 with CSS custom-property design tokens |
| Motion | CSS transitions, IntersectionObserver reveals, Framer Motion for the nav indicator |
| Fonts | IBM Plex Sans and Mono, self-hosted via Fontsource |
| Build and hosting | Vite 7, Vercel |

## Project structure

```text
src/
├── routes/
│   ├── __root.tsx        # shell, 404 and error pages
│   ├── index.tsx         # home: Hero → Work → Experience → Toolkit → About → Contact
│   ├── story.tsx         # the long-form story
│   └── timeline.tsx      # live learning log
├── components/
│   ├── sections/         # one file per home-page section
│   ├── FlowDiagram.tsx   # data-flow diagrams with trust boundaries
│   ├── Navbar.tsx        # hide-on-scroll nav, mobile menu, active-section marker
│   ├── ThemeToggle.tsx
│   └── …                 # Reveal, SectionHead, CopyEmail, timeline preview
├── data/projects.ts      # case-study content
├── lib/site.ts           # name, email, links, resume path
├── hooks/                # useTheme, usePageTitle
└── styles.css            # design tokens, both themes, component classes
public/
└── Sanskar_Phougat_Cybersecurity_Resume.pdf
```

## Run it locally

```bash
git clone https://github.com/Sanskar-bot/Sanskar_Phougat_Portfolio.git
cd Sanskar_Phougat_Portfolio
npm install
npm run dev        # http://localhost:8080
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

Every push to `main` deploys to Vercel automatically.

## Contact

<p>
  <a href="mailto:sanskarphougat34@gmail.com">sanskarphougat34@gmail.com</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/sanskar-phougat">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/Sanskar-bot">GitHub</a> &nbsp;·&nbsp;
  <a href="https://tryhackme.com/p/Sanskar2003">TryHackMe</a>
</p>

Open to internships and entry-level roles in **application security, security engineering and backend**.

<div align="center">
<br/>
<sub>Designed and built by Sanskar Phougat · <a href="https://sanskarphougat.vercel.app">sanskarphougat.vercel.app</a></sub>
</div>
