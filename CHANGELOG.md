# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [0.11.2] - 2026-12-30

### Fixed
- Sidebar TOC on desktop: only the TOC is sticky now, not the whole sidebar, so the avatar, bio and links scroll away and the list gets nearly the full viewport height (at 1300×820 it went from about 4 entries to the whole viewport)
- The TOC no longer runs under the Buy Me a Coffee button before it sticks: `fitToc()` in `main.js` sizes it (`--toc-max`) down to the button's top, or to the viewport bottom without the widget. Without JS, the 0.11.1 CSS clearance is the fallback

### Changed
- On posts with a sidebar TOC, the sidebar spans the whole content column, so its right border now runs down to the end of the post. Sites that override `main.js` or the sidebar styles should review their copies

## [0.11.1] - 2026-12-29

### Fixed
- Keep sidebar TOC clear of the Buy Me a Coffee button: with the widget on the left, the sticky TOC on desktop stops above the button (64px + `y_margin` + a gap) and scrolls inside. `default.html` adds `has-bmc-left` and `--bmc-y-margin` to `<body>`; nothing changes with `position: "right"` or without a `buymeacoffee.id`

### Added
- Bottom fade on the sidebar TOC while it has more entries to scroll

## [0.11.0] - 2026-12-24

### Upgrade notes
- Fonts are now self-hosted: sites that override `_includes/head.html` should drop the Google Fonts `<link>` tags (and the `og:article:*` meta tags, now `article:*`). Sites that override `post.html` should remove its inline JSON-LD `<script>`, which moved to `_includes/json-ld.html`

### Added
- `seo_title`: used in `<title>`, `og:site_name` and the RSS link title, while `title` stays as the header logo. Falls back to `title`
- JSON-LD `Person` (name, image, `jobTitle`, `description`, `knowsAbout`, `sameAs` from uri / x / linkedin / github / stackoverflow) on the home page and `/about/` (or any page with `json_ld: person`), and as the author of every `BlogPosting`
- JSON-LD `BlogPosting` now includes `image` (post preview), `keywords` (tags), `articleSection`, `inLanguage` and `mainEntityOfPage`
- New author keys: `author.job_title`, `author.knows_about`
- Meta tags: `article:modified_time`, `article:tag` per tag, `og:locale` (from `lang`, or `site.locale` / `page.locale`) and `twitter:creator` (from `author.x`)
- Post components from front matter: series box (`series`) with part list and previous / next links, "Key findings" box (`tldr`) and "Lab environment" box (`lab`: tested, versions, region, cost, repo)
- `finding` callout variant (`[!finding]`, `[!findings]`, `[!result]`), and callout styles usable without the plugin through kramdown classes (`{: .callout-warning}`)
- `hub` layout: intro text plus every post tagged `hub_tag`, newest first
- Sidebar shows `author.bio` under the name (desktop only)

### Changed
- Geist and Geist Mono are self-hosted (`assets/fonts/`, latin + latin-ext, `font-display: swap`, latin Geist preloaded) instead of loaded from Google Fonts
- `og:article:published_time` / `og:article:author` renamed to the correct `article:published_time` / `article:author`
- `og:image`, `twitter:image` and the favicon use `absolute_url` / `relative_url`, so they respect `baseurl`

## [0.10.0] - 2026-12-08

### Added
- Table of contents for posts with 3+ `##` sections: sticky in the sidebar on desktop with the current section highlighted, collapsible "On this page" above the post on mobile. `addons.toc: false` turns it off site-wide, `toc: false` per post
- Section links: `##` and `###` headings get a `#` link (always visible on `h2`, on hover on `h3`) that also copies the section URL
- "Updated <date>" in the post meta when `last_modified_at` is later than the publish date

### Changed
- Post ending: share links are now compact X / LinkedIn pills and share a divided row with a round back-to-top button aligned to the content edge, instead of sitting loose under the related posts. Sites that override `sharepost.html` or `backtotop.html` should review their copies (`.float-abajo` and `.float-end` were removed)

