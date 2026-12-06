// Assemble the contact link in the browser to deter basic address scrapers.
(() => {
  const container = document.getElementById('email-contact');
  if (!container) return;

  const name = ['tingke', 'shen'].join('.');
  const domain = ['tuebingen', 'mpg', 'de'].join('.');
  const address = `${name}@${domain}`;
  const link = document.createElement('a');
  link.href = `mailto:${address}`;
  link.setAttribute('aria-label', `Email Kevin Shen: ${address}`);
  link.title = address;
  link.textContent = address;
  container.replaceChildren(link);
})();
