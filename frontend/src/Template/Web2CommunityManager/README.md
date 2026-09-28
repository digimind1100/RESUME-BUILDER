# Web2 Community Manager — compact draft

Catalog number `20`, stable storage/export ID `Web2CommunityManager`, route `/web2-community-manager`. Uses the existing `TemplateLayout`, resume saving hook, and PDF/DOCX download controls.

## Revised design

Follows the supplied September 2026 Saeed resume visually: white header, blue role/employer accents, black section rules, experience and education on the left, summary and supporting sections on the right. Three pale rounded achievement cards span the header; a two-column tools grid with navy badges and the requested education layout span the final page. Summary and experience bullets retain the original prompt's content. The header uses the explicitly requested phone, email, LinkedIn display/link, and Sahiwal location, with editable inline text and vector contact icons.

The large top editing form has been removed. Click CV text to edit it directly, then click outside the field to apply it; Escape cancels. Social selectors and add/remove/reorder controls are collapsed below the document. Empty fields have editor-only placeholders so they can be restored. Export omits empty optional content.

Body text is 9 pt with 1.18 line spacing and small bullet/entry gaps. Each column fills naturally with no forced breaks after specific jobs or skills. The supplied sample now uses **two A4 pages**, reduced from three. The final page contains only the remaining content rather than stretching it to fill the page.

## Rendering and validation

`contentBlocks` records source data paths for inline editing; `layoutResume` measures and paginates both columns. SVG preview and text-based PDF share coordinates. DOCX uses native text and table columns. Saving retains the same data schema, so existing saved resumes continue to load.

From `frontend`:

- `node --test scripts/web2-community-manager.test.mjs`
- `node scripts/verify-web2-preview.mjs`
- `npm run build`

Nine automated tests cover two-page pagination, content preservation, source paths, wrapping/overflow stress, first-page fill, empty optional sections, persisted social selection, native Word text, hyperlinks, screenshot block structure, and preservation of custom edits during the one-time stock-data upgrade. Targeted ESLint and production build pass. Both PDF pages were rendered and visually inspected. Preview/export files are in `output/web2-community-manager`; the catalog thumbnail is `public/images/simple-20.svg`.

Limitations: no connected browser was available for live editing or browser-print checks. No Word/LibreOffice renderer was available for DOCX visual verification. PDF uses Helvetica's existing character coverage; scripts outside that encoding need an embedded font. No deployment, commit, or push was performed.

Desktop picker styling is scoped to this template: 340 px wide and exactly two cards per row. Mobile scrolling behavior is preserved. Old stock fields upgrade once to the revised defaults; customized fields and disabled profiles remain intact.
