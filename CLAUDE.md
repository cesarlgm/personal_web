# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Hugo-based personal academic website for César Garro-Marín ([cesargarromarin.com](https://www.cesargarromarin.com/)), built on [Hugo Blox Kit](https://hugoblox.com/) (Tailwind CSS v4, `blox` module, Academic CV template). Deployed on Netlify. Supports English (default) and Spanish.

## Commands

Needs Hugo Extended **0.162.0** (pinned in `netlify.toml` and `hugoblox.yaml`), Go, Node 22+ and pnpm.
Newer Hugo releases block the Tailwind CLI under their default security policy; `security.exec.allow`
in `config/_default/hugo.yaml` lists `tailwindcss` so they build too.

```bash
pnpm install                 # Tailwind CLI and Pagefind (first time, or after package.json changes)
hugo server                  # local preview
hugo --gc --minify           # production build (matches Netlify)
pnpm run pagefind            # build the search index after a production build
```

On César's PC, Hugo 0.162.0 is at `C:\Users\thecs\tools\hugo-0.162.0\hugo.exe` (the `hugo` on PATH is newer).

## Architecture

### Content and bilingual structure

All content lives in `content/`. Spanish versions use the `.es.md` suffix alongside the English original (e.g., `_index.md` / `_index.es.md`). English is always the authoritative master; Spanish files mirror the same front matter fields and structure.

Key files:
- `content/_index.md`: homepage. Hugo Blox blocks in the `sections:` front matter list: `resume-biography-3` (two-column hero: photo, name, role, affiliation and links on the left; welcome text in `content.text` and interests on the right; no education, so none is listed in the author data) and a two-column `markdown` block for News (`design.columns: '2'`, see below).
- `content/research/_index.md`: research page (raw HTML, see below)
- `content/teaching/_index.md`: teaching page (raw HTML, same classes)
- `content/contact.md`: `contact-info` block
- `data/authors/cesar.yaml`: profile (name, role, affiliation, links, interests; an `education:` list would show on the homepage). Spanish overrides in `data/es/authors/cesar.yaml` (only the translated fields). Photo: `assets/media/authors/cesar.jpg`.
- `content/blogs/`: published non-technical summaries, linked from the research page (`authors: [cesar]`). `academia/us_academia` is a scroll story: `.ds` blocks (sticky chart + `.ds-step` text; styles at the end of `custom.css`), chart labels in the `#ds-labels` JSON of each language file, drawing code and numbers in `assets/js/academia-story.js`, loaded with the `story-script` shortcode.
- `content/urv/`: unlisted how-to guides for URV economics faculty (`/urv/`, `/es/urv/`). Not in the menu; `build.list: never` and `sitemap.disable` (cascaded) keep them out of lists and the sitemap, `data-pagefind-ignore` out of search. Raw HTML with `.rp-*` plus `.hw-*` classes in `custom.css` (wide column, smaller type than research/teaching). Landing `_index.md` is a launcher of teaching-style cards (`rp tp` wrapper, `rp-paper-compact` with figures from `figure_src/make_urv_figures.mjs` in `content/urv/images/`; the same script draws the `banner_<id>.svg` header of each section page) to `new-hires/`, `certification/`, `procedures/`, `funding/`, `seminars/`, `contacts/`; short guides live inside their section page (the expenses guide is on `funding/`). Every page has a Spanish twin (`_index.es.md`, "speaker" left untranslated); the old Spanish expenses guide is now part of `funding/_index.es.md`, and `netlify.toml` redirects `/es/urv/expenses/` there (front matter `aliases` do not work for these pages: `build.list: never` keeps them out of the generated `_redirects`). Password-protected on the live site: after Pagefind, `pnpm run protect` (`scripts/protect-urv.mjs`, in every Netlify build command) encrypts each HTML page under `public/urv/` and `public/es/urv/` with StatiCrypt and deletes their RSS feeds. The password is the Netlify environment variable `STATICRYPT_PASSWORD` (never commit it); if it is missing or encryption fails, the script deletes the URV pages and fails the build. Images (SVGs) are not encrypted, so keep sensitive content out of image files. `hugo server` shows the pages unencrypted. The source is not in the public repo either: `content/urv/` is gitignored and the repo holds `urv.enc`, an AES-encrypted bundle of it made by `node scripts/urv-bundle.mjs pack` (password from `STATICRYPT_PASSWORD` or the gitignored `.urv-key`). The pre-commit hook (`scripts/pre-commit`, installed as `.git/hooks/pre-commit`; reinstall with `cp scripts/pre-commit .git/hooks/` on a new clone) packs and stages it on every commit, and the Netlify build runs `unpack` before Hugo. On a new machine, put the password in `.urv-key` and run `node scripts/urv-bundle.mjs unpack` to get the source back. New guide: add `content/urv/<slug>/_index.md` (+ `_index.es.md`; a section, so it gets the wide layout of teaching rather than the docs layout with a sidebar) and a `hw-card` on both landing pages.

