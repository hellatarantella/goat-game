(function () {
  'use strict';

  // Ответы ведут к одной из пяти коз. Побеждает коза с наибольшим числом ответов,
  // ничья решается по последнему ответу. В каждом вопросе есть все пять коз,
  // поэтому при случайных ответах каждая выпадает в 20% случаев.
  var QUESTIONS = [
    {
      img: 'img/q1.webp', alt: 'Коза в колпаке рядом с часами, на часах 23:55',
      title: '31 декабря, 23:55. Где вы?',
      answers: [
        ['В сотый раз кричу милой Наде из «Иронии судьбы», что она <b>совершает ошибку</b> 💔', 'dom'],
        ['Объявляю, что увольняюсь, эмигрирую в Азию и становлюсь <b>криптобароном</b>', 'pet'],
        ['Ухожу в <b>отчаянный штопор</b> на балконе с просекко и клубникой 🍓', 'der'],
        ['На дежурстве, ем <b>оливье из лотка</b> рядом с портретом молодого Путина', 'bol'],
        ['Пересчитываю гостей и <b>котлеты</b>. Котлет больше, и это правильно', 'bab']
      ]
    },
    {
      img: 'img/q2.webp', alt: 'Козья голова крупным планом говорит «Доброе утро»',
      title: '1 января, 14:00. Вы открываете глаза и видите:',
      answers: [
        ['<b>Кота</b>. Животное смотрит на меня с осуждением и я его понимаю', 'dom'],
        ['Незнакомое, но очень <b>симпатичное лицо</b>. Оно говорит: «Доброе утро» 🙂', 'pet'],
        ['<b>Кастрюлю с холодцом</b> на балконе. Она стоит там с девяностых и переживёт всех', 'bab'],
        ['<b>Зеркало</b>. В нём кто-то деревянный со сломанным зубом и в короне из мишуры', 'der'],
        ['<b>Пожилого травматолога</b> с кусачками и молитвой ✂️', 'bol']
      ]
    },
    {
      img: 'img/q3.webp', alt: 'Два господина в колпаках и коза за праздничным столом',
      title: 'Кто вы за новогодним столом?',
      answers: [
        ['Я объявляю <b>конкурсы</b>. Призов нет, но всем очень весело и немного страшно', 'pet'],
        ['Рассказываю, что в 1987-м этот <b>стол ломился сильнее</b>. Никто не спорит', 'bab'],
        ['Я <b>Доктор Хаус</b> 🩺 этой вечеринки: всех ненавижу и диагноз ставлю по тостам', 'bol'],
        ['Я в <b>тапках-зайцах</b> и считаю, что это вечерний дресс-код', 'dom'],
        ['Загадываю <b>желание под куранты</b>. Все уже чокнулись, а я только на втором пункте', 'der']
      ]
    }
  ];

  var RESULTS = {
    bol: {
      img: 'img/bol.webp', alt: 'Медсёстры с козьими головами и скелет в праздничном колпаке',
      bg: '#2c5d7c', fg: '#fff', hlb: '#ff5530', hlc: '#fff', sb: '#e9ff3b', sc: '#111', stickerLeft: true,
      sticker: 'От души<br>поздрав-<br>ляем',
      title: 'Коза <span class="hl">больничная</span>', name: 'Коза больничная',
      text: 'Вы встречаете Новый год там, где нужнее: на дежурстве, на телефоне или у постели родственника с градусником. Вы знаете, что «чуть-чуть» — это строго по назначению, а «посижу немножко» — до утра. Пациенты дарят вам конфеты «Вдохновение», а коллеги Кроксы со стразами. От души поздравляем.'
    },
    bab: {
      img: 'img/bab.webp', alt: 'Бабушка с козьими рогами и бородой держит банку огурцов, рядом внучка',
      bg: '#e3b23c', fg: '#111', hlb: '#111', hlc: '#e3b23c', sb: '#ff5530', sc: '#fff',
      sticker: 'Нельзя<br>свистеть',
      title: '<span class="hl">Бабушкина</span> коза', name: 'Бабушкина коза',
      text: 'Вы знаете, как квасить капусту и почему дома нельзя свистеть. Внутри вас живёт бабушка, и она довольна. У вас всегда найдутся плед, вторые тапочки для гостей и банка огурцов на случай апокалипсиса.'
    },
    pet: {
      img: 'img/pet.webp', alt: 'Танцовщица стоит на спине козы в праздничном колпаке, в руке бенгальский огонь',
      bg: '#e8483a', fg: '#fff', hlb: '#111', hlc: '#e9ff3b', sb: '#e9ff3b', sc: '#111',
      sticker: 'Не тушится',
      title: 'Коза-<span class="hl">петарда</span>', name: 'Коза-петарда',
      text: 'Встречается везде, где есть музыка и барный стол, на который можно залезть. Не тушится ни огнетушителем, ни здравым смыслом, ни звонком участкового. Опасна для окружающих, но без неё все так и сидели бы под «Иронию судьбы».'
    },
    dom: {
      img: 'img/dom.webp', alt: 'Дама вяжет, сидя на лохматой козе, клубок укатился',
      bg: '#f29bb8', fg: '#111', hlb: '#111', hlc: '#f29bb8', sb: '#2347ff', sc: '#fff', stickerLeft: true,
      sticker: 'До старого Нового года',
      title: 'Коза <span class="hl">домашняя</span> обыкно&shy;венная', name: 'Коза домашняя обыкновенная',
      text: 'Ареал обитания: диван, плед и пять метров до холодильника. Лучшая вечеринка для вас та, на которую не надо выходить из дома. Вы умеете устроить уют из одной гирлянды и пластмассового пирожка, а гости, которые зашли на час, почему-то остаются до старого Нового года.'
    },
    der: {
      img: 'img/der.webp', alt: 'Дама в короне сидит боком на козе, вокруг салют',
      bg: '#e9ff3b', fg: '#111', hlb: '#111', hlc: '#e9ff3b', sb: '#ff5530', sc: '#fff',
      sticker: 'Драма — мой жанр',
      title: 'Коза-<span class="hl">дереза</span>', name: 'Коза-дереза',
      text: 'Та самая из сказки: «за три гроша куплена, полбока луплено». Вы всем рассказываете, что вас не кормили, не поили и не позвали на корпоратив, хотя вы там были и даже вели конкурсы. Драма — ваш жанр. Но любят вас больше всех: с вами всегда есть что обсудить.'
    }
  };

  var app = document.getElementById('app');
  var picks = [];

  function theme(t) {
    var s = app.style;
    s.setProperty('--bg', t.bg); s.setProperty('--fg', t.fg);
    s.setProperty('--hlb', t.hlb || '#e9ff3b'); s.setProperty('--hlc', t.hlc || '#111');
    s.setProperty('--sb', t.sb || '#e9ff3b'); s.setProperty('--sc', t.sc || '#111');
    document.documentElement.style.setProperty('--page', t.page || t.bg);
    document.documentElement.classList.toggle('is-home', !!t.home);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.bg;
  }
  function render(html, cls) {
    app.className = 'scr ' + (cls || '');
    app.innerHTML = html;
    window.scrollTo(0, 0);
    var f = app.querySelector('button'); if (f && cls !== 'cover') f.blur();
  }

  function home() {
    picks = [];
    theme({ bg: '#ffc6dc', page: '#f28bb5', fg: '#111', home: true });
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    render(
      '<a class="card c-test" href="#test" id="goTest">' +
        '<div class="cimg"><img src="img/cover.webp" alt="Господин с большой головой верхом на лохматой козе с горящими рогами"><div class="sticker">Год<br>огненной<br>козы</div></div>' +
        '<div class="ct"><h2 class="big">Тест: <span class="hl">Какая вы коза?</span></h2>' +
        '<p>2027-й — год Огненной козы. Проверим, имеете ли вы к этому отношение.</p>' +
        '<span class="btn">Пройти тест</span></div></a>' +
      '<div class="card c-fort">' +
        '<div class="cimg"><img src="img/fortune.webp" alt="Мудрец в тюрбане верхом на косматой козе, рядом магический шар с надписью 2027"></div>' +
        '<div class="ct"><h2 class="big">Предсказание: <span class="hl">что вас ждёт в 2027 году</span></h2>' +
        '<p>Огненная коза уже знает. Скоро расскажет и вам.</p>' +
        '<span class="btn off">Скоро</span></div></div>', 'home');
    document.getElementById('goTest').onclick = function (e) { e.preventDefault(); history.pushState(null, '', '#test'); cover(); };
  }

  function cover() {
    picks = [];
    theme({ bg: '#f0862c', fg: '#fff', hlb: '#e9ff3b', hlc: '#111' });
    render(
      '<img class="ph fade" src="img/cover.webp" alt="Господин с большой головой верхом на лохматой козе с горящими рогами, в руке бенгальский огонь">' +
      '<div class="sticker">Год<br>огненной<br>козы</div>' +
      '<div class="t pad"><h1 class="big">Тест: <span class="hl">Какая вы коза?</span></h1>' +
      '<p>2027-й — год Огненной козы. Проверим, имеете ли вы к этому отношение.</p>' +
      '<button class="btn" id="start">Начать</button>' +
      '<a class="back" href="./" id="toHome">← На главную</a></div>', 'cover');
    document.getElementById('toHome').onclick = function (e) { e.preventDefault(); home(); };
    document.getElementById('start').onclick = function () { question(0); };
  }

  function question(i) {
    var q = QUESTIONS[i];
    theme({ bg: '#e9ff3b', fg: '#111' });
    var prog = '';
    for (var k = 0; k < QUESTIONS.length; k++) prog += '<i' + (k <= i ? ' class="on"' : '') + '></i>';
    var ans = '';
    q.answers.forEach(function (a, n) { ans += '<button class="pill" data-n="' + n + '">' + a[0] + '</button>'; });
    render(
      '<img class="ph" src="' + q.img + '" alt="' + q.alt + '">' +
      '<div class="pad"><div class="prog" aria-label="Вопрос ' + (i + 1) + ' из ' + QUESTIONS.length + '">' + prog + '</div>' +
      '<h2 class="mid">' + q.title + '</h2><div class="ans">' + ans + '</div></div>', 'q');
    app.querySelectorAll('.pill').forEach(function (b) {
      b.onclick = function () {
        b.classList.add('on');
        app.querySelectorAll('.pill').forEach(function (x) { x.disabled = true; });
        picks[i] = q.answers[+b.dataset.n][1];
        setTimeout(function () { i + 1 < QUESTIONS.length ? question(i + 1) : result(winner(picks)); }, 280);
      };
    });
  }

  function winner(p) {
    var c = {}, max = 0, w = p[p.length - 1];
    p.forEach(function (k) { c[k] = (c[k] || 0) + 1; if (c[k] > max) max = c[k]; });
    p.forEach(function (k) { if (c[k] === max) w = k; }); // ничья → последний ответ
    return w;
  }

  function result(key) {
    var r = RESULTS[key];
    theme(r);
    if (history.replaceState) history.replaceState(null, '', '#' + key);
    render(
      '<img class="ph fade" src="' + r.img + '" alt="' + r.alt + '">' +
      '<div class="sticker' + (r.stickerLeft ? ' left' : '') + '">' + r.sticker + '</div>' +
      '<div class="t pad"><span class="tag">Вы</span>' +
      '<h2 class="big" style="margin-top:10px">' + r.title + '</h2><p>' + r.text + '</p>' +
      '<div class="row"><button class="btn" id="share">Поделиться</button>' +
      '<button class="btn light" id="again">Пройти ещё раз</button></div>' +
      '<div class="share" id="sharebox" hidden></div>' +
      '<a class="back" href="./" id="toHome">← На главную</a></div>', 'res');
    document.getElementById('toHome').onclick = function (e) { e.preventDefault(); home(); };
    document.getElementById('again').onclick = function () {
      if (history.replaceState) history.replaceState(null, '', '#test');
      cover();
    };
    document.getElementById('share').onclick = function () { share(r, key); };
  }

  function share(r, key) {
    var box = document.getElementById('sharebox');
    if (!box.hidden) { box.hidden = true; return; }
    var base = location.href.split('#')[0].replace(/index\.html$/, '');
    var url = base + 'r/' + key + '.html';
    var text = 'Я — ' + r.name + '. А вы какая коза?';
    var u = encodeURIComponent(url), t = encodeURIComponent(text);
    function copy(msg) {
      var s = text + ' ' + url;
      (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { toast(msg); },
        function () { prompt('Скопируйте ссылку:', s); });
    }
    var links = [
      ['ВКонтакте', 'https://vk.com/share.php?url=' + u + '&title=' + t],
      ['Telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
      ['MAX', 'https://max.ru/:share?text=' + t + '%20' + u]
    ];
    box.innerHTML = links.map(function (l) {
      return '<a class="sh" href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>';
    }).join('') + '<button class="sh" id="tdm">TDM</button><button class="sh" id="copy">Скопировать ссылку</button>';
    box.hidden = false;
    document.getElementById('copy').onclick = function () { copy('Ссылка скопирована'); };
    document.getElementById('tdm').onclick = function () { copy('Ссылка скопирована, вставьте её в TDM'); };
  }
  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 1800);
  }

  // Заранее подгружаем все картинки, чтобы вопросы и результаты открывались мгновенно
  window.addEventListener('load', function () {
    var srcs = QUESTIONS.map(function (q) { return q.img; });
    Object.keys(RESULTS).forEach(function (k) { srcs.push(RESULTS[k].img); });
    srcs.forEach(function (s) { var i = new Image(); i.decoding = 'async'; i.src = s; });
  });

  // Ссылка вида index.html#bab сразу открывает результат (удобно для проверки)
  function route() {
    var h = location.hash.slice(1);
    if (RESULTS[h]) result(h); else if (h === 'test') cover(); else home();
  }
  window.addEventListener('popstate', route);
  route();
})();
