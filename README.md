> Il sito attualmente usa di nuovo il template Jekflix originale. Le pagine e i dati ABA descritti sotto sono conservati nel progetto, ma esclusi dalla build finché non saranno adattati al tema.

# Anna Book Awards

Sito statico Jekyll per il premio annuale. I dati del 2024 e del 2025 sono segnaposto, non risultati reali.

## Avvio

Con Docker e Docker Compose installati, eseguire `docker compose up --build` e aprire <http://localhost:4000>. Per generare soltanto il sito: `docker compose run --rm jekyll bundle exec jekyll build`. I file generati sono in `_site/`.

## Aggiornare un'edizione

Ogni edizione ha un file in `_data/editions/`, ad esempio `_data/editions/2026.yml`. I libri sono elencati nell'ordine della shortlist. Le informazioni si inseriscono manualmente; i campi `publisher`, `isbn`, `cover` e `description` sono facoltativi. Scrivere sempre l'ISBN tra virgolette, per conservarne eventuali zeri iniziali.

```yaml
year: 2026
provisional: false
books:
  - title: "Titolo del libro"
    author: "Nome autore"
    publisher: "Casa editrice"
    isbn: "9780000000000"
    cover: "/assets/img/covers/esempio.jpg"
    description: "Breve presentazione del libro."
    rank: 1
```

Per pubblicare la shortlist sostituire `books: []` con l'elenco dei libri candidati. Per pubblicare il podio aggiungere `rank: 1`, `rank: 2` e `rank: 3` ai rispettivi libri; senza `rank` il libro appare solo nella shortlist. Rimuovere `provisional: true` o impostarlo a `false` quando i dati sono reali. Copiare le immagini in `assets/img/covers/`: se `cover` manca, appare una copertina segnaposto. Controllare i diritti delle immagini prima della pubblicazione. Google Books può essere consultato separatamente usando l'ISBN.

Per aggiungere un anno, creare il file dati con nome `ANNO.yml`, copiare le due pagine in `edizioni/2026/` e `edizioni/2026/shortlist/` nelle corrispondenti cartelle del nuovo anno, aggiornando anno, URL e permalink nel front matter. L'anno più recente è evidenziato automaticamente in homepage. Non creare anni futuri prima di volerli mettere in evidenza.

## Esportazione e pubblicazione

`/vincitori.csv` contiene gli ISBN dei libri sul podio. I libri senza ISBN sono elencati nella pagina `/esportazione/`: completare i dati prima dell'esportazione. Il CSV usa una colonna `ISBN`, come previsto dalle indicazioni Goodreads per l'importazione tramite ISBN; verificare l'importazione effettiva con dati reali dal sito desktop, in **My Books → Import and export**. I segnaposto attuali non hanno ISBN e quindi il CSV contiene solo l'intestazione. Non è stata verificata la compatibilità con Anobii. Vedi [istruzioni Goodreads](https://help.goodreads.com/s/article/How-do-I-import-or-export-my-books-1553870934590).

Per GitHub Pages configurare `url` e `baseurl` in `_config.yml` in base all'indirizzo scelto; per un sito sotto un repository, `baseurl` sarà ad esempio `/nome-repository`. Verificare la build con `docker compose run --rm jekyll bundle exec jekyll build --baseurl /nome-repository`. La configurazione e l'attivazione della pubblicazione sono da completare quando si sceglierà il repository.