### Fixed
- Footer sat right against the end of the content (and against the sticky sidebar at the end of long posts); it now has top spacing and a subtle divider

## [0.9.0] - 2026-12-06

### Upgrade notes
- Reading styles and tables apply to `.prose`, a new class on the content wrapper of the `post`, `page` and `page-wide` layouts. Sites that override those layouts should add `prose` to their `<div id="content">`

### Added
- Table styles for post and page content: bordered rounded table, tinted header, row dividers and hover, tabular numbers; on mobile the table fits its content and scrolls horizontally when wider than the screen

### Changed
- Post and page content (`.prose`) gets a reading hierarchy: body text at 17px (line-height 1.65) in a slightly softer `--color-body`, headings and bold in `--color-text`, a sized heading scale with spacing, and a mono `#` marker on `h2` (matching the categories page and post previews)
- Jekyll requirement relaxed to `>= 3.9.0, < 5.0`: the theme builds on Jekyll 4.4 (Dart Sass via `jekyll-sass-converter` 3, Rouge 4) with the same CSS and pages as on 4.2. Sites on Jekyll 4.3+ can silence the Sass `@import` deprecation with `sass.silence_deprecations: [import]` (see README)

### Fixed
- Preview plugin no longer renders PNGs for drafts (`jekyll serve --drafts` left stray images in `assets/images/previews/`)

## [0.8.0] - 2026-12-05

### Upgrade notes
- Sites that copied theme files (`_sass/whiteblog-theme/`, `assets/js/main.js`, `assets/js/theme-toggle.js`, `_includes/*`) override the gem and will not get the new code blocks: delete those copies unless they hold real customizations

### Added
- Optional filename in the code block header, set with `{: data-title="_config.yml"}` after a fenced block; the copy button's label includes it
- Code block header with the language label and the copy button; shell blocks (`bash`, `sh`, `zsh`, `console`…) show a terminal icon and a `terminal` label
- Shell prompts (`$`) are highlighted, not selectable and left out when copying
- Inline `code` renders as a tinted chip
- Diff blocks highlight full added/removed lines

### Changed
- New "lavender ink" syntax theme built on the blog palette, with a light variant for light mode and a dark variant for dark mode and the 404 terminal
- Code blocks follow the site theme (light block in light mode, bordered block in dark mode); the 404 terminal stays dark as the only window-style illustration
- Code block labels use common names for Rouge aliases (`posh` → `powershell`, `kusto` → `kql`, `yml` → `yaml`…); PowerShell blocks are labelled as a language, not as `terminal`, since they are usually scripts
- Missing Rouge token classes styled (`.sa`, `.dl`, `.cpf`, `.fm`, `.kv`, `.mb`, `.gh`, `.gt`, `.pi`…)

## [0.7.0] - 2026-11-25

### Added
- Custom 404 page: a terminal window showing `cd` into the missing path, with a blinking cursor and a link back home
- `error` layout: centered content without title or sidebar
- Syntax colors for console prompts and output (`.gp`, `.go`)

### Changed
- All UI text is now in English: skip link, aria-labels, theme toggle, copy button, pagination, search labels, related posts heading and default callout titles
- Categories page redesigned: alphabetical order, index of category badges with post counts, `#` section headings, monospace dates without parentheses, and dates stacked above titles on mobile

