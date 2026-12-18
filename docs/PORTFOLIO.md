# Destria Group Inc. — Executive Technology Portfolio

**Website:** https://destriagroup.com/  
**Source:** https://github.com/OphireumTechnology/Destriagroup  
**Design system:** Midnight navy, executive gold and platinum

This portfolio describes the code and visual assets inspected in the source repository. It is not a corporate performance statement or a certification of production security.

## Experience I — Corporate identity

The public interface presents an institutional, gold-accented visual identity with a responsive shared header, typography, a corporate seal, and a modernized footer. The project-owner-supplied circular **DG** seal is the **required exact artwork** for the final branding update; an illustration is not an acceptable substitute.

![Executive portfolio banner](media/destria-executive-banner.svg)

## Experience II — Contemporary motion

The existing `CorporateHero.tsx` contains an HTML Canvas network overlay composed of connecting lines, nodes and subtle traveling pulses. It checks reduced-motion preferences. The portfolio includes an additional SVG enterprise diagram designed for GitHub README display.

![Illustrative enterprise intelligence motion graphic](media/enterprise-intelligence-network.svg)

This new image is original decorative artwork, not a statement that a distributed data network is deployed.

## Experience III — Public corporate pages

Inspected modules in `src/components/public/`:

| Experience | Source |
| --- | --- |
| Homepage and company positioning | `HomePage.tsx`, `CorporateHero.tsx` |
| Corporate overview | `AboutPage.tsx` |
| Operating business landscape | `BusinessesPage.tsx` |
| Governance narrative | `GovernancePage.tsx`, `GovernanceArchitecture.tsx` |
| Strategic partnerships | `PartnershipsPage.tsx` |
| News and disclosures | `NewsPage.tsx` |
| Contact | `ContactPage.tsx` |
| Corporate legal pages | `LegalPage.tsx` |

These are presentation and navigation modules. Business descriptions require separate validation before being treated as verified corporate facts.

## Experience IV — Enterprise workspace

The Enterprise Command Center's current React module set includes executive overview, entity registry, governance, financial oversight, legal/compliance, vault, approval flow, controlled claims, audit and administration panels.

The state and role demonstrations reside in client-side context and seed data. They must not be marketed as server-side secure authentication or actual restricted enterprise access until separately implemented and audited.

## Screenshot archive

All screenshots below are pre-existing repository captures. They are retained as design references and should be recaptured after a live deployment change.

| Viewport | Existing capture |
| --- | --- |
| 375px homepage | [Mobile home](../public/verification_screens/home_375.png) |
| 768px homepage | [Tablet home](../public/verification_screens/home_768.png) |
| 1440px homepage | [Desktop home](../public/verification_screens/home_1440.png) |
| Full desktop home | [Full-page desktop](../public/verification_screens/home_fullpage_1440.png) |
| 375px refined hero | [Mobile hero](../public/verification_screens/refined_hero_375.png) |
| 1440px refined hero | [Desktop hero](../public/verification_screens/refined_hero_1440.png) |
| Full about page | [Corporate about](../public/verification_screens/about_fullpage_1260.png) |

## Approved modern visual enhancements

1. Animated SVG network signals — self-contained, readable static fallback, no scripts or outbound fetches.
2. Premium corporate banner — original visual typography and restrained animated gold rings.
3. Responsive screenshot gallery — real tracked asset paths rather than placeholder stock imagery.
4. Consistent visual hierarchy — concise README sections, clean navigation, verified links.
5. Accessible motion — prefer reduced-motion fallbacks; never use rapid flashing effects.
6. Website identity — retain the exact approved DG image, independent of the illustrations.

## Verification criteria for the finished portfolio

- Markdown and image links resolve in GitHub.
- README contains no invented dates, metrics, funding figures, certificates or performance claims.
- Animated SVGs retain full static readability when motion is disabled.
- Screenshots faithfully describe the repository state they document.
- The README is readable on mobile; wide visual assets scale to available width.
- The website logo is actually replaced via a binary commit, not merely linked in documentation.
- CI/build and production checks are cited from observed runs, never assumed.

## Next engineering decisions

A future production phase should prioritize real backend security and verified business data before advertising the Command Center as a protected production enterprise service. For artwork, the next required action is uploading the exact approved WebP/Png derivatives and verifying the favicon, public interface, and private workflow shell.
