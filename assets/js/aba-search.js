(() => {
  const form = document.querySelector('.search-form');
  if (!form) return;

  const input = form.querySelector('.search-field');
  const results = form.querySelector('.search-results');
  let index;

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const message = text => {
    const item = document.createElement('li');
    item.textContent = text;
    results.appendChild(item);
  };

  input.addEventListener('input', async () => {
    const query = normalize(input.value.trim());
    results.replaceChildren();
    if (!query) return;

    try {
      index ||= fetch(form.dataset.indexUrl).then(response => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      });
      const entries = await index;
      if (query !== normalize(input.value.trim())) return;
      const words = query.split(/\s+/);
      const matches = entries.filter(entry => words.every(word => normalize(entry.terms).includes(word)));
      if (!matches.length) return message('Nessun risultato.');
      matches.slice(0, 20).forEach(entry => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const title = document.createElement('strong');
        const detail = document.createElement('span');
        link.href = entry.url;
        title.textContent = entry.title;
        detail.textContent = ` · ${entry.detail}`;
        link.append(title, detail);
        item.appendChild(link);
        results.appendChild(item);
      });
    } catch (error) {
      index = null;
      if (query === normalize(input.value.trim())) message('Ricerca non disponibile. Riprova.');
    }
  });
})();
