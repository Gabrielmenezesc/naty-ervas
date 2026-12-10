document.addEventListener('DOMContentLoaded', () => {
  const url = 'https://www.instagram.com/natyervas_saude_e_beleza/';
  const footer = document.querySelector('footer');
  if (footer) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Instagram: @natyervas_saude_e_beleza';
    footer.append(link);
  }
  const contact = document.querySelector('.contact-form');
  if (contact) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Acompanhe a NATYERVAS no Instagram';
    contact.before(link);
  }
});
