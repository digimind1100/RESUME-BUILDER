# Web2 Community Manager

Catalog number 20, storage/export ID Web2CommunityManager, route /web2-community-manager.

The default candidate is MUHAMMAD SAEED. Summary and six primary roles match the supplied October 2026 revision verbatim, including dates, locations, punctuation and 38 bullets. frontend/scripts/fixtures/web2-revised-content.json records that supplied content for regression checks. Education, Certifications, Skills, Tools, Additional Experience, achievements and contact details retain their previous content.

Primary experience uses the full content width, newest to oldest. Each job heading, metadata and first two bullets stay together. Later bullets move intact to the next page with an editable employer label suffixed (continued). A bullet or opening group larger than a page produces a clear validation error instead of silently splitting or truncating content. The editor validates changes before applying them so oversized text does not replace the existing resume.

SVG editor and PDF share layoutResume. Native DOCX paragraphs follow the same page allocation, with keep-lines and keep-next constraints, explicit page breaks and continuation labels. All source fields remain editable, including repeated employer labels. Saved data overrides defaults in the shared hook. This template opts into normalization after both local-storage and server loads, and before saving. A one-time repair identifies the Saeed candidate using the exact normalized name, email, phone and all six employers; it replaces the complete source roles and dates even when the earlier version-1 update skipped partially edited objects. Other identities are excluded, and edits made after the repair marker remain intact.

## Verification

From the repository root:

    node --test frontend/scripts/web2-community-manager.test.mjs
    node frontend/scripts/verify-web2-preview.mjs --stale-candidate
    npm.cmd install --prefix output/web2-community-manager/qa-runtime --cache output/web2-community-manager/qa-cache pdfjs-dist@6.3.289 --no-save --package-lock=false --ignore-scripts
    node frontend/scripts/verify-web2-content.mjs

The PDF text check uses PDF.js to extract the actual exported PDF and compares it against the supplied content. It verifies role order, exact bullet attribution and uniqueness, dates, locations, heading/first-two-bullet grouping, complete bullets per page, and continuation labels in a longer test resume. It also checks DOCX XML text and editor/PDF sample layout parity. The stale-candidate option exports a reproduction of the mixed saved state after the same normalization used by the editor, rather than testing defaults alone. PDF operator checks verify zero character/word spacing and 100% horizontal scale, and text checks reject obsolete bullets and figures.

The current sample has three A4 pages with uniform 28pt margins and shared compact section spacing. Skills, Tools & Platforms, Certifications, Additional Experience and Education follow the single-column Experience layout. PDF pages were rendered with output/web2-community-manager/render-pdf.ps1 and visually inspected. Verification reports, extracted text, PDF, DOCX and page previews are in that output directory. Fourteen unit tests, targeted lint and the production build pass. The build reports existing warnings in unrelated templates, CSS and bundle size.

DOCX text and pagination constraints are verified structurally. Word/LibreOffice is unavailable on this machine, so DOCX rendering and visual verification could not be completed. No connected browser was available to inspect the actual user record; the mixed saved state is a documented reproduction.
