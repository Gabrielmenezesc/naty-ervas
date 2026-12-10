document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  if (!header) return;
  const instagram = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>';
  const whatsapp = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.85 9.85 0 0 0-8.52 14.8L2.1 22l5.34-1.4A9.94 9.94 0 1 0 12.04 2Zm0 17.99a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.17.83.85-3.09-.2-.32A8.12 8.12 0 1 1 12.04 20Zm4.45-6.08c-.24-.12-1.44-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.33.98 2.49c.12.16 1.69 2.58 4.1 3.62.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>';
  const cart = header.querySelector('.cart');
  header.innerHTML = '<div class="nav-inner"><a class="brand fruit-brand" href="index.html" aria-label="NATY ERVAS — início"><img src="assets/images/natyervas-frutas.png" alt="NATY ERVAS"></a><nav aria-label="Menu principal"><a href="index.html">Início</a><a href="mercado.html">Produtos</a><a href="contato.html">Contato</a></nav><div class="nav-actions"><a class="social-icon wa" href="https://wa.me/5561993699196" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">' + whatsapp + '</a><a class="social-icon ig" href="https://www.instagram.com/natyervas_saude_e_beleza/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">' + instagram + '</a></div></div>';
  if (cart) header.querySelector('.nav-actions').append(cart);
  const nav = header.querySelector('nav');
  nav.id = 'menu-principal';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-toggle';
  toggle.setAttribute('aria-label', 'Abrir menu');
  toggle.setAttribute('aria-controls', nav.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<span></span><span></span><span></span>';
  header.querySelector('.nav-actions').append(toggle);
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('click', event => { if (!header.contains(event.target)) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
  document.querySelector('.whatsapp')?.remove();
  const hero = document.querySelector('.hero');
  if (hero) {
    const location = document.createElement('section');
    location.className = 'home-location';
    location.innerHTML = '<div><span class="eyebrow">Venha nos visitar</span><h2>Estamos perto de você.</h2><p>Rua 62, Quadra 84 · Céu Azul, Valparaíso<br>Ao lado da Drogaria Atacadão dos Medicamentos.</p></div><div class="location-links"><a href="https://www.google.com/maps/search/?api=1&amp;query=Rua+62+Quadra+84+C%C3%A9u+Azul+Valpara%C3%ADso" target="_blank" rel="noopener noreferrer">Abrir no Google Maps ↗</a><a href="https://www.waze.com/ul?q=Rua%2062%20Quadra%2084%20C%C3%A9u%20Azul%20Valpara%C3%ADso&amp;navigate=yes" target="_blank" rel="noopener noreferrer">Abrir no Waze ↗</a></div>';
    hero.after(location);
  }
});
