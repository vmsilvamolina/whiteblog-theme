# whiteblog-theme

[![License](http://img.shields.io/:license-mit-blue.svg)](http://doge.mit-license.org)
![Gem downloads](https://img.shields.io/gem/dt/whiteblog-theme.svg?colorB=brightgreen&style=flat)

A minimal, wide and white Jekyll theme for technical blogs. Ships with a
dark/light toggle, category pages, client-side search, automatic PNG preview
generation for posts, an RSS feed, an automatic sitemap, reading-time
estimates, and pluggable comment providers.

## Live preview

[https://whiteblog-theme.victorsilva.com.uy/](https://whiteblog-theme.victorsilva.com.uy/)

## Screenshot

![Screenshot of whiteblog-theme](https://raw.githubusercontent.com/vmsilvamolina/whiteblog-theme/main/screenshot.png)

## Features

- **Dark mode** — `[data-theme="dark"]` toggle with `prefers-color-scheme`
  detection and `localStorage` persistence. Colours are CSS variables.
- **Search** — client-side search over a generated `search.json`
  (SimpleJekyllSearch, no external service).
- **Categories** — category index and per-category listing.
- **Related posts** — end-of-post section matched by shared category,
  falling back to the most recent posts when there's no category overlap.
- **Post previews** — `_plugins/previews.rb` renders a social PNG per post
  (see [Post preview plugin](#post-preview-plugin) for system requirements).
- **SEO** — meta description, Open Graph (`article:*`, `og:locale`) and
  Twitter tags, JSON-LD `BlogPosting` and `Person`, optional `seo_title` and
  per-page `lang` (see [SEO](#seo)).
- **Post components** — opt-in series box, "Key findings" (`tldr`) and "Lab
  environment" boxes (see [Post components](#post-components)).
- **Hub pages** — `hub` layout listing every post with a given tag.
- **Self-hosted fonts** — Geist and Geist Mono served from `assets/fonts/`,
  no requests to Google Fonts.
- **Accessibility** — skip link, ARIA labels, accessible pagination,
  keyboard-dismissable mobile nav, WCAG AA contrast.
- **Callouts** — Obsidian-style `> [!note]` blocks (see [Callouts](#callouts)).
- **Code blocks** — custom light/dark syntax theme, language label, copy
  button, optional filename and terminal-style shell blocks (see
  [Code blocks](#code-blocks)).
- **Comments** — Disqus, Cusdis or Giscus, selected in `_config.yml`.
- **Analytics** — optional Google Analytics 4.

## Installation

Add this line to your Jekyll site's `Gemfile`:

```ruby
gem "whiteblog-theme"
```

And add this line to your Jekyll site's `_config.yml`:

```yaml
theme: whiteblog-theme
```

And then execute:

    $ bundle

Or install it yourself as:

    $ gem install whiteblog-theme

Works with Jekyll 3.9 to 4.4. On Jekyll 4.3+ (Dart Sass) the theme's
stylesheets still use `@import`, which Dart Sass reports as deprecated; to
hide that warning, add to your `_config.yml`:

```yaml
sass:
  silence_deprecations: [import]
```

## Configuration

All configuration lives in `_config.yml`.

### Layouts

| Layout      | Use                                    |
|-------------|----------------------------------------|
| `default`   | Base for every other layout            |
| `home`      | Paginated index                        |
| `post`      | Blog entry                             |
| `page`      | Static page with sidebar               |
| `page-wide` | Static page without sidebar            |
| `error`     | Centered page without title or sidebar (used by the 404 page) |
| `allposts`  | Full post listing                      |
| `hub`       | Topic page: intro text plus every post tagged `hub_tag` |
| `categories`| Category view                          |

### Site and author

```yaml
title: "My blog"                  # logo text in the header
seo_title: "My blog — Cloud security notes"  # optional: <title>, og:site_name, RSS link title
lang: en                          # <html lang>, og:locale, JSON-LD inLanguage
# locale: en_US                   # optional og:locale override (derived from lang)

author:
  name        : "Jane Doe"
  avatar      : "/assets/images/avatar.jpg"
  bio         : "One or two lines, shown under the name in the sidebar (desktop)"
  job_title   : "Cloud Security Engineer"     # JSON-LD Person.jobTitle
  knows_about :                               # JSON-LD Person.knowsAbout
    - Azure
    - Terraform
  x           : "janedoe"                     # also twitter:creator
  linkedin    : "jane-doe-123"
  github      : "janedoe"
```

`seo_title` falls back to `title` when it is not set. `uri`, `x`, `linkedin`,
`github` and `stackoverflow` become the `sameAs` links of the JSON-LD `Person`.

### Addons

```yaml
addons:
  back_to_top      : true    # back-to-top button
  share_post       : true    # share buttons on posts
  old_post_warning : false   # banner on old posts
  toc              : true    # table of contents on posts with 3+ sections
  related_posts:
    enabled        : true    # related posts section at the end of a post
    limit          : 3       # max related posts to show
  buymeacoffee:
    id             : ""      # buymeacoffee username; empty disables the widget
    description    : "Support me on Buy me a coffee!"
    message        : ""
    color          : ""      # empty uses the theme's --color-accent, or a hex
    position       : "left"  # left, right
    x_margin       : "18"    # mobile horizontal margin
    x_margin_desktop : "72"  # margin at >= 950px, aligned to the sidebar edge
    y_margin       : "18"
```

With the widget on the left (`position: "left"`), its button sits in the
sidebar column on desktop, and the sticky table of contents stops 16px above
it (see [Long posts](#long-posts)). With `position: "right"` or an empty `id`,
nothing changes.

### Comments

Set `comments.provider` and fill in the matching block. Any other blocks are
ignored.

```yaml
comments:
  provider : false           # false, "disqus", "cusdis", "giscus"
```

**Disqus** — create a site at [disqus.com](https://disqus.com/), then:

```yaml
comments:
  provider : "disqus"
  disqus:
    shortname : "your-disqus-shortname"
```

**Cusdis** — self-hosted or [cusdis.com](https://cusdis.com/); copy the App ID
from your dashboard:

```yaml
comments:
  provider : "cusdis"
  cusdis:
    appId : "your-cusdis-app-id"
```

**Giscus** — enable GitHub Discussions on a public repo, install the
[giscus app](https://github.com/apps/giscus), then run the configurator at
[giscus.app](https://giscus.app/) to get the IDs:

```yaml
comments:
  provider : "giscus"
  giscus:
    repo              : "username/repo-name"
    repo_id           : "..."     # from giscus.app
    category          : "General"
    category_id       : "..."     # from giscus.app
    mapping           : "pathname"
    reactions_enabled : "1"
    input_position    : "top"
    theme             : "preferred_color_scheme"
    lang              : "en"
```

Giscus and Cusdis follow the site's dark/light toggle without a page reload.

### Analytics

```yaml
analytics:
  google:
    tracking_id : "G-XXXXXXXXXX"   # empty / false disables GA4
```

### Per-page frontmatter

- `head_inline` — raw HTML injected into `<head>` for a single page (extra
  meta tags, a page-specific stylesheet, etc.).
- `slug` — overrides the slug used for the preview PNG path,
  `assets/images/previews/<slug>.png`.
- `toc: false` — hides the table of contents on one post.
- `last_modified_at` — shows "Updated <date>" next to the publish date (only
  when it is later than `date`) and feeds `dateModified` in the JSON-LD and
  `article:modified_time`.
- `lang` — language of one page or post (`lang: es`), overriding `site.lang`.
- `tags` — become `article:tag` meta tags and the JSON-LD `keywords`.
- `tldr`, `lab`, `series` — post boxes, see [Post components](#post-components).
- `hub_tag` — for the `hub` layout, see [Hub pages](#hub-pages).
- `json_ld: person` — adds the JSON-LD `Person` to a page (home and `/about/`
  already get it).

### SEO

Every page gets a meta description, canonical URL, Open Graph and Twitter
tags. Posts add `article:published_time`, `article:modified_time`,
`article:author` and one `article:tag` per tag; `twitter:creator` comes from
`author.x`. `og:image` is the post preview PNG, or the author avatar.

JSON-LD: posts get a `BlogPosting` (headline, dates, image, keywords, section,
language) whose author is a full `Person`; the home page and `/about/` get the
`Person` alone. Set `url` in `_config.yml` so every URL in them is absolute.
Check the result with Google's [Rich Results Test](https://search.google.com/test/rich-results)
and the [Schema Markup Validator](https://validator.schema.org/).

### Post components

All optional, set in the post front matter, rendered between the post header
and the table of contents:

```yaml
series: "Azure landing zones"   # same value on every part
tldr:                           # "Key findings" box, inline Markdown allowed
  - Public blob access was **on** in 3 of 5 storage accounts
  - Defender for Storage flagged none of them
lab:                            # "Lab environment" box, every key optional
  tested: 2026-12-18
  versions:
    - Terraform 1.10.3
    - azurerm 4.14.0
  region: East US 2
  cost: "~ USD 0.40 / hour"
  repo: https://github.com/user/lab-repo
```

- **Series** — lists every post with the same `series`, oldest first, with
  "Part N of M" and links to the previous and next part.
- **Key findings** — `tldr` as a list (or a single string).
- **Lab environment** — test date, versions (list or string), region, cost
  and repository link.

### Hub pages

A topic page with an intro followed by every post tagged `hub_tag` (or, when
no post has the tag, in the category of that name), newest first:

```markdown
---
layout: hub
title: Azure
permalink: /azure/
hub_tag: azure
hub_heading: "Azure posts"   # optional, defaults to "Posts"
---

Intro text in Markdown.
```

### Long posts

Posts with three or more `##` sections get a table of contents built from
their `##` and `###` headings: sticky in the sidebar on desktop, highlighting
the section being read, and collapsible above the post on mobile. On desktop
only the table of contents sticks (the avatar and links scroll away), and it
is sized to the space it has: down to the bottom of the viewport, or to the
Buy Me a Coffee button when that sits under it. Longer lists scroll inside,
with a bottom fade while there are more entries. Every `##`
and `###` heading gets a `#` link to its section; clicking it also copies the
URL. Both need JavaScript; without it the post reads as before.

## Post preview plugin

`_plugins/previews.rb` renders a 1200×630 PNG per post (used as `og:image` and
`twitter:image`) with **headless Chrome or Chromium**, styled by
`assets/css/previews.css`. No gems are needed. The plugin looks for Chrome,
Chromium or Edge in the usual install locations and on `PATH`; set
`WHITEBLOG_CHROME` to use a specific binary. If none is found, previews are
skipped with a warning and the build continues.

Existing PNGs are never overwritten: delete one from `assets/images/previews/`
to regenerate it. Drafts are skipped. If `pngquant` is on `PATH` the PNG is compressed in place.

```bash
# macOS
brew install pngquant                    # optional, for compression

# Debian / Ubuntu
apt-get install chromium pngquant
```

GitHub Pages runs in `--safe` mode and will not execute this plugin; build and
deploy the `_site` output yourself if you need previews.

## Callouts

`_plugins/callouts.rb` turns Obsidian-style callouts into styled blocks at build
time, so posts written in Obsidian render the same on the blog. GitHub alerts
(`> [!WARNING]`) work too, since the type is case-insensitive.

```markdown
> [!tip] Optional custom title
> Callout body. **Markdown** works as usual.
>
> Multiple paragraphs too.
```

| Variant | Types |
|---------|-------|
| note | `note`, `info`, `abstract`, `summary`, `tldr`, `todo`, `question`, `faq`, `example`, `quote` |
| tip | `tip`, `hint`, `important`, `success`, `done` |
| warning | `warning`, `caution`, `attention` |
| danger | `danger`, `error`, `failure`, `bug` |
| finding | `finding`, `findings`, `result` |

Without a title, a default one is used (`Note`, `Tip`, `Warning`, ...).
Unknown types render as `note` with the type as title. The foldable markers
(`[!note]+` / `[!note]-`) are accepted but the callout is always expanded.

Jekyll does not load plugins from a gem theme: copy `_plugins/callouts.rb` into
your site's `_plugins/` folder. Like any custom plugin, it does not run on
GitHub Pages' `--safe` build.

Without the plugin, a kramdown class after a blockquote gives the same styles
(without the automatic title): `.callout-note`, `.callout-tip`,
`.callout-warning`, `.callout-danger` or `.callout-finding`.

```markdown
> **Heads up:** this lab creates billable resources.
{: .callout-warning}
```

## Code blocks

Fenced code blocks get a header with the language and a copy button. Shell
languages (`bash`, `sh`, `zsh`, `console`, `powershell`…) are labelled
`terminal`, and their `$` prompts are highlighted and left out when copying.

To show a filename, add a kramdown attribute right after the closing fence:

````markdown
```yaml
comments:
  provider: "giscus"
```
{: data-title="_config.yml"}
````

The filename replaces the label on the left and the language moves next to the
copy button. On shell blocks it can hold a working directory instead
(`{: data-title="~/blog"}`). It only works with fenced blocks, not with the
`{% highlight %}` Liquid tag.

## Development

To set up your environment to develop this theme, run `bundle install`.

```bash
bundle exec jekyll serve            # local server at http://localhost:4000
bundle exec jekyll serve --drafts   # include drafts
bundle exec jekyll build            # production build
```

When the theme is released, only the files in `_layouts`, `_includes`,
`_sass`, `_pages` and `assets` tracked with Git are bundled. To add a custom
directory, edit the regexp in `whiteblog-theme.gemspec`.

## Contributing

Bug reports and pull requests are welcome on GitHub at
https://github.com/vmsilvamolina/whiteblog-theme. This project is intended to
be a safe, welcoming space for collaboration, and contributors are expected to
adhere to the [Contributor Covenant](http://contributor-covenant.org) code of
conduct.

## License

The theme is available as open source under the terms of the
[MIT License](https://opensource.org/licenses/MIT).
