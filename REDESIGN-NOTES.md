# OpsPilot Automations — v2 redesign notes

## What changed
- Replaced the previous seven-item service list with the four confirmed services: Lead Management, Client Onboarding, Customer Support Automations, and Business Reporting.
- Reworked the service cards into a two-column, four-service layout.
- Added a new Automation Studio section with selectable workflow previews for all four services. Each preview shows a trigger, four workflow steps, outputs, an activity inspector, and an explicit demo-only disclaimer.
- Added an interactive Lead Management simulation entry point.
- Updated the visual system to charcoal/graphite with restrained royal blue, teal, and amber accents.
- Added Automation Studio navigation and changed the hero secondary CTA to lead to it.
- Preserved the existing pricing, process, about, FAQ, contact form, API route, and deployed links for LeadFlow, Client Onboarding, and Support.

## Important notes
- The workflow diagrams and inspector are illustrative UI previews. They do not connect to external apps or modify live records.
- Business Reporting has no confirmed deployed product URL in the supplied project, so its card directs visitors to the contact section instead of using an invented URL.
- The existing contact API route was left unchanged.

## Validation
The source files were updated. A production build could not be run in this environment because dependency installation timed out. Run `npm install` and `npm run build` locally or in the deployment environment before publishing.
