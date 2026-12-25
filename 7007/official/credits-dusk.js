const desktop = window.matchMedia('(min-width: 1024px)');
const locale = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const originalTitle = document.title;
const originals = [...document.body.childNodes];

function localize() {
  document.body.replaceChildren(...originals);
  document.documentElement.lang = 'zh-CN';
  document.title = originalTitle;
  const full = document.querySelector('a[href*="media-credits.html"]');
  if (full) full.href = `https://hui.kz.ci/7007/media-credits.html?lang=${locale}`;
  document.body.querySelector('a').href = `./?lang=${locale}#top`;
  if (!desktop.matches) return;

  document.body.replaceChildren(...originals.map(node => node.cloneNode(true)));
  document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
  const back = document.body.querySelector('a');
  const title = document.querySelector('h1');
  const [zhTitle, enTitle] = [...title.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent.trim());
  back.textContent = locale === 'en' ? 'Back to YONDER' : '返回官网';
  back.href = `./?lang=${locale}#top`;
  title.textContent = locale === 'en' ? enTitle : zhTitle;
  document.title = `${title.textContent} — yonder.`;
  const subtitle = document.createElement('span');
  subtitle.className = 'credit-alternate';
  subtitle.lang = locale === 'en' ? 'zh-CN' : 'en';
  subtitle.textContent = locale === 'en' ? zhTitle : enTitle;
  title.after(subtitle);

  for (const heading of document.querySelectorAll('h2')) {
    const [zh, en] = heading.textContent.split(' / ');
    heading.textContent = locale === 'en' ? `${en} / ${zh}` : `${zh} / ${en}`;
  }
  if (locale === 'en') {
    const intro = subtitle.nextElementSibling;
    const [zh, en] = [...intro.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent);
    intro.replaceChildren(en, document.createElement('br'), zh);
    for (const paragraph of document.querySelectorAll('h2 + p')) {
      if (paragraph.children.length !== 1 || !paragraph.querySelector('br')) continue;
      const [first, separator, last] = paragraph.childNodes;
      if (first && last) paragraph.replaceChildren(last, separator, first);
    }
  }
  document.body.lastElementChild.classList.add('credits-meta');
}

desktop.addEventListener('change', localize);
// On smaller screens the original bilingual page stays in place.
localize();
