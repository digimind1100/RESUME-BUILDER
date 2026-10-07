# Web3 Senior Community Manager

Catalog 21, route /web3-senior-community-manager, storage ID Web3SeniorCommunityManager.

Reuses the Web2 editor, stylesheet, SVG renderer, pagination and PDF/DOCX generators without changing spacing. Default data is separate, and the Web2 candidate migration is never applied to Web3 saves. All fields remain editable.

The supplied summary, six roles (38 bullets), and SophiaVerse role (2 bullets) are included. Skills, tools, education, certifications, achievements and contacts were copied unchanged from Web2.

Validation:
- node frontend/scripts/verify-web3-preview.mjs
- node frontend/scripts/verify-web3-content.mjs
- node --test frontend/scripts/web2-community-manager.test.mjs

Three-page PDF visually inspected; exact PDF/DOCX extracted content verified. Native Word rendering is unavailable in this environment.
