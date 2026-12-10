document.getElementById('email-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = `Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\n\n${data.get('mensagem')}`;
  window.location.href = `mailto:natyervas@gmail.com?subject=${encodeURIComponent(data.get('assunto'))}&body=${encodeURIComponent(body)}`;
});
