# BPO Advisory Website

A responsive React + Vite website built from the four supplied BPO advisory documents.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Before publishing

1. Replace the generic `BPO ADVISORY` brand with the approved business name and logo.
2. Add the real business email, phone/WhatsApp number and any verified operator/company details.
3. Connect the consultation form in `src/main.jsx` to a backend, CRM, Google Forms, Formspree or another submission endpoint. The current form validates fields and displays a demo confirmation only; it does not transmit or store submissions.
4. Confirm the conflicting operating-history claims in the source documents. The landing page says AI-powered virtual call centers have been operated since 2024, while the due-diligence document says virtual centers have operated since 2008. This build avoids using either as a headline proof point.
5. Have qualified counsel review the TCPA, DNC, GDPR and other compliance language for the actual markets and operating structure.
6. Verify all commercial claims, campaign access statements and capital estimates before publication.

## Content fidelity notes

- The FAQ, roadmap, anti-scam comparison, investor qualification and capital ranges are based on the supplied documents.
- No guaranteed income, campaign, contract or investment return is promised.
- The site describes the advisory model and does not represent that a visitor is guaranteed access to a client or tender.
