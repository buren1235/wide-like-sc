// Широкий вид только на страницах лайков
setInterval(() => {
  const on = location.pathname.endsWith('/likes');
  document.documentElement.classList.toggle('sc-wide', on);
  if (!on) return;
  // Растягиваем и узкий серый блок в центре (около 1115 px)
  for (const el of document.querySelectorAll('body div')) {
    if (el.offsetWidth > 1000 && el.offsetWidth < 1300 && innerWidth > 1400 && !el.closest('.header, .playControls')) {
      el.classList.add('sc-wide-box');
    }
  }
  // Растягиваем все блоки, внутри которых лежит сетка
  let box = document.querySelector('.l-content ul.badgeList, .l-content ul.soundBadgeList, .l-content .badgeList > ul');
  while ((box = box?.parentElement) && box !== document.body) box.classList.add('sc-wide-box');
}, 300);

(() => {
  // Убираем всё сразу, как только страница перестала быть лайками
  const leave = () => {
    if (location.pathname.endsWith('/likes')) return;
    document.documentElement.classList.remove('sc-wide');
    document.querySelectorAll('.sc-wide-box').forEach(n => n.classList.remove('sc-wide-box'));
  };
  new MutationObserver(leave).observe(document.body, { childList: true, subtree: true });
  addEventListener('popstate', leave);
  document.addEventListener('click', () => setTimeout(leave, 100), true);
})();
