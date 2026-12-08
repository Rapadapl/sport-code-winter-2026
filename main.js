// Обратный отсчёт до дня чемпионата: 26 декабря 2026 (UTC+10).
(function () {
  var target = new Date('2026-12-26T00:00:00+10:00').getTime();
  var fields = document.querySelectorAll('[data-cd]');
  var labels = document.querySelectorAll('[data-cd-label]');

  if (!fields.length) return;

  var forms = {
    days: ['день', 'дня', 'дней'],
    hours: ['час', 'часа', 'часов'],
    minutes: ['минута', 'минуты', 'минут'],
    seconds: ['секунда', 'секунды', 'секунд']
  };

  function plural(n, list) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return list[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return list[1];
    return list[2];
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  var shown = {};

  function flip(el) {
    el.classList.remove('count__num--flip');
    void el.offsetWidth;
    el.classList.add('count__num--flip');
  }

  function render() {
    var left = target - Date.now();
    if (left < 0) left = 0;

    var total = Math.floor(left / 1000);
    var values = {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60
    };

    for (var i = 0; i < fields.length; i++) {
      var key = fields[i].getAttribute('data-cd');
      var next = pad(values[key]);
      if (fields[i].textContent === next) continue;
      fields[i].textContent = next;
      // Переворот цифры как лист календаря — только при реальной смене.
      if (shown[key] !== undefined) flip(fields[i]);
      shown[key] = next;
    }

    for (var j = 0; j < labels.length; j++) {
      var name = labels[j].getAttribute('data-cd-label');
      labels[j].textContent = plural(values[name], forms[name]);
    }
  }

  render();
  setInterval(render, 1000);
})();

// Мобильное меню: открытие по кнопке, закрытие по ссылке, Escape и клику вне.
(function () {
  var top = document.querySelector('.top');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (!top || !toggle || !nav) return;

  function setOpen(open) {
    top.classList.toggle('top--open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  toggle.addEventListener('click', function () {
    setOpen(!top.classList.contains('top--open'));
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && top.classList.contains('top--open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (!top.classList.contains('top--open')) return;
    if (!top.contains(event.target)) setOpen(false);
  });
})();

// Фон героя слегка едет за мышью: сетка смещается на пару пикселей.
(function () {
  var panel = document.querySelector('.hero__panel');
  if (!panel) return;

  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches || calm.matches) return;

  var MAX_X = 16;
  var MAX_Y = 12;
  var targetX = 0;
  var targetY = 0;
  var currentX = 0;
  var currentY = 0;
  var frame = null;

  function apply() {
    var x = currentX.toFixed(2) + 'px';
    var y = currentY.toFixed(2) + 'px';
    panel.style.setProperty('--bg-x', x);
    panel.style.setProperty('--bg-y', y);
    // Стикеры уплывают от курсора; величину усиления задаёт их --depth.
    panel.style.setProperty('--shift-x', x);
    panel.style.setProperty('--shift-y', y);
  }

  function step() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    apply();

    if (Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05) {
      currentX = targetX;
      currentY = targetY;
      apply();
      frame = null;
      return;
    }

    frame = requestAnimationFrame(step);
  }

  function run() {
    if (!frame) frame = requestAnimationFrame(step);
  }

  panel.addEventListener('pointermove', function (event) {
    var rect = panel.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -2 * MAX_X;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -2 * MAX_Y;
    run();
  });

  panel.addEventListener('pointerleave', function () {
    targetX = 0;
    targetY = 0;
    run();
  });
})();
