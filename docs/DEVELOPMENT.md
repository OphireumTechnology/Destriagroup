# Destria Group Inc. — Development Handbook

> Project: `OphireumTechnology/Destriagroup` · Source branch: `main` · Reviewed: 2026-12-18

This is a **source-informed implementation record**, not a compliance certification or a production-readiness attestation. It documents inspected files and available scripts. The examples and visual material in this repository must not be mistaken for proof of actual corporate registrations, investment results or live enterprise integrations.

## Scope

The repository is a Vite-powered React and TypeScript corporate website with a public information experience and an interactive Enterprise Command Center.

### Source architecture

| Layer | Inspected location | Responsibility |
| --- | --- | --- |
| App composition | `src/App.tsx` | Chooses public pages or the enterprise command-center view |
| Shared identity | `src/components/common/Header.tsx`, `Footer.tsx` | Navigation, visual branding and portal entry |
| Corporate hero | `src/components/public/CorporateHero.tsx` | Corporate story, architectural image, ambient HTML Canvas network |
| Public pages | `src/components/public/` | About, businesses, governance, partnerships, news/disclosures, contact, legal |
| Enterprise workspace | `src/components/portal/` | Executive overview, entity management, governance, finance, legal, vault, maker-checker, claims, audit and admin views |
| Client state | `src/context/EnterpriseContext.tsx` | Page navigation, user selection, modeled enterprise actions |
| Seed data | `src/data/corporateStore.ts` | Initial enterprise records used by the interface |
| Types | `src/types/` | TypeScript business-domain interfaces |
| Asset URLs | `src/utils/assetPath.ts` | Vite-base-aware static asset resolution |
| Static branding | `public/images/branding/destria-official-logo.png` | Site emblem used by public header, footer, homepage and portal |
| Deployment | `.github/workflows/deploy-pages.yml` | npm installation, Vite build and GitHub Pages deployment |

### Existing enterprise tabs

The inspected portal contains **Overview, Entities, Governance, Financials, Legal, Vault, Maker-Checker, Claims, Audit and Administration** modules. Their presence in source establishes implemented user interfaces, not independently validated persistence, identity enforcement or legal efficacy.

## Local environment

```bash
git clone https://github.com/OphireumTechnology/Destriagroup.git
cd Destriagroup
npm install
npm run dev
```

The development command starts Vite with host `0.0.0.0` and port `3000` as defined in `package.json`.

```bash
npm run lint
npm run build
npm run preview
```

- `npm run lint` runs `tsc --noEmit`; it is not a standalone ESLint script.
- `npm run build` runs Vite and produces static distribution files.
- `npm run preview` previews a locally built distribution.
- At the time of inspection, the package does **not** define `npm test`. CI coverage should be described by verified workflow results, not assumed.

For a subpath deployment, set the `BASE_URL` build variable in accordance with `vite.config.ts`; the existing GitHub Pages workflow sets `BASE_URL: /`.

## Security and data-handling limitations

### Browser-only session model

The inspected `EnterpriseContext.tsx` loads `destria_user`, `destria_auth` and `destria_mfa` from browser `localStorage`. These values can be changed by the browser user and are **not** server-authoritative identity, MFA, access control or role enforcement. A production enterprise deployment handling sensitive records requires independent server-side enforcement and security review.

### Sample and unverified business data

`corporateStore.ts` is the seeded records module. Treat sample figures, persons, legal identifiers, filing assertions and governance workflow outcomes as presentation content unless independently verified against authoritative records. Do not place confidential real-world financial, legal or corporate documents in a demo client-side store.

### Recommended release gates

1. Establish backend authentication and session validation where genuinely required.
2. Enforce authorization and entity isolation on the server or approved service.
3. Persist audit events in a tamper-evident backend under review, not browser-only state.
4. Run explicit asset, accessibility, security and integration tests.
5. Confirm the source image, logo text and favicon are the exact approved artwork.
6. Audit public copy for unsupported corporate, regulatory or financial claims.
7. Test desktop and mobile layouts and capture dated screenshots.
8. Verify the live deployment URL separately from GitHub's workflow configuration.

These are follow-up engineering checks, not features represented as already deployed.

## Visual architecture and accessibility

- The corporate hero uses a decorative Canvas network animation with a `prefers-reduced-motion` check in the inspected source.
- New README-only assets under `docs/media/` are original SVG visuals with motion-reduction fallbacks.
- Repo screenshots in `public/verification_screens/` document earlier captured layouts, **not** an assertion that today's deployment is pixel-identical.
- Source artwork should be reused, not regenerated when implementing the official corporate logo.
- Avoid large animated files in the critical path; provide static content before motion effects.

## Deployment

Existing workflow: [Deploy Destria Group to GitHub Pages](../.github/workflows/deploy-pages.yml).

The workflow is configured for pushes to `main`, sets up Node.js 24, runs `npm install --no-audit --no-fund`, builds the app, uploads `dist` and invokes the Pages deployment action.

Deployment must be confirmed by examining the actual workflow run and the public website. Static UI builds succeeding does not establish production backend security.

## Branding integration

See [BRANDING.md](BRANDING.md). The official source file is the uploaded circular **DG** artwork reading **DESTRIA** and **GROUP INC.**; it must not be replaced with a generic DT mark or a recreated logo. Preserve its byte-for-byte original as a versioned asset when an approved binary upload mechanism is available.

## Development changes — 2026-12-18

| Change | Evidence |
| --- | --- |
| Created executive portfolio README | `README.md` |
| Added motion-capable premium banner | `docs/media/destria-executive-banner.svg` |
| Added illustrative enterprise network | `docs/media/enterprise-intelligence-network.svg` |
| Added development architecture and caveats | This document |
| Added branding migration guidance | `docs/BRANDING.md` |
| Added visual showcase inventory | `docs/PORTFOLIO.md` |

**Image status:** The supplied new logo remains a separate user-provided binary asset until uploaded into the repository through an appropriate binary-capable GitHub workflow. README and docs updates do not themselves prove the logo was replaced.

## Rollback

Use Git history and targeted revert commits for affected files. Do not force-reset `main`. For branding, retain the previous `destria-official-logo.png` in history and verify resolution after deploying a reversal.

## Verification record

Only record tests actually executed. Use this matrix for subsequent release notes:

| Check | State at documentation time |
| --- | --- |
| Source layout inspected | Completed |
| Dependency install | Not executed in this environment |
| TypeScript lint | Not executed in this environment |
| Vite build | Not executed in this environment |
| Browser screenshot validation | Not executed in this environment |
| Production deployment | Must be verified from Actions and live site |
| Exact uploaded logo binary on GitHub | Pending |

Avoid changing these labels to PASS without direct evidence.
