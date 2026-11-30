# Piano: Anna Book Awards

## Obiettivo

Adattare il template Jekflix esistente a un sito vetrina per il premio annuale Anna Book Awards (ABA), utilizzabile da mobile e desktop. La homepage mette in evidenza l'edizione più recente e permette di raggiungere facilmente l'archivio.

## Decisioni

- Il sito sarà inizialmente in italiano. La struttura non deve impedire una futura traduzione, ma non occorre realizzare subito il multilingua.
- Il nome è **Anna Book Awards**, senza slogan. Lasciare spazio per una breve descrizione che sarà scritta in seguito; la presentazione può riferirsi ad Anna come appassionata di libri.
- Non prevedere per ora contatti, email o social.
- Ogni edizione ha una pagina dedicata e una pagina separata per la shortlist di cinque candidati. La shortlist resta consultabile dopo la premiazione.
- La pagina dell'edizione mostra i tre vincitori in ordine di classifica. Prima dell'annuncio dei risultati, mostra uno stato appropriato.
- Il 2026 è l'edizione in evidenza iniziale: creare una pagina che annunci la shortlist in arrivo, senza inventare candidati o risultati.
- Predisporre 2024 e 2025 con cinque libri segnaposto ciascuna e un podio di tre titoli, indicando chiaramente che i dati sono provvisori.
- Ogni libro ha una presentazione curata con copertina, titolo, autore, casa editrice, ISBN e breve descrizione facoltativa. Usare una copertina segnaposto se manca l'immagine.
- Le descrizioni vengono inserite manualmente. Google Books può essere consultato separatamente per ISBN, senza integrare il recupero automatico.

## Implementazione

- Conservare i dati di ciascuna edizione in un unico file semplice da modificare, anche direttamente su GitHub; salvare le copertine in una cartella dedicata.
- Documentare con un esempio come aggiungere un'edizione, pubblicare una shortlist e aggiornare il podio e le immagini.
- Scrivere codice leggibile e gestibile da una persona, con nomi e commenti in inglese. Evitare complessità e integrazioni non necessarie.
- Predisporre un CSV dei vincitori basato sugli ISBN, con istruzioni per Goodreads e segnalazione dei libri esclusi perché privi di ISBN. Verificare il formato con Goodreads; dichiarare compatibilità con Anobii solo dopo averla verificata.
- Preparare collegamenti e risorse per GitHub Pages, anche quando il sito è pubblicato sotto il percorso di un repository. La configurazione e pubblicazione effettiva saranno affrontate successivamente.

## Verifiche

- Generare il sito con Docker e controllare navigazione e impaginazione su mobile e desktop.
- Verificare gli stati edizione in arrivo, shortlist pubblicata e podio pubblicato, anche con descrizioni, copertine o ISBN mancanti.
- Controllare pagine, immagini e CSV sia alla radice del dominio sia con un percorso base; verificare il formato del CSV per Goodreads.

## Da completare prima della pubblicazione

- Inserire la descrizione del premio e i dati reali delle edizioni passate e del 2026 quando disponibili.
- Scegliere copertine e descrizioni e verificarne le condizioni di utilizzo.
- Verificare l'importazione Goodreads e l'eventuale supporto di Anobii.
- Decidere repository e indirizzo GitHub Pages e configurare la pubblicazione.

## Come riprendere

Il piano è pronto per essere implementato nel progetto esistente. Partire dalla struttura delle edizioni e dai layout, quindi aggiornare homepage e navigazione, documentare la manutenzione e svolgere le verifiche indicate sopra. I contenuti segnaposto non sono risultati reali.
