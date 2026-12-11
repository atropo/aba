---
date: 2026-11-03 10:00:00
layout: post
title: Edizione 2026
hero_title: Anna Book Awards 2026
subtitle: La shortlist è arrivata.
description: Scopri i cinque libri candidati agli Anna Book Awards 2026.
image: /assets/img/splash/books-fallen.jpg
optimized_image: /assets/img/splash/books-fallen.jpg
category: blog
tags:
  - libri
  - premio
author: autore
---

Il comitato del premio si è riunito e ha diramato le candidature per l'edizione 2026 degli Anna Book Awards.

Tra i candidati di quest'anno non figurano i pesi massimi né i vincitori delle scorse edizioni: si preannuncia un podio pieno di sorprese.

<div class="edition-books">
{% for book in site.data.editions['2026'].books %}{% include edition-book.html book=book %}{% endfor %}
</div>
