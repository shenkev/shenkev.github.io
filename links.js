// Apply to rendered Markdown links as well as profile links.
document.querySelectorAll('a[href]').forEach((link) => {
  const url = new URL(link.href, document.baseURI);
  if (['http:', 'https:'].includes(url.protocol) && url.origin !== location.origin) {
    link.target = '_blank';
    link.relList.add('noopener', 'noreferrer');
  }
});