### Fixed
- Search returned nothing: the inline init ran before the deferred SimpleJekyllSearch library loaded (`ReferenceError`); it now waits for `DOMContentLoaded` and uses `relative_url` for `search.json`
- Search input was white in dark mode; it now uses theme colors with a visible focus ring, and shows a message when there are no results
- `page-wide` layout duplicated `<title>` and favicon, and lacked the skip link and `#main-content` target; it now extends `default` with `sidebar: false`
- About page squashed the photo into an oval on narrow screens; columns now stack on mobile
- `page` layout had an unclosed `<div>`
- Copy button was added to every `<pre>`, not only code blocks
- `main` did not grow to fill the row, so pages without sidebar were not centered
- Badges inside post content were styled as underlined links
- Repo files (README, CHANGELOG, LICENSE, screenshot, etc.) were copied into the built site
- Category headings on the categories page were non-focusable anchors without `href`
- Categories page used `<th>` for every cell; it is now a list of `<time>` + link items
- Jumping to `/categories/#<category>` now leaves space above the section
- Category names with spaces produced broken CSS class names

## [0.6.0] - 2026-11-20

### Added
- Obsidian-style callouts (`> [!note]`, `> [!tip]`, `> [!warning]`, `> [!danger]` and aliases) rendered at build time by `_plugins/callouts.rb`, also compatible with GitHub alerts
- Related posts section at the end of each post, matched by shared category with a fallback to the most recent posts (`addons.related_posts` in `_config.yml`)

### Changed
- New color palette: ink violet in light mode, neon violet over the original dark background in dark mode; orange blockquote and magenta inline-code colors replaced by the primary color
- Fonts switched from Space Grotesk / Fira Code to Geist / Geist Mono, with a new `--font-mono` variable
- Syntax highlighting now uses `--syn-*` CSS variables instead of hardcoded Monokai colors, and code blocks take their background from `--color-code-bg`
- Header divider reduced from 4px to 2px
- Post preview plugin now renders with headless Chrome/Chromium instead of IMGKit + wkhtmltoimage; `imgkit` and `wkhtmltoimage-binary` gems removed
- Post previews are now 1200×630 with the new violet gradient, Geist fonts and site title; long titles are clamped (existing PNGs must be deleted to regenerate them)

### Fixed
- Share links had low contrast against their highlight in dark mode
- Mobile menu icon was black on the dark background
- `theme-color` meta values now match the page backgrounds
- Theme toggle no longer saves the system theme on first visit, so OS theme changes are followed until the user picks a theme manually
- `theme-color` meta now follows the theme toggle, not only the system preference
- Footer no longer uses absolute positioning; it sits after the content and stays at the bottom on short pages
- Hardcoded `white`, `#ccc` and `#FAFAFA` replaced by theme variables (pagination, copy button, warning icon, mobile menu dividers)

## [0.5.0] - 2026-08-23

### Added
- Buy Me a Coffee widget addon (`addons.buymeacoffee` in `_config.yml`), disabled by default
- Widget color follows the theme toggle (light/dark) without a page reload
- Separate desktop/mobile horizontal margins so the button aligns with the sidebar on wide screens and the content edge on mobile

### Fixed
- Widget `position` value is now compared lowercase, matching the third-party widget script's own comparison

## [0.4.2] - 2026-07-09

### Added
- Lazy loading plugin for images and videos (`_plugins/lazy_images.rb`)
- Escape key closes mobile nav, returns focus to toggle
- Event delegation for copy-to-clipboard buttons (single `document` listener)

### Fixed
- Previews: Google Fonts not loading — moved to `<link>` in generated HTML + `javascript-delay` for external resources
- Previews: unescaped HTML in title/author — `CGI.escapeHTML`
- Previews: incorrect `pngquant` flags — corrected to `--force --ext .png`
- Previews: temp file not cleaned up — `ensure` block guarantees `FileUtils.rm_f`

## [0.4.1] - 2026-06-21

### Fixed
- Disqus script not loading after comments consolidation into `comments.html`

### Added
- Auto-generated meta description, OG and Twitter description from post excerpt
- JSON-LD `description` field now uses post excerpt as primary source

## [0.4.0] - 2026-06-18

