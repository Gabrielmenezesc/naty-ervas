// Keep category controls and search working without embedding JSON in HTML attributes.
renderCatalog = function (target, allowed) {
  const search = document.querySelector('#search');
  const filters = document.querySelector('#filters');
  const grid = document.getElementById(target);
  const selected = products.filter(product => !allowed || allowed.includes(product.cat));
  const categories = ['Todos', ...new Set(selected.map(product => product.cat))];
  function draw() {
    if (filters) {
      filters.replaceChildren();
      categories.forEach(category => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter' + (active === category ? ' active' : '');
        button.textContent = category;
        button.addEventListener('click', () => { active = category; draw(); });
        filters.append(button);
      });
    }
    const term = (search?.value || '').trim().toLocaleLowerCase('pt-BR');
    const list = selected.filter(product => (active === 'Todos' || product.cat === active) && product.name.toLocaleLowerCase('pt-BR').includes(term));
    grid.innerHTML = list.map(product => `<article class="product"><a href="produto.html?id=${encodeURIComponent(product.id)}" style="text-decoration:none"><div class="visual" aria-label="Imagem ilustrativa de ${product.name}">${product.visual}</div><h3>${product.name}</h3></a><small>${product.cat} · por ${product.unit}</small><div class="row"><b class="price">${br(product.price)}</b><button class="add" onclick="add('${product.id}')" aria-label="Adicionar ${product.name}">+</button></div></article>`).join('') || '<p>Nada encontrado. Tente outro termo.</p>';
  }
  if (search) search.oninput = draw;
  draw();
};
