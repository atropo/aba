---
date: 2026-12-18 10:00:00
layout: post
title: Edizione 2026
hero_title: Anna Book Awards 2026
subtitle: Finalmente è uscita la classifica.
description: Scopri il podio e tutti i libri candidati agli Anna Book Awards 2026.
image: /assets/img/splash/books-fallen.jpg
optimized_image: /assets/img/splash/books-fallen.jpg
category: blog
tags:
  - libri
  - premio
author: autore
---

## I vincitori dell’edizione 2026

Per la prima volta nella storia degli Anna Book Awards, un romanzo di fantascienza vince il primo premio: *Fiori per Algernon* di Daniel Keyes.

{% assign winners = site.data.editions['2026'].books | where_exp: 'book', 'book.rank > 0' | sort: 'rank' %}
<div class="podium">
{% for book in winners %}{% include podium-book.html book=book %}{% endfor %}
</div>

[Scopri tutti i libri della shortlist 2026]({{ '/edizioni/2026/shortlist/' | relative_url }})
