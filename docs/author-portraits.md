# Medagliere autori: implementation and portrait generation

This document records the workflow actually used for the initial author medal table, created on 2 December 2026. It is a reproducibility guide, not a guarantee that a future model will reproduce the same faces or style. Generated portraits are illustrations, not documentary photographs; inspect likeness before using one.

## Page and data

- `medagliere.html` renders `/medagliere/` using Jekyll's `page` layout. Its menu entry is in `_config.yml`; its styles are in `_includes/extra-css.html`.
- The source of results is `_data/editions/<year>.yml`: books with a positive numeric `rank` and an `author` are grouped by their exact author string. Ranks 1, 2 and 3 count as gold, silver and bronze. Keep spelling, punctuation and accents consistent across editions or the same author will appear more than once.
- Authors are sorted by descending gold, silver and bronze totals, then alphabetically. Results for each author are displayed newest year first. Each title links to `/edizione-<year>/` via Jekyll's `relative_url`; make sure an edition post with that permalink exists. Editions without rankings, including the 2026 placeholder, add no entries.
- The Liquid sort key subtracts each count from 9999, concatenates the three four-digit values and the author name, then sorts the strings. This assumes each medal count is below 10000 and names do not contain the `|` delimiter. Review this if the data model changes.
- `_data/author_portraits.yml` maps the exact author name to a local image URL. `assets/img/authors/` contains the generated PNGs. Authors without a mapping get a pencil placeholder and still appear in the table. `relative_url` keeps images and edition links compatible with a deployment base path.
- The page currently says `1 ori`, `1 argenti` or `1 bronzi` for a single medal; the wording is not singularized.

## Visual brief and original prompt

The user requested author portraits stylized like pencil drawings associated with Nobel prizes. The chosen treatment is a consistent, monochrome editorial head-and-shoulders portrait: graphite and fine crosshatching on warm ivory paper, centered, without text or a frame. The nine images are separately generated interpretations, not a copied Nobel portrait series. They should be checked for recognizable likeness; visual consistency does not prove identity.

The exact prompt template sent for **each** author was:

```text
Editorial website author portrait of {AUTHOR}, recognizable likeness, head and shoulders, hand-drawn graphite pencil engraving, fine crosshatching on warm ivory paper, restrained literary Nobel-portrait aesthetic, centered composition, no text, no frame, monochrome.
```

The author names substituted were Philip Roth, Cormac McCarthy, Hanya Yanagihara, Yu Hua, Alessandro Baricco, José Saramago, Paul Murray, Jón Kalman Stefánsson and John Williams. No reference photograph was supplied, and no seed, model name, dimensions or quality setting was explicitly specified. Therefore neither the identity nor the look is deterministically reproducible from this prompt alone.

## Tool and skill used

1. The Codex `imagegen` skill was read from `/home/giacomo/.codex/skills/.system/imagegen/SKILL.md`. This is an environment-specific location and may differ in another installation. Find the available `imagegen` skill in the session's skill catalog and read its current `SKILL.md` before generating; follow current user and system instructions if they differ from this historical record.
2. The built-in `image_gen__imagegen` tool was called once per author with the prompt above and `transparent_background: false`. Calls were issued concurrently. No CLI, API key, external image reference or explicit model selection was used. This is the built-in tool, not the skill's optional `scripts/image_gen.py` CLI fallback.
3. The tool reported original files in `/home/giacomo/.codex/generated_images/01a235f4-7c67-7fd0-b7d2-5d8e738cd205/`. This path is an environment-specific output location, not a project dependency. Each returned `output_hint` identified its generated image and was used to match it to the author; do not assume completion order identifies the author.
4. A temporary contact sheet was made with Pillow solely for visual inspection of the returned images. The original PNGs were copied unchanged into `assets/img/authors/`; the contact sheet is not a project asset. The initial nine originals total approximately 33 MB. Review likeness and appearance individually when adding or replacing images; the initial inspection did not establish photographic identity.

## Initial asset mapping

The authoritative mapping is `_data/author_portraits.yml`; the table below also records the original generated output basename for provenance. All original files were in the generated-images directory mentioned above, and all project files below are in `assets/img/authors/`.

| Author | Project file | Original generated basename |
| --- | --- | --- |
| Philip Roth | `philip-roth.png` | `exec-20efab25-e34c-4d42-a9aa-5f6275669ba3.png` |
| Cormac McCarthy | `cormac-mccarthy.png` | `exec-254b1cd1-3049-48dd-af6f-398249be655a.png` |
| Hanya Yanagihara | `hanya-yanagihara.png` | `exec-56fdef9e-06b7-43d2-8fa5-b2d048a36ef3.png` |
| Yu Hua | `yu-hua.png` | `exec-3b1d2a6d-e18a-4261-babf-2f16980a4c5c.png` |
| Alessandro Baricco | `alessandro-baricco.png` | `exec-c02bc015-e984-4bfd-9bb9-a6dc746a6e77.png` |
| José Saramago | `jose-saramago.png` | `exec-62aef705-f266-4df3-828d-b842c0ab4b42.png` |
| Paul Murray | `paul-murray.png` | `exec-d6d4331d-b918-4522-8fc3-18c6184e746b.png` |
| Jón Kalman Stefánsson | `jon-kalman-stefansson.png` | `exec-74e8ced3-23d5-4435-9cbc-034a70d77c28.png` |
| John Williams | `john-williams.png` | `exec-0c2e1796-e586-4864-9ebe-5f20f3ebaf63.png` |

## Adding an author

1. Add the book and its actual rank to `_data/editions/<year>.yml`, using the author's existing exact name if present. Do not invent results or add an author solely because a portrait exists.
2. For a new medal-winning author, read the currently available imagegen skill and generate a portrait with the template above and `transparent_background: false`. Use a separate call for each distinct author. If the built-in tool is unavailable, the original workflow did not use a fallback; follow the current skill's fallback instructions rather than silently switching tools.
3. Review the image's likeness, framing, paper color and consistency with the existing series. If likeness is uncertain, refine or use the existing placeholder until it can be checked; do not present a generic face as a verified likeness.
4. Copy the chosen output into `assets/img/authors/` with a descriptive, lowercase hyphenated name; do not overwrite an existing portrait without explicit intent. Add the exact author name and image path to `_data/author_portraits.yml`. Record any meaningful prompt or workflow change here.
5. Run `docker compose run --rm jekyll bundle exec jekyll build --quiet`. Check the generated `_site/medagliere/index.html`: medal counts and ordering, newest-first results, portrait and edition links, mobile layout and base-path behavior. Sass deprecation warnings can occur even when the build succeeds.

## Status at documentation time

The user approved the medal table and requested publication. The previous `git add` request was interrupted; at the time this document was written, the page, styles, menu entry, portrait mapping and nine assets were local uncommitted changes. Check `git status` and the actual GitHub Actions deployment before assuming they have been committed or published.
