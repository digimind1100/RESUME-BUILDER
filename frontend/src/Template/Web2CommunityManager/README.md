# Web2 Community Manager template

Registered as catalog number `20`, stable storage/export ID `Web2CommunityManager`, route `/web2-community-manager`. It appears in `/templates` and the shared template picker. The template uses `TemplateLayout`, `useResumeTemplate`, existing download access checks, and the existing PDF copy service.

## Editing and content

The editor supports header/contact fields, summary, achievement cards, career and additional jobs, individual bullets, skills, tools, certifications, education, and social profiles. Repeated entries and bullets can be added, removed, and reordered. Social checkboxes and URLs are stored with the resume; empty or disabled profiles are omitted from every format. HTTP(S) URLs are linked; unsafe schemes remain plain text.

The public sample has fictional identity/contact placeholders. Supplied career outcomes retain their employer attribution. Tools are editable examples, and n8n is explicitly labeled as an example rather than a verified personal claim. No source PDF or separate Saeed CV was available in this checkout; the attached written requirements supplied the content.

## Rendering

`contentBlocks` defines the common section order. `layoutResume` measures text and wraps/paginates at A4 dimensions with 43 pt (15.2 mm) side margins. SVG preview and jsPDF export share coordinates. PDF contains native text and links; Word uses native text in tables, with explicit page breaks. Social/category labels provide export-safe text fallbacks for the preview icons. The sample is three balanced pages. Longer edits can add pages without truncation.

PDF uses the existing jsPDF Helvetica font. Full Unicode scripts outside that font's encoding require a separately licensed embedded font. Word uses Arial and may substitute according to the reader's installed fonts.

## Verification

Run from `frontend`:

- `node --test scripts/web2-community-manager.test.mjs`
- `node scripts/verify-web2-preview.mjs`
- `npm run build`

The preview generator writes `output/web2-community-manager` at the repository root and refreshes `public/images/simple-20.svg`. The thumbnail generator also supports this SVG template.

Verified: five automated tests covering content attribution, three-page PDF pagination, wrapping/overflow stress, empty optional sections, serialized social selections, PDF/Word links, and native DOCX text/section order. Targeted ESLint passed. Production build passed with existing unrelated warnings. All three PDF pages were rendered using the native Windows PDF renderer and visually inspected.

Limitations: the Browser runtime reported no available browsers, so live UI, browser print, and authenticated cloud save/download flows could not be exercised. No Word/LibreOffice renderer was available, so DOCX package structure was checked but Word's final pagination was not visually verified. The previous four-page reference PDF was unavailable for direct comparison. No deployment, commit, or push was performed.
