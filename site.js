(() => {
  const site = document.getElementById('site');
  const button = site?.querySelector('.language-switch');
  if (!button) return;

  const translations = [
    ['.site-header nav a[href="/about"]', '关于', 'About'],
    ['.site-header nav a[href="/publications"]', '论文', 'Publications'],
    ['[data-about-heading]', '关于我', 'About me'],
    ['[data-about-bio]', '我本科与研究生均就读于武汉大学新闻与传播学院。这里记录我的阅读、写作与研究。', 'I studied at the School of Journalism and Communication at Wuhan University as both an undergraduate and a graduate student. Here I share my reading, writing, and research.'],
    ['[data-publications-heading], [data-page="publications"] main h1', '论文', 'Publications'],
    ['[data-page="publications"] .empty-state', '暂无论文条目。', 'No publications listed yet.']
  ];

  function renderLanguage(language) {
    const english = language === 'en';
    document.documentElement.lang = english ? 'en' : 'zh-CN';
    for (const [selector, chinese, translation] of translations) {
      const element = site.querySelector(selector);
      if (element) element.textContent = english ? translation : chinese;
    }

    const navigation = site.querySelector('.site-header nav');
    navigation?.setAttribute('aria-label', english ? 'Main navigation' : '主导航');
    button.textContent = english ? '中文' : 'EN';
    button.lang = english ? 'zh-CN' : 'en';
    button.setAttribute('aria-label', english ? '切换为中文' : 'Switch to English');

    const titles = { about: ['关于', 'About'], publications: ['论文', 'Publications'] };
    const title = titles[site.dataset.page];
    if (title) document.title = title[english ? 1 : 0] + ' | LINZHEN SHE';
  }

  let language = 'zh';
  try {
    if (localStorage.getItem('site-language') === 'en') language = 'en';
  } catch {
    // Language switching still works when browser storage is unavailable.
  }
  renderLanguage(language);

  button.addEventListener('click', () => {
    language = language === 'en' ? 'zh' : 'en';
    renderLanguage(language);
    try {
      localStorage.setItem('site-language', language);
    } catch {
      // The current page has already been updated.
    }
  });
})();
