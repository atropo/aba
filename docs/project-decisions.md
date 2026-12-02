# Anna Book Awards: project decisions

This document records the product and implementation choices made so far, to guide future changes. It reflects the repository as of December 2026; deployment and domain status should be checked independently.

## Purpose and tone

Anna Book Awards is a personal literary award, presenting Anna's selections and winners by year. The site is in Italian. The tone should feel personal and welcoming, with a polished literary presentation rather than an overly formal or self-congratulatory one. Humour is welcome where appropriate, especially in the shame corner.

The site is built with Jekyll and the Jekflix theme and deployed as a static site on GitHub Pages. Prefer features that work without a server or database. Keep the site usable on mobile and respect GitHub Pages' base path when constructing URLs.

## Homepage and navigation

- The homepage highlights the latest non-generated post. The current featured post is the 2026 edition, with `books-fallen.jpg` as its background. The photograph was preferred for its less AI-generated look.
- The chosen hero logo is `assets/img/splash/svg/anna_book_awards_05.svg`, displayed prominently and linked to the featured edition. Despite the extension, this SVG embeds a raster image; it is not truly vector artwork.
- The edition title appears below the logo in gold using Bodoni Moda; the rest of the site retains its existing font. The current subtitle is “La shortlist è in arrivo.” The logo, edition title, subtitle and button should remain visually aligned.
- The call to action says “Scopri questa edizione” and uses a small, understated gold trophy icon. A large rosette beside the hero title was tried and rejected.
- The header reads “A.B.A. · Premio letterario” in smaller type, avoiding repetition of the large logo.
- The hamburger menu contains Home, Il premio, L'angolo della vergogna and Feed, followed by edition links. The shame corner should be linked from the menu, not promoted on the homepage.

Implementation: `_layouts/home.html`, `_sass/_hero.scss`, `_includes/header.html`, `_sass/_header.scss`, `_includes/menu.html` and `_config.yml`. The hero is driven by the featured post's image, title, subtitle and URL; the logo is currently shared and hard-coded in the layout.

## Editions and podium

- Edition data lives in `_data/editions/<year>.yml`; the 2024 and 2025 edition posts render their winners from that data. The 2026 post is a placeholder until the shortlist is announced.
- The podium should feel like a carefully designed literary award, not a sports scoreboard. Winners use a large `1º`, `2º` or `3º`, a coloured rule, and generous vertical spacing. Gold is brighter for first place, with silver and bronze for second and third.
- The first-place label is “Vincitore dell’edizione <year>”; the others are “Secondo classificato” and “Terzo classificato”. Each entry shows its cover, title, author, publisher, ISBN and synopsis when available.
- Edition article covers and “See also” thumbnails use a consistent 16:9 crop. The 2024 and 2025 posts also carry their respective year tags.
- The reading progress/time bar and the “Why don't you read something next?” recommendation panel were disabled because they were intrusive, particularly on mobile. `show_time_bar: false` disables both in the current post layout.

Implementation: `_includes/podium-book.html`, `_includes/extra-css.html`, `_sass/_post.scss`, `_layouts/post.html` and the edition posts in `_posts/`.

## Author medal table and portraits

The author medal table and its portrait generation workflow are documented in [author-portraits.md](author-portraits.md). Keep that record up to date when changing the visual style, generation tool, or image mapping.

## L'angolo della vergogna

This deliberately tongue-in-cheek page collects books Anna disliked. Its subtitle is “Le letture peggiori degli ultimi anni”; the introductory copy is playful and sarcastic. It currently lists *Cambiare l’acqua ai fiori* and *La ragazza della palude*, with covers, authors, publishers, ISBNs and short synopses. Add future titles to `_data/vergogna.yml` rather than duplicating the page markup. The selected illustration is `assets/img/splash/shame_books.jpeg`, displayed without cropping.

The listed ISBNs and covers refer to identified Italian editions and do not necessarily match Anna's copies. Cover source information is stored alongside the images; verify usage rights before publishing additional covers. The page is `angolo-della-vergogna.md` and its styles are in `_includes/extra-css.html`.

## Hosting and domain

- `.github/workflows/pages.yml` builds on pushes to `main` or manual dispatch. The build and deployment are separate dependent jobs; the build uploads a Pages artifact and the deploy job publishes it.
- `actions/configure-pages` supplies the origin and base path used for the Jekyll build. Use `relative_url` or the configured base path for local assets and links, rather than assuming either `/aba/` or `/`.
- The registered custom domain is `annabookawards.it`, with `www.annabookawards.it` selected as the Pages custom domain. DNS is managed at OVH. The intended configuration is a `www` CNAME to `atropo.github.io` and four GitHub Pages A records for the apex domain.
- After switching domains, the old published build still contained `/aba/` asset paths and the HTTPS certificate was not yet ready. Rebuild and deploy after changing the Pages domain; check DNS, asset paths, redirects and HTTPS, then enable **Enforce HTTPS** when available. Do not assume the certificate or deployment has completed without checking.
- Build locally with `docker compose run --rm jekyll bundle exec jekyll build --quiet`. Existing Sass deprecation warnings can appear during a successful build.

## Ideas discussed, not yet committed as requirements

- Purchase and library links, richer book details, a page explaining the award, a searchable or filterable catalogue, edition sharing, social previews and downloadable lists. These are possibilities, not approved implementation scope. Prefer static or browser-side approaches.
- The shame corner can grow over time; do not assign a year or invent Anna's reason for disliking a book without her input.
