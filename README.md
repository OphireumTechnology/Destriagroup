<div align="center">

<img src="docs/media/destria-executive-banner.svg" width="100%" alt="DESTRIA GROUP INC. — executive technology portfolio banner" />

<br/>

<img src="public/images/branding/destria-official-logo.png" width="132" alt="Destria Group Inc. corporate emblem" />

# DESTRIA GROUP INC.

### Corporate Portal &amp; Enterprise Command Center

**Strength in Foundation. Excellence in Growth.**

[![Website](https://img.shields.io/badge/Website-destriagroup.com-101D35?style=for-the-badge)](https://destriagroup.com/)
[![React](https://img.shields.io/badge/React-19-202D49?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-202D49?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-C5A46D?style=for-the-badge&logo=vite)](https://vite.dev/)

[**Corporate Website**](https://destriagroup.com/) · [**Architecture**](#-platform-architecture) · [**Portfolio**](#-visual-showcase) · [**Development Guide**](docs/DEVELOPMENT.md) · [**Brand Guidelines**](docs/BRANDING.md)

</div>

---

## An institutional digital experience

This repository contains the React/TypeScript implementation of the **Destria Group Inc.** public corporate portal and an **Enterprise Command Center** interface. The site presents holding-company strategy, enterprise governance, corporate information, portfolio management concepts, and interactive management workflows.

The experience combines a restrained midnight-navy and executive-gold visual language with responsive layouts, motion-enhanced storytelling, and clearly separated public and enterprise interfaces.

> **Implementation transparency:** Some enterprise workflows and sample corporate records are represented by client-side application state. UI labels such as “secure,” “MFA,” “audit,” or “vault” are product concepts and must not be interpreted as independently verified server-side security, production authorization, regulatory certification, or legal compliance. See [development notes](docs/DEVELOPMENT.md) for current implementation boundaries.

## ✨ Digital experience highlights

| Experience | Implemented interface |
| --- | --- |
| **Corporate presence** | Public navigation, holding-company overview, mission and governance content |
| **Portfolio exploration** | Businesses, operating-entity information and capital stewardship narratives |
| **Governance storytelling** | Board oversight, legal framework and institutional decision-support pages |
| **Enterprise workspace** | Executive overview, entity registry, financial, legal and governance tabs |
| **Controlled action concepts** | Maker/checker approvals, document vault, claims management and audit displays |
| **Responsive brand system** | Desktop and mobile corporate layouts with shared logo asset |
| **Motion &amp; visual design** | Canvas-based ambient network hero, soft hover transitions, layered architectural imagery |

## 🧭 Visual showcase

### Corporate homepage — desktop (historical capture)

<a href="public/verification_screens/home_fullpage_1440.png"><img src="public/verification_screens/home_fullpage_1440.png" width="100%" alt="Captured Destria Group corporate homepage on a desktop viewport" /></a>

### Responsive experience (historical captures)

<table>
<tr>
<td width="65%" valign="top"><a href="public/verification_screens/refined_hero_1440.png"><img src="public/verification_screens/refined_hero_1440.png" alt="Existing desktop hero design" width="100%" /></a></td>
<td width="35%" valign="top"><a href="public/verification_screens/refined_hero_375.png"><img src="public/verification_screens/refined_hero_375.png" alt="Existing mobile hero design" width="100%" /></a></td>
</tr>
<tr><td align="center"><sub>Desktop hero capture</sub></td><td align="center"><sub>Mobile hero capture</sub></td></tr>
</table>

### Animated enterprise network

<img src="docs/media/enterprise-intelligence-network.svg" width="100%" alt="Original animated diagram showing governance, portfolio, treasury and compliance as connected areas of a conceptual enterprise network"/>

*The network diagram is an illustrative architecture visualization, not evidence that all represented server-side integrations are operating in production. Animations are decorative and include a reduced-motion fallback.*

## 🏛️ Platform architecture

```mermaid
flowchart TB
    A["Public Corporate Website"] --> B["React 19 + TypeScript"]
    C["Enterprise Command Center UI"] --> B
    B --> D["Enterprise Context / UI State"]
    D --> E["Entity & Governance Views"]
    D --> F["Financial & Legal Views"]
    D --> G["Maker-Checker & Audit Views"]
    D --> H["Document & Claims Views"]
    I["Vite Build"] --> J["Static Distribution"]
    J --> K["GitHub Pages Workflow"]
```

The diagram summarizes *repository-level composition*. It does not imply that client-side state enforces production-grade authorization or that a backend service is present for each business workflow.

### Technology foundation

- **Frontend:** React 19, TypeScript, Vite 8 and Tailwind CSS 4.
- **UI and motion:** Lucide icons, Motion library and an existing ambient HTML Canvas animation in the corporate hero.
- **Application structure:** Shared public components, enterprise portal modules, typed business models, and a central enterprise context.
- **Build &amp; delivery:** npm scripts, Vite static output, and a GitHub Actions workflow designed for GitHub Pages.
- **Brand identity:** Circular DG corporate emblem and a navy/gold interface palette.

## 🗂️ Repository organization

```text
src/
  App.tsx                    # Public / enterprise view composition
  components/
    common/                  # Shared header and footer
    public/                  # Corporate pages, narrative and hero
    portal/                  # Enterprise Command Center tabs
  context/                   # Enterprise UI state
  data/                      # Seeded corporate records
  types/                     # TypeScript domain models
  utils/                     # Asset path helpers
public/
  images/branding/           # Corporate logo
  images/corporate/          # Website imagery and SVG illustrations
  verification_screens/      # Existing responsive snapshots
docs/
  media/                     # Original animated portfolio graphics
  DEVELOPMENT.md             # Architecture, setup, verification and limitations
  BRANDING.md                # Brand usage and image migration checklist
  PORTFOLIO.md               # Showcase narrative and verified visual inventory
.github/workflows/
  deploy-pages.yml           # GitHub Pages build/deploy workflow
```

## ⚡ Run locally

Requirements: a compatible Node.js version and npm.

```bash
git clone https://github.com/OphireumTechnology/Destriagroup.git
cd Destriagroup
npm install
npm run dev
```

Vite is configured for port **3000** by default. Optional integration credentials, if needed by the code, must be provided securely through environment configuration; never commit secrets.

### Verification commands

```bash
npm run lint
npm run build
```

`npm run lint` executes TypeScript no-emit checking. The repository does **not** currently define an `npm test` script; do not describe automated test coverage as passing without adding and running tests.

## 🎨 Corporate design language

| Token | Value | Purpose |
| --- | --- | --- |
| Navy | `#101D35` | Corporate surfaces and heading contrast |
| Dark navy | `#0A1324` | Deep backgrounds |
| Executive gold | `#C5A46D` | Highlights, decorative lines and accents |
| Gold light | `#E2CE9E` | Secondary highlights |
| Platinum | `#F5F7FA` | Light sections |
| Typography | Montserrat / JetBrains Mono | Brand text / technical labels |

The **approved artwork** is the circular `DG` seal supplied by the project owner, preserved as the [original WebP](public/images/branding/destria-group-original.webp) and [pixel-identical PNG](public/images/branding/destria-official-logo.png). See [BRANDING.md](docs/BRANDING.md) for the asset integrity, responsive usage, and cache-versioned deployment details. Portfolio illustrations are conceptual and must not substitute for the official corporate seal.

## 🔐 Governance and security boundaries

Public-facing copy may describe institutional governance concepts, but repository-level review is required before claiming any operational security controls are production-ready. The inspected `EnterpriseContext` reads session flags from `localStorage`; browser storage is not an access-control boundary. Do not place sensitive corporate data in client-side demo state or use the UI as a production identity system without independently enforced backend authentication, authorization, secure audit persistence and professional security review.

## 📚 Documentation

- [Development handbook](docs/DEVELOPMENT.md) — setup, architecture, source map, verification and known boundaries.
- [Corporate branding implementation](docs/BRANDING.md) — exact DG logo handling and responsive asset requirements.
- [Portfolio and visual index](docs/PORTFOLIO.md) — storytelling, screenshot inventory and motion design.
- [GitHub Actions](.github/workflows/deploy-pages.yml) — automated site-build and Pages deployment definition.

## 🚀 Release and deployment

The repository's `deploy-pages.yml` is configured to build and deploy on updates to `main`. That configuration is **not** a guarantee of a successful deployment. Check [Actions](https://github.com/OphireumTechnology/Destriagroup/actions) and the actual website before reporting production changes as live.

---

<div align="center">

**DESTRIA GROUP INC.**

*Corporate governance · Enterprise stewardship · Digital experience*

[Website](https://destriagroup.com/) · [GitHub Repository](https://github.com/OphireumTechnology/Destriagroup)

<sub>Showcase visuals combine repository screenshots with newly authored illustrative animated SVGs. No independent business, security, or deployment certification is asserted.</sub>

</div>
