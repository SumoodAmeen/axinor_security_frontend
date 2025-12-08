# AXINORSEC

## Developer Commit Share *(updated Dec 4, 2025)*

```mermaid
pie showData
  title Commit ratio by author – all branches
  "SumoodAmeen" : 48
  "g0dmax55" : 43
  "axinordev" : 19
  "Sivanim20" : 7
```

| Author        | Commits | Share |
| ------------- | -------:| -----:|
| SumoodAmeen   | 48      | 41%   |
| g0dmax55      | 43      | 37%   |
| axinordev     | 19      | 16%   |
| Sivanim20     | 7       | 6%    |

_Total commits counted: 117_

## Recent Enhancements *(Dec 4, 2025)*
- Introduced an Axinor-branded favicon referenced via `index.html` for consistent identity across builds.
- Hardened contact/enrollment phone inputs with digit-only constraints and matching dark-themed select styling.
- Surfaced both support numbers in the footer and floating contact widget to keep outreach channels front and center.
- Prefilled AJCD/AOCD course enrollment forms so WhatsApp payloads and submissions always reflect the selected program.
- Removed the extra mobile hero overlay bar to keep the header clean on small screens.

## Code Quality Highlights
- **Input validation:** Phone fields sanitize and limit values before submission, protecting downstream integrations.
- **Accessible UI polish:** Custom dropdown chevron, keyboard-friendly anchors, and descriptive labels/ARIA hooks.
- **Consistent branding:** Shared assets (favicon, phone numbers, contact entry points) stay synchronized across components.
- **User guidance:** Prefilled course names minimize friction for leads and improve automation accuracy.
