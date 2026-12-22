# Kiambu National Polytechnic — Website Redesign Concept

A premium, responsive website redesign concept for Kiambu National Polytechnic (KINAP), built with Next.js 16.5.3, React 19.3.1, TypeScript and Tailwind CSS.

> **Independent concept:** This repository is a frontend demonstration and redesign proposal. It is not the official KINAP website and is not connected to KINAP's production systems. No application data or uploaded documents are submitted, saved or transmitted by the redesigned application form.

## What's included

- **Homepage:** KINAP-branded landing page, animated typewriter hero headline, responsive navigation, institutional overview, schools and training areas, admissions pathways, campus experience, news and FAQs.
- **About KINAP:** Institutional history, Chief Principal message, TVETA accreditation, mission, vision and core values.
- **Resources hub:** Central access to admissions, portals, student support, downloads, careers, service charter, quality policy and contact information.
- **Full programme directory:** Searchable programme listing with course-level filters, shared with the application preview.
- **Departments:** A responsive visual directory of broad academic and technical training areas. These groupings are clearly identified as a discovery overview, not a verified organisational directory.
- **Schools & courses:** Programme-area discovery page with clear guidance to confirm exact course availability and entry requirements using the official catalogue.
- **Admissions:** A clear admissions journey and links to official institutional channels.
- **Application experience:** A four-step frontend form concept for personal details, academic profile, document selection and final review. It validates the demo inputs in the browser; the final action takes applicants to the official KINAP application portal.
- **Branded splash screen:** Short logo-led introduction with reduced-motion support.
- **Loading and not-found states:** Custom loading skeleton and branded 404 page.
- **Responsive design:** Layouts and controls designed for mobile, tablet and desktop.

## Design direction

- KINAP's red, black and white identity with restrained neutral surfaces.
- Clear, admissions-first user journeys.
- Authentic technical and vocational education imagery direction.
- Strong typography, purposeful spacing and accessible interactive controls.

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 3
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

A GitHub Actions workflow runs the production build on pushes to the repository.

## Backend is intentionally deferred

The current scope is the public-facing frontend. The following are not implemented yet:

- Application API, database persistence and document storage.
- Applicant accounts, authentication and application tracking.
- Admin dashboard, application review and status updates.
- CMS for news, notices, courses and intake information.
- Payment initiation, reconciliation or verification.
- Email/SMS notifications and admission-letter generation.

These should be designed with KINAP's ICT and admissions teams before implementation. The live official application portal remains the destination for real applications in this concept.

## Before production

1. Obtain institutional approval for the design, logo and photography.
2. Replace concept photography with approved, locally stored KINAP images.
3. Confirm programme names, levels, fees, intakes and entry requirements.
4. Verify all portal, contact, social and payment links with KINAP.
5. Connect approved backend services and define privacy, security, retention and access policies.
6. Replace concept news and FAQs with institution-managed content.
7. Complete accessibility, mobile, performance and security testing.

## Repository

https://github.com/fiyon01/kinap-website-redesigns
