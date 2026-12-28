'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const all = q => [...document.querySelectorAll(q)];
  const {ui, texts, regions, items} = catalog;
  const cards = all('[data-card]');
  const project = $('project'), locale = $('locale-box'), search = $('search');
  const store = 'nothrilo-preferences-v1';
  let cached = {};
  try { cached = JSON.parse(localStorage.getItem(store)) || {}; } catch {}
  const favorites = new Set(items.map(p => p.id).filter(id =>
    Array.isArray(cached.favorites) && cached.favorites.includes(id)));
  let light = cached.theme === 'light', snow = cached.snow !== false;
  let region = regions.find(r => r[0] === cached.region) || regions[0];
  let language, t, mode = 'all', filter = 'all', opened = null;
  const modes = {all:'catalogo', videos:'videos', saved:'favoritos'};
  const label = (node, value) => {
    node.title = value;
    node.setAttribute('aria-label', value);
  };
  function save() {
    try {
      localStorage.setItem(store, JSON.stringify({
        region:region[0], theme:light ? 'light' : 'dark', snow, favorites:[...favorites]
      }));
    } catch { /* A página também funciona sem armazenamento local. */ }
  }
  function appearance() {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    label($('theme'), light ? t.dark : t.light);
    label($('snow'), snow ? t.motionOff : t.motionOn);
    $('snow').setAttribute('aria-pressed', String(snow));
    document.querySelector('.flakes').hidden = !snow;
  }
  $('theme').onclick = () => { light = !light; appearance(); save(); };
  $('snow').onclick = () => { snow = !snow; appearance(); save(); };
  function flag(id) {
    return [...id.split('-')[1]].map(c => String.fromCodePoint(127397+c.charCodeAt(0))).join('');
  }
  for (const [id, lang, name] of regions) {
    const option = new Option(flag(id) + ' ' + name + ' (' + id.toUpperCase() + ')', id);
    option.dir='ltr';
    $('region').add(option);
  }
  const preferred = {pt:'pt-BR', en:'en-US', es:'es-ES', fr:'fr-FR', ja:'ja-JP', fa:'fa-IR', hi:'hi-IN'};
  for (const [lang, id] of Object.entries(preferred)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = id;
    button.dir = lang === 'fa' ? 'rtl' : 'ltr';
    button.dataset.language = lang;
    button.textContent = ui[lang].langLabel;
    const mark = document.createElement('span');
    mark.className = 'i';
    mark.setAttribute('aria-hidden','true');
    mark.textContent = '✓';
    button.append(mark);
    button.onclick = () => selectRegion(lang === language ? region[0] : id);
    $('choices').append(button);
  }
  function selectRegion(id) {
    region = regions.find(r => r[0] === id) || regions[0];
    translate();
    save();
    locale.close();
  }
  function translate() {
    language = region[1];
    t = ui[language];
    document.documentElement.lang = region[0];
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    $('current-lang').textContent = region[0].toUpperCase();
    $('region').value = region[0];
    all('[data-language]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    all('[data-t]').forEach(el => {el.textContent = t[el.dataset.t];});
    all('[data-label]').forEach(el => label(el,t[el.dataset.label]));
    label($('choose'),t.lang + ' · ' + region[2]);
    search.placeholder = t.search;
    search.setAttribute('aria-label',t.search);
    cards.forEach((el,i) => {
      el.querySelector('.summary').textContent = texts[language][i][0];
      const video = el.querySelector('.mini-video span');
      if (video) video.textContent = t.videos;
      label(el.querySelector('.details'), t.see + ' · ' + items[i].name);
    });
    appearance();
    render();
  }
  all('#choose,[data-lang-open]').forEach(el => el.onclick = () => locale.showModal());
  $('region').onchange = e => selectRegion(e.target.value);
  const normalized = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function render() {
    const words = normalized(search.value).split(/\s+/);
    let count = 0;
    $('cat-title').textContent = mode === 'all' ? t.catalog : t[mode];
    all('[data-mode]').forEach(a => {
      if (a.dataset.mode === mode) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    all('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter)));
    cards.forEach((card,i) => {
      const p = items[i], saved = favorites.has(p.id);
      const heart = card.querySelector('.heart');
      heart.setAttribute('aria-pressed', String(saved));
      label(heart, (saved ? t.unfav : t.fav) + ' · ' + p.name);
      const haystack = normalized([p.name, p.game, p.v, p.id, p.oldId, t[p.category], (p.publication || p.status === 'working') ? '' : t.postSoon, ...texts[language][i]].join(' '));
      card.hidden = (mode === 'videos' && !p.video) || (mode === 'saved' && !saved) ||
        (filter !== 'all' && p.category !== filter) || !words.every(w => haystack.includes(w));
      if (!card.hidden) count++;
    });
    $('count').textContent = String(count);
    $('saved-count').textContent = String(favorites.size);
    $('saved-count').hidden = !favorites.size;
    $('none').hidden = count !== 0;
    const emptySaved = mode === 'saved' && !favorites.size;
    $('empty-note').hidden = !emptySaved;
    $('reset').textContent = emptySaved ? t.back : t.clear;
  }
  all('[data-heart]').forEach(btn => btn.onclick = () => {
    const id = items[Number(btn.dataset.heart)].id;
    if (!favorites.delete(id)) favorites.add(id);
    render();
    save();
  });
  all('[data-filter]').forEach(btn => btn.onclick = () => {
    filter = btn.dataset.filter;
    render();
  });
  search.oninput = render;
  function updateHash(key) {
    if (location.hash !== '#'+key) {
      try { history.replaceState(null,'','#'+key); } catch {}
    }
  }
  function showMode(next, scroll=true) {
    mode = next;
    search.value = '';
    filter = 'all';
    render();
    if (scroll) {
      updateHash(modes[mode]);
      $('catalogo').scrollIntoView({block:'start'});
    }
  }
  const plain = e => !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && e.button === 0;
  all('[data-mode],#explore,.skip').forEach(el => el.onclick = e => {
    if (!plain(e)) return;
    e.preventDefault();
    showMode(el.dataset.mode || 'all');
    if (el.classList.contains('skip')) $('catalogo').focus({preventScroll:true});
  });
  $('reset').onclick = () => showMode(mode === 'saved' && !favorites.size ? 'all' : mode);
  function showProject(i) {
    const p = items[i], [summary,...bullets] = texts[language][i];
    opened = p;
    $('p-img').src = cards[i].querySelector('img').src;
    $('p-title').textContent = p.name;
    $('p-version').textContent = p.v;
    $('game').textContent = p.game;
    $('p-summary').textContent = summary;
    const sections = bullets.map(value => {
      if (language !== 'pt') {
        const li = document.createElement('li');
        li.textContent = value;
        return li;
      }
      const lines = value.split('\n');
      const section = document.createElement('section');
      section.className = 'description-section';
      if (lines.length === 1) {
        const note = document.createElement('p');
        note.textContent = value;
        section.append(note);
      } else {
        const heading = document.createElement('h3');
        heading.textContent = lines.shift();
        const list = document.createElement('ul');
        lines.forEach(line => {
          const li = document.createElement('li');
          li.textContent = line;
          list.append(li);
        });
        section.append(heading, list);
      }
      return section;
    });
    if (language === 'pt') $('p-list').replaceChildren(...sections);
    else {
      const list = document.createElement('ul');
      list.append(...sections);
      $('p-list').replaceChildren(list);
    }
    $('p-description-download').href = './' + p.descriptionFile;
    $('p-facts').hidden = language === 'pt';
    $('p-tip').hidden = language === 'pt';
    for (const [id,href] of [['p-game',p.link],['p-video',p.video],['p-post',p.publication]]) {
      const link = $(id);
      link.hidden = !href;
      if (href) link.href = href;
      else link.removeAttribute('href');
    }
    $('p-soon').hidden = Boolean(p.publication || p.status === 'working');
    $('feedback').hidden = true;
    updateHash(p.id);
    if (!project.open) project.showModal();
    project.scrollTop = 0;
  }
  all('[data-open]').forEach(a => a.onclick = e => {
    if (!plain(e)) return;
    e.preventDefault();
    showProject(Number(a.dataset.open));
  });
  all('[data-dismiss]').forEach(btn => btn.onclick = () => btn.closest('dialog').close());
  for (const box of [project,locale]) {
    box.onclick = e => {
      if (e.target !== box) return;
      const b = box.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) box.close();
    };
  }
  project.onclose = () => {
    if (opened && location.hash === '#'+opened.id) updateHash(modes[mode]);
    opened = null;
  };
  $('copy').onclick = async () => {
    if (!opened) return;
    const url = document.querySelector('link[rel=canonical]').href + '#' + opened.id;
    try {
      await navigator.clipboard.writeText(url);
      $('feedback').textContent = t.copied;
    } catch { $('feedback').textContent = url; }
    $('feedback').hidden = false;
  };
  function route() {
    const key = location.hash.slice(1);
    const i = items.findIndex(p => p.id === key || p.oldId === key);
    if (i >= 0) { showProject(i); return; }
    if (project.open) project.close();
    const next = Object.keys(modes).find(k => modes[k] === key);
    if (next) showMode(next);
    else if (key === 'inicio' || !key) showMode('all',false);
  }
  translate();
  window.addEventListener('hashchange', route);
  route();
})();
