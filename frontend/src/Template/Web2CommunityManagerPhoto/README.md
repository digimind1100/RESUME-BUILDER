# Web2 Community Manager (With Photo)

Independent catalog entry 22 and save ID Web2CommunityManagerPhoto at /web2-community-manager-with-photo.

Shares the Web2 editor, content defaults, section layout and PDF/Word export code. The photo variant hides Key Achievements, Tools & Platforms, Certifications and Additional Experience in its editor and all exports. Adds a right-side header photo with JPEG/PNG/WebP upload, centered square crop, replacement and removal. Uploads are normalized to PNG for consistent SVG/PDF/Word support. Empty photo fields export without an image.

The desktop preview uses the toolbar width, while the shared left template picker remains unchanged.

Checks: node --test frontend/scripts/web2-photo.test.mjs; node --test frontend/scripts/web2-community-manager.test.mjs. Preview: node frontend/scripts/verify-web2-photo-preview.mjs.