### Fixed
- Command injection in `previews.rb` — replaced backtick shell interpolation with `system()` array args and `Dir.tmpdir`
- Analytics condition — GA4 no longer loads when `tracking_id` is empty
- Malformed `mailto:` link in sidebar (stray space after colon)
- Invalid Liquid syntax in `allposts.html` date format assignment
- Category page: invalid `id` with literal `#`, deprecated `<a name>`, inline hardcoded color, skipped heading levels (`h5` → `h2`)
- Theme toggle icon off-center — removed manual `padding-bottom` hack, now uses `display: flex`

### Added
- Skip to main content link (WCAG 2.4.1)
- `sr-only` utility class for screen-reader-only text
- `aria-label` on back-to-top, prev/next post navigation and search results container
- `<label>` for search input (WCAG 1.3.1)
- Accessible pagination — disabled items replaced with non-focusable `<span>`, `aria-current="page"` on active item
- `aria-hidden="true"` on all decorative SVGs in sidebar and share buttons
- `rel="noreferrer"` on all external `target="_blank"` links
- `display: flex` on theme toggle button for proper icon centering
- `jekyll-sitemap` plugin — `sitemap.xml` now generated on build

### Changed
- Post listing headings changed from `h1` to `h2` (single `h1` per page, injected as `sr-only`)
- Primary color adjusted for WCAG AA contrast (light: `#923DB5`, dark: `#CE80EF`)
- Inline code color adjusted for WCAG AA contrast (light: `#C01979`)
- Search script now uses `defer` and `relative_url`

## [0.3.2] - 2026-06-14

### Added
- Giscus comments sync with blog dark/light toggler via `postMessage`

## [0.3.1] - 2026-06-14

### Added
- Comments dispatcher via `case/when` supporting multiple providers (`disqus`, `cusdis`, `giscus`) cleanly from a single template

## [0.3.0] - 2026-05-06

### Added
- Giscus comments provider support via `comments.provider: giscus` in `_config.yml`

### Fixed
- Cusdis guard condition to prevent rendering when provider is not set

### Performance
- Sidebar avatar served as WebP with `loading="lazy"`
- Copy-success CSS class extracted from inline JS

### Style
- Removed `!important` from non-accessibility CSS rules

## [0.2.0] - 2026-04-09

### Added
- JSON-LD `BlogPosting` schema in post layout for structured data
- Complete Open Graph tags: `og:type`, `og:title`, `og:description`, `og:url`, `og:article:published_time`, `og:article:author`
- Twitter card tags: `twitter:title`, `twitter:description`
- OG image fallback to author avatar when no post preview exists
- `robots.txt` with sitemap URL

## [0.1.7] - 2026-04-08

### Fixed
- `<title>` and favicon `<link>` were placed outside of `<head>` — moved into `head.html`
- Title tag now shows `page.title | site.title` instead of only `site.title`

### Added
- `<meta name="description">` using `page.description` with fallback to `site.description`
- `defer` attribute to JS scripts to avoid blocking HTML parsing
- `try/catch` in clipboard API call with visible error feedback
- Sitemap `<link>` declaration in `<head>`
- WebP version of `bio-photo` image (125KB → 27KB, -78%)
- `<picture>` element in about page with WebP/JPG fallback and `loading="lazy"`
- `description` field in `_config.yml`

## [0.1.6] - 2026-01-06

### Fixed
- List indentation in post content

## [0.1.5] - 2025-12-08

### Fixed
- Notice block styling
- Dark mode background and code block colors

## [0.1.4] - 2025-07-25

### Fixed
- CSS improvements

## [0.1.3] - 2025-07-23

### Added
- Old post warning message

### Fixed
- Multiline link hover effect
- Highlighted `<pre>` background color

## [0.1.2] - 2025-07-15

### Added
- Dark/light theme toggle with system preference detection and localStorage persistence
- Preview image generation plugin
- New social media links in sidebar

### Fixed
- Responsive menu background
- Title hover effect
- Avatar sizing

## [0.1.0] - 2025-03-08

### Fixed
- Footer position
- Sidebar and pages layout
