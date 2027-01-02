(() => {
  const group = document.body.dataset.group;
  const items = collectionItems.filter(item => item.group === group);
  const byId = id => document.getElementById(id);
  const gallery = byId('gallery'), search = byId('search'), series = byId('series'), viewer = byId('viewer');
  let visible = [], current = 0;
  [...new Set(items.map(item => item.series).filter(Boolean))].sort().forEach(value => {
    const option = document.createElement('option');
    option.value = value; option.textContent = value; series.append(option);
  });
  function show(index) {
    current = index;
    const item = visible[index];
    byId('viewerTitle').textContent = item.name;
    byId('largeImage').src = item.image;
    byId('largeImage').alt = item.name;
    byId('details').textContent = [item.series,item.rarity].filter(Boolean).join(' · ');
    byId('prev').disabled = index === 0;
    byId('next').disabled = index === visible.length - 1;
  }
  function render() {
    const query = search.value.trim().toLowerCase();
    visible = items.filter(item => item.name.toLowerCase().includes(query) && (!series.value || item.series === series.value));
    gallery.replaceChildren();
    byId('count').textContent = 'Parādīti ' + visible.length + ' no ' + items.length;
    if (!visible.length) {
      const message = document.createElement('p'); message.className = 'muted';
      message.textContent = 'Nekas nav atrasts.'; gallery.append(message);
    }
    visible.forEach((item,index) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'tile';
      const image = document.createElement('img'); image.src = item.image; image.alt = ''; image.loading = 'lazy';
      const caption = document.createElement('div'); caption.className = 'caption';
      const name = document.createElement('strong'); name.textContent = item.name;
      const label = document.createElement('span'); label.textContent = item.series || item.rarity || 'Fortnite';
      caption.append(name,label); button.append(image,caption);
      button.addEventListener('click', () => { show(index); viewer.showModal(); });
      gallery.append(button);
    });
  }
  search.addEventListener('input',render); series.addEventListener('change',render);
  byId('close').addEventListener('click', () => viewer.close());
  byId('prev').addEventListener('click', () => { if (current > 0) show(current-1); });
  byId('next').addEventListener('click', () => { if (current < visible.length-1) show(current+1); });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' && current > 0) show(current-1);
    if (event.key === 'ArrowRight' && current < visible.length-1) show(current+1);
  });
  render();
})();
