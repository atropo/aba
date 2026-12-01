---
layout: page
title: L'angolo della vergogna
permalink: /angolo-della-vergogna/
---

# L’angolo della vergogna

## Le letture peggiori degli ultimi anni

<img class="shame-cover" src="{{ '/assets/img/splash/shame_books.jpeg' | relative_url }}" alt="Illustrazione di un bambino circondato da libri animati">

Questa pagina non merita un posto in homepage. Il suo contenuto, del resto, parla da sé.

Nella vita di chi legge si incontrano libri bellissimi: appassionanti, coinvolgenti, scritti così bene da farci dimenticare tutto il resto. E poi ci sono gli altri. Quelli che ci fanno guardare il numero di pagine rimaste con crescente preoccupazione e meritano, a modo loro, un posto nella storia. O almeno in questa pagina.

## I libri

<div class="shame-books">
{% for book in site.data.vergogna %}
  <article class="shame-book">
    <img src="{{ book.cover | relative_url }}" alt="Copertina di {{ book.title | escape }}" loading="lazy">
    <div class="shame-book-details">
      <h3>{{ book.title | escape }}</h3>
      <p>{{ book.author | escape }} · {{ book.publisher | escape }}<br>ISBN {{ book.isbn | escape }}</p>
      <p>{{ book.description | escape }}</p>
    </div>
  </article>
{% endfor %}
</div>

Altri titoli potrebbero aggiungersi. Speriamo di no, ma non ci contiamo troppo.