### Research and teaching pages

Both are raw HTML embedded in Markdown, using the `.rp-*` card classes in `assets/css/custom.css`
(wrapper `universal-wrapper not-prose rp`). Each paper or course is an `<article class="rp-paper">` with:
- A 4:3 SVG figure (`rp-fig`): `content/research/images/fig_<id>.svg` or `content/teaching/images/fig_<id>.svg`,
  all in one style (400x300, `#dd2c00` ground, `#e5491d` disc, white and `#f6b49d` shapes), drawn by
  `figure_src/make_figures.mjs`. Three research figures (amenities, rooted, gender-conflict) are PNGs restyled
  from the original illustrations by `figure_src/restyle_originals.py` (flat two-tone, same canvas and disc).
- Badges (`rp-badge`, `rp-badge-strong`), an anchor `id` on the `rp-title` (deep links from the homepage News;
  Spanish anchors end in `_es`), a `rp-summary`, and `rp-btn` links. On the research page `rp-summary` is a
  `<ul>` with two bullets: what the paper does, then what it finds.
- On the research page, a `showHideText(id)` button toggles the abstract; the script is at the top of that page

Compact cards (`rp-paper-compact`) sit in a two-column `rp-wip-grid`. The old Bootstrap-era classes
(`media`, `stream-item`, ...) are still styled in `custom.css` but no longer used by these pages. Do not add a global `.hidden` rule: it
overrides Tailwind's `lg:flex` and hides the navbar menu.

### Configuration layout

`config/_default/`:
- `hugo.yaml`: Hugo settings (URL, outputs, taxonomies, imaging)
- `params.yaml`: Hugo Blox settings (`hugoblox:` identity, theme, header, footer, search)
- `languages.yaml`: en and es
- `menus.yaml` / `menus.es.yaml`: navigation per language
- `module.yaml`: Hugo Blox modules

Colors: `data/themes/cgm.yaml` (navy `#0B0C6B` header, red-orange `#dd2c00` primary; light and dark).
Fonts: `data/fonts/rose.yaml` (Lora headings and menu, Roboto body; same as the Wowchemy "rose" pack).

### Local markdown block

`layouts/_partials/hbx/blocks/markdown/block.html` overrides the theme's markdown block to add
`design.columns: '2'` (title in a left column, text on the right; the Wowchemy layout). One column is
unchanged from the theme.

### Local overrides of theme bugs

- `layouts/_partials/functions/typography.html`: line 145 joins font weights with `;` instead of `,`.
  With `,` Google Fonts rejects the request (HTTP 400) and no web fonts load.
- `layouts/_partials/functions/build_links.html`: see below.
- `layouts/_partials/site_footer.html`: the theme footer without the "Made with Hugo Blox. Clone this
  template →" credit line (the theme only hides it with a paid license). Re-check after `hugo mod get -u`.

`layouts/_partials/functions/build_links.html` is a copy of the theme file without the line
`{{ $seen.Set "set" (dict) }}`, which fails on Hugo 0.161+ ("assignment to entry in nil map").
Delete the override once the upstream `blox` module fixes it (check after `hugo mod get -u`).

### Blog drafts

`content/research/blog/` (if present) holds non-technical explainer drafts marked `draft: true`; they are never published or linked.

### Claude skills and agents

This repo is managed from the parent folder `profile_documents/` (see `../CLAUDE.md`). Its skills and
agents live in `../.claude/`: `/review-website` (proofreading + EN/ES sync), `/draft-blog`, `/edit-blog`,
`/edit-file` (bracket and TODO notes), and `/sync-repo` for pushing. Facts about César come from
`../document_generation/experience_master/`; run Claude from `profile_documents/` so those skills load.

Quality reports from these skills are stored in `quality_reports/`.
