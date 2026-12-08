/* ============================================================
   ПАРТНЁРЫ — единственное место, где их нужно править.

   Добавить партнёра: скопировать объект в массив ниже и поменять
   logo, name, caption. Убрать: удалить объект (или поставить
   hidden: true — тогда он останется в файле, но не покажется).

   logo    — путь к картинке в assets/partners/ (svg, png, webp)
   name    — название для alt и для скринридеров
   caption — подпись под логотипом
   url     — ссылка (необязательно)
   hidden  — true, чтобы временно скрыть
   ============================================================ */

window.PARTNERS = [
  {
    logo: 'assets/partners/shkola21.svg',
    name: 'Школа 21',
    caption: '«Школа 21» — бесплатная школа цифровых технологий от Сбера',
    url: 'https://21-school.ru/'
  },
  {
    logo: 'assets/partners/altplus.svg',
    name: 'ALT+',
    caption: 'ALT+ — школы программирования, разработки игр и дизайна',
    url: 'https://alt-plus-school.ru'
  },
  {
    logo: 'assets/partners/codework.svg',
    name: 'CodeWork',
    caption: '«CodeWork» — клуб спортивного программирования',
    url: 'https://vk.ru/fefucodework'
  },
  {
    logo: 'assets/partners/kudryashka.webp',
    name: 'Студия груминга «Кудряшка»',
    caption: '«Кудряшка» — студия груминга',
    url: 'https://2gis.ru/khabarovsk/firm/70000001078921290'
  },
  {
    // Славда пока не в списке партнёров — договорённости ещё нет.
    logo: 'assets/partners/slavda.webp',
    name: 'Славда',
    caption: '«Славда» — российский бренд питьевой и минеральной воды',
    hidden: true
  },
  {
    logo: 'assets/partners/dzhetlag.webp',
    name: 'Джетлаг',
    caption: '«Джетлаг» — новое медиа с Камчатки',
    url: 'https://t.me/jetlag_kamchatka'
  },
  {
    logo: 'assets/partners/enigma.webp',
    name: 'Клуб игры в мафию «Энигма»',
    caption: '«Энигма» — клуб игры в мафию',
    url: 'https://vk.ru/enigmamafkhv'
  }
];

(function () {
  var list = document.querySelector('[data-partners]');
  if (!list || !window.PARTNERS) return;

  var html = window.PARTNERS.filter(function (p) {
    return !p.hidden;
  }).map(function (p) {
    var logo = '<img src="' + p.logo + '" alt="' + p.name + '" loading="lazy">';
    var caption = '<p class="partner__caption">' + p.caption + '</p>';
    var inner = '<div class="partner__logo">' + logo + '</div>' + caption;

    if (p.url) {
      return '<li class="partner"><a class="partner__link" href="' + p.url + '" target="_blank" rel="noopener">' + inner + '</a></li>';
    }
    return '<li class="partner">' + inner + '</li>';
  }).join('');

  list.innerHTML = html;
})();
