document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('language-toggle');
  if (!button) return;
  const labels = {
    home: '\u9996\u9875', resume: '\u7b80\u5386', projects: '\u9879\u76ee',
    dance: '\u821e\u8e48', blog: '\u535a\u5ba2', gallery: '\u6444\u5f71',
    contact: '\u8054\u7cfb', introduction: '\u7b80\u4ecb',
    'recently updated': '\u6700\u8fd1\u66f4\u65b0',
    'trending tags': '\u70ed\u95e8\u6807\u7b7e',
    education: '\u6559\u80b2\u80cc\u666f',
    research: '\u7814\u7a76',
    'research & environmental experience': '\u7814\u7a76\u4e0e\u73af\u5883\u7ecf\u5386',
    'selected projects': '\u7cbe\u9009\u9879\u76ee',
    presentations: '\u62a5\u544a',
    'presentations & publications': '\u62a5\u544a\u4e0e\u51fa\u7248\u7269',
    skills: '\u6280\u80fd',
    'work & service': '\u5de5\u4f5c\u4e0e\u670d\u52a1',
    'work, leadership & service': '\u5de5\u4f5c\u3001\u9886\u5bfc\u4e0e\u670d\u52a1',
    'certifications & recognition': '\u8bc1\u4e66\u4e0e\u8363\u8a89',
    cancel: '\u53d6\u6d88'
  };
  const selector = [
    '#sidebar .nav-item .nav-link > span', '#breadcrumb > span', '#breadcrumb a',
    '#topbar .page-header-title', 'main .dynamic-title', '.home-introduction h1',
    '.carousel-heading a', '.resume-page h2', '.resume-nav a',
    '#panel-wrapper .panel-heading', '#search-cancel'
  ].join(',');
  const translations = [];
  document.querySelectorAll(selector).forEach(element => {
    const parts = [...element.childNodes, ...(element.querySelector(':scope > .me-2')?.childNodes || [])];
    for (const node of parts) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const original = node.textContent;
      const key = original.trim().toLowerCase();
      if (Object.hasOwn(labels, key)) {
        translations.push({ node, original, translated: original.replace(original.trim(), labels[key]) });
      }
    }
  });

  let chinese = false;
  try { chinese = localStorage.getItem('interface-language') === 'zh-Hans'; } catch {}
  const label = button.querySelector('span');
  function render() {
    for (const { node, original, translated } of translations) {
      node.textContent = chinese ? translated : original;
      node.parentElement.lang = chinese ? 'zh-Hans' : 'en';
    }
    label.textContent = chinese ? 'English' : '\u4e2d\u6587';
    label.lang = chinese ? 'en' : 'zh-Hans';
    button.setAttribute('aria-label', chinese ? 'Switch interface to English' : 'Switch interface to Simplified Chinese');
    button.hidden = false;
  }
  button.addEventListener('click', () => {
    chinese = !chinese;
    try { localStorage.setItem('interface-language', chinese ? 'zh-Hans' : 'en'); } catch {}
    render();
  });
  render();
});
