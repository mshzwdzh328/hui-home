const en = new URLSearchParams(location.search).get('lang') === 'en';
const locale = en ? 'en' : 'zh';
document.documentElement.lang = en ? 'en' : 'zh-CN';
document.title = (en ? 'Film & font credits' : '影像与字体署名') + ' — yonder.';
document.querySelector('.return-label').textContent = en ? 'Back to YONDER' : '返回官网';
document.querySelector('.back').href = './?lang=' + locale + '#top';
document.querySelector('a[href*="media-credits.html"]').search = '?lang=' + locale;

// Put the chosen language first in reading order, including screen readers.
for (const pair of document.querySelectorAll('.pair')) {
  if (en) pair.prepend(pair.lastElementChild);
  pair.lastElementChild.classList.add('alternate');
}
