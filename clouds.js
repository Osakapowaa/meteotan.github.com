(function () {
  // ---------- Dessins des nuages (petits tableaux en SVG) ----------
  function sky(c1, c2, inner) {
    return '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img"><defs><linearGradient id="g' + c1.slice(1) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect width="200" height="120" fill="url(#g' + c1.slice(1) + ')"/>' + inner + '</svg>';
  }
  function puff(x, y, s, f, flat) {
    var o = '<g fill="' + f + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + 14 * s + '"/>' +
      '<circle cx="' + (x + 16 * s) + '" cy="' + (y - 10 * s) + '" r="' + 18 * s + '"/>' +
      '<circle cx="' + (x + 36 * s) + '" cy="' + (y - 2 * s) + '" r="' + 15 * s + '"/>' +
      '<circle cx="' + (x + 18 * s) + '" cy="' + (y + 4 * s) + '" r="' + 14 * s + '"/>';
    if (flat) o += '<rect x="' + (x - 14 * s) + '" y="' + (y + 4 * s) + '" width="' + 64 * s + '" height="' + 14 * s + '" fill="' + flat + '"/>';
    return o + '</g>';
  }
  function dots(x0, y0, cols, rows, dx, dy, r, f, op) {
    var o = '<g fill="' + f + '" opacity="' + op + '">';
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++)
      o += '<circle cx="' + (x0 + i * dx + (j % 2) * dx / 2) + '" cy="' + (y0 + j * dy) + '" r="' + r + '"/>';
    return o + '</g>';
  }
  function ground(col) { return '<path d="M0 108 Q60 98 120 106 T200 104 V120 H0Z" fill="' + col + '"/>'; }

  var ART = {
    cirrus: function () {
      var o = '';
      [[20, 40, 80, 20], [60, 60, 120, 35], [30, 85, 100, 70], [100, 30, 150, 15]].forEach(function (p) {
        o += '<path d="M' + p[0] + ' ' + p[1] + ' Q' + (p[0] + 40) + ' ' + (p[1] - 18) + ' ' + (p[0] + 90) + ' ' + (p[1] + 8) + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>' +
          '<path d="M' + (p[0] + 10) + ' ' + (p[1] + 8) + ' Q' + (p[0] + 50) + ' ' + (p[1] - 6) + ' ' + (p[0] + 100) + ' ' + (p[1] + 18) + '" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".7"/>';
      });
      return sky('#2f78d0', '#7fb8f0', o + ground('#5fb04a'));
    },
    cirrocumulus: function () {
      return sky('#2f78d0', '#8cc0f2', dots(15, 25, 8, 4, 22, 16, 5, '#fff', .95) + dots(22, 30, 8, 4, 22, 16, 2, '#fff', .6) + ground('#5fb04a'));
    },
    cirrostratus: function () {
      return sky('#5b94d6', '#c8def2', '<circle cx="100" cy="55" r="34" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="100" cy="55" r="46" fill="none" stroke="#ffd0d0" stroke-width="2" opacity=".5"/><circle cx="100" cy="55" r="14" fill="#fff6c0"/><rect y="10" width="200" height="90" fill="#fff" opacity=".45"/>' + ground('#78b55e'));
    },
    altocumulus: function () {
      var o = '';
      for (var j = 0; j < 3; j++) for (var i = 0; i < 4; i++) o += '<ellipse cx="' + (28 + i * 48 + (j % 2) * 16) + '" cy="' + (30 + j * 24) + '" rx="20" ry="9" fill="' + (j === 2 ? '#d5dae0' : '#fff') + '" opacity=".95"/>';
      return sky('#4a85cf', '#a9cdee', o + ground('#5fb04a'));
    },
    altostratus: function () {
      return sky('#6f8aa8', '#aab9c8', '<rect y="12" width="200" height="70" fill="#c3ccd6" opacity=".9"/><rect y="30" width="200" height="40" fill="#b3bdc9" opacity=".8"/><circle cx="110" cy="42" r="12" fill="#f4efd8" opacity=".7"/>' + ground('#6e9f5b'));
    },
    nimbostratus: function () {
      var o = '<rect y="5" width="200" height="60" fill="#5f6b78"/><rect y="25" width="200" height="40" fill="#4c5662"/>';
      for (var i = 0; i < 28; i++) { var x = 5 + i * 7.2, y = 70 + (i * 13 % 25); o += '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 4) + '" y2="' + (y + 12) + '" stroke="#9fd0ff" stroke-width="2" stroke-linecap="round"/>'; }
      return sky('#6c7a88', '#9aa8b5', o + ground('#4f7f48'));
    },
    cumulus: function () {
      return sky('#2f8ce6', '#b5e1ff', puff(30, 70, 1.3, '#fff') + puff(110, 45, 0.9, '#fff') + '<rect x="12" y="82" width="86" height="10" fill="#e6eef6"/>' + ground('#5fb04a'));
    },
    stratocumulus: function () {
      var o = '';
      for (var j = 0; j < 2; j++) for (var i = 0; i < 4; i++) o += '<ellipse cx="' + (25 + i * 50 + j * 20) + '" cy="' + (45 + j * 22) + '" rx="30" ry="14" fill="' + (j ? '#aab3bd' : '#cfd6dd') + '"/>';
      o += '<rect x="0" y="52" width="200" height="14" fill="#b9c1ca"/>';
      return sky('#7fa8d0', '#c3d4e4', o + ground('#6e9f5b'));
    },
    stratus: function () {
      return sky('#a9b4be', '#d3d9de', '<rect y="25" width="200" height="14" rx="7" fill="#e7eaed"/><rect y="45" width="200" height="16" rx="8" fill="#dde1e5"/><rect y="68" width="200" height="14" rx="7" fill="#e7eaed"/><rect y="86" width="200" height="10" rx="5" fill="#d3d8dd"/>' + ground('#6e9f5b'));
    },
    cumulonimbus: function () {
      return sky('#44556e', '#9fb2c8',
        '<path d="M70 95 L70 48 Q60 40 62 30 Q70 14 90 18 Q100 4 118 14 Q128 8 140 20 L178 24 Q196 30 170 38 Q150 36 130 44 L130 95Z" fill="#f2f4f7"/>' +
        '<path d="M40 100 Q40 80 70 78 L130 78 Q165 80 165 100Z" fill="#59657a"/>' +
        '<path d="M104 80 L92 98 L102 98 L90 116 L116 92 L106 92 L114 80Z" fill="#ffe34d"/>' + ground('#4f7f48'));
    }
  };

  // ---------- Fiches ----------
  var CLOUDS = [
    { k: 'cirrus', lvl: 'haut', name: 'Cirrus', nick: 'Les mèches de cheveux du ciel', alt: "plus de 6 000 m", look: "De fines mèches blanches, légères comme des plumes ou des cheveux.", made: "Ils sont faits de minuscules cristaux de glace, car il fait très froid là-haut.", weather: "Beau temps pour l'instant, mais attention : un changement de temps peut arriver dans un jour ou deux.", fun: "Le vent très fort d'en haut étire leurs cristaux en longues traînées." },
    { k: 'cirrocumulus', lvl: 'haut', name: 'Cirrocumulus', nick: 'Le ciel moutonné aux petits grains', alt: "plus de 6 000 m", look: "Plein de tout petits grains blancs alignés, comme des grains de riz ou des écailles de poisson.", made: "Des cristaux de glace et un peu de gouttelettes d'eau très froides.", weather: "Souvent un temps frais mais sec. Ils ne restent pas longtemps.", fun: "On dit parfois « ciel pommelé » ou « ciel de maquereau », comme les taches d'un poisson !" },
    { k: 'cirrostratus', lvl: 'haut', name: 'Cirrostratus', nick: 'Le voile de lait', alt: "plus de 6 000 m", look: "Un voile blanc très fin qui couvre le ciel. Le soleil brille encore à travers.", made: "Des cristaux de glace.", weather: "La pluie arrive peut-être dans la journée ou le lendemain.", fun: "Quand la lumière traverse ce voile de glace, elle fait un grand cercle lumineux autour du soleil : le halo !" },
    { k: 'altocumulus', lvl: 'moyen', name: 'Altocumulus', nick: 'Les moutons du ciel', alt: "2 000 à 6 000 m", look: "Des galets ou des petits moutons blancs et gris, en rangées.", made: "Surtout de petites gouttes d'eau.", weather: "Souvent il fait chaud et lourd le matin. Un orage peut arriver en fin de journée.", fun: "Cherche-les un matin d'été : ils sont parfois les signes d'un orage plus tard." },
    { k: 'altostratus', lvl: 'moyen', name: 'Altostratus', nick: 'Le grand drap gris', alt: "2 000 à 6 000 m", look: "Un grand drap gris-bleu. Le soleil devient pâle, comme derrière une vitre sale.", made: "Des gouttes d'eau et des cristaux de glace mélangés.", weather: "De la pluie ou de la neige peut arriver bientôt.", fun: "Contrairement aux cirrostratus, ils ne font pas de halo : le soleil est juste tout flou." },
    { k: 'nimbostratus', lvl: 'moyen', name: 'Nimbostratus', nick: 'Le nuage de pluie sans fin', alt: "de 600 à 5 000 m", look: "Une couche sombre, épaisse et sans forme qui cache le ciel entier.", made: "Plein de gouttes d'eau, très épais.", weather: "Il pleut ou il neige longtemps, doucement, parfois toute la journée.", fun: "« Nimbus » veut dire « pluie » en latin : c'est le nuage qui arrose les jardins." },
    { k: 'cumulus', lvl: 'bas', name: 'Cumulus', nick: 'Les nuages de dessin', alt: "moins de 2 000 m", look: "Des gros choux blancs et gonflés, avec le dessous plat. Ce sont les nuages que tout le monde dessine !", made: "De l'air chaud monte du sol, se refroidit, et la vapeur d'eau devient gouttelettes.", weather: "Beau temps ! Ils se forment en journée et disparaissent souvent le soir.", fun: "Un petit cumulus peut peser aussi lourd que plusieurs avions, mais il flotte quand même !" },
    { k: 'stratocumulus', lvl: 'bas', name: 'Stratocumulus', nick: 'Le tapis de galets gris', alt: "moins de 2 000 m", look: "De larges rouleaux gris et blancs serrés les uns contre les autres, avec des trous de bleu.", made: "Des gouttes d'eau.", weather: "Un ciel gris mais sans grosse pluie. Peut-être une petite bruine.", fun: "C'est le nuage le plus courant sur Terre : tu en vois souvent sans le savoir !" },
    { k: 'stratus', lvl: 'bas', name: 'Stratus', nick: 'Le brouillard qui flotte', alt: "tout près du sol", look: "Une couche grise et plate, sans aucun relief, comme un plafond.", made: "De très fines gouttes d'eau.", weather: "Un temps gris, humide, avec parfois de la bruine.", fun: "Un stratus qui touche le sol, c'est du brouillard ! Et sur une montagne, tu marches dedans." },
    { k: 'cumulonimbus', lvl: 'bas', name: 'Cumulonimbus', nick: 'Le géant des orages', alt: "du sol jusqu'à plus de 12 000 m", look: "Une énorme tour qui monte très haut, avec un sommet plat en forme d'enclume et un dessous noir.", made: "Des gouttes d'eau en bas, de la glace en haut, et des courants d'air très forts.", weather: "Gros orage : averses, éclairs, tonnerre, parfois de la grêle. Mets-toi à l'abri !", fun: "Il peut être plus haut que le mont Everest. C'est le seul nuage qui fait des éclairs." }
  ];
  var LEVELS = [
    { id: 'haut', t: '❄️ Tout en haut<br>+ de 6 km' },
    { id: 'moyen', t: '🌥️ Au milieu<br>2 à 6 km' },
    { id: 'bas', t: '🏠 En bas<br>– de 2 km' }
  ];

  var seen = {};
  try { seen = JSON.parse(localStorage.getItem('nuagesVus') || '{}'); } catch (e) { seen = {}; }
  function save() { try { localStorage.setItem('nuagesVus', JSON.stringify(seen)); } catch (e) {} }

  var skyEl = document.getElementById('sky'), card = document.getElementById('cloudCard'), journal = document.getElementById('journal');
  var curCloud = null;

  LEVELS.forEach(function (L) {
    var band = document.createElement('div'); band.className = 'band ' + L.id;
    band.innerHTML = '<div class="lvl">' + L.t + '</div>';
    CLOUDS.filter(function (c) { return c.lvl === L.id; }).forEach(function (c) {
      var b = document.createElement('button'); b.className = 'cbtn'; b.dataset.k = c.k;
      b.innerHTML = ART[c.k]() + '<span>' + c.name + '</span>';
      b.addEventListener('click', function () { showCloud(c.k); });
      band.appendChild(b);
    });
    skyEl.appendChild(band);
  });

  function showCloud(k) {
    var c = CLOUDS.filter(function (x) { return x.k === k; })[0];
    curCloud = c;
    document.querySelectorAll('.cbtn').forEach(function (b) { b.classList.toggle('sel', b.dataset.k === k); });
    card.innerHTML = '<div>' + ART[k]() + '</div><div><h3>' + c.name + '</h3><p class="nick">« ' + c.nick + ' »</p><dl>' +
      '<dt>👀 À quoi il ressemble</dt><dd>' + c.look + '</dd>' +
      '<dt>🧊 De quoi il est fait</dt><dd>' + c.made + '</dd>' +
      '<dt>📏 À quelle hauteur</dt><dd><span class="meter">' + c.alt + '</span></dd>' +
      '<dt>🌦️ Quel temps annonce-t-il ?</dt><dd>' + c.weather + '</dd></dl>' +
      '<p class="fun">💡 ' + c.fun + '</p><button class="seenbtn" id="seenBtn"></button></div>';
    var sb = document.getElementById('seenBtn');
    function paint() { sb.classList.toggle('on', !!seen[k]); sb.textContent = seen[k] ? '✅ Je l\'ai vu dans le ciel !' : '👀 Je l\'ai repéré dans le ciel'; }
    paint();
    sb.onclick = function () { seen[k] = !seen[k]; save(); paint(); paintSeen(); };
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function paintSeen() {
    document.querySelectorAll('.cbtn').forEach(function (b) { b.classList.toggle('seen', !!seen[b.dataset.k]); });
    var n = CLOUDS.filter(function (c) { return seen[c.k]; }).length;
    var msg = n === 0 ? "Sors dehors, lève la tête et coche les nuages que tu repères !" :
      n === CLOUDS.length ? "🏆 Incroyable, tu as vu les 10 nuages : tu es un maître des nuages !" : "Continue de chercher, bravo !";
    journal.innerHTML = '<b>📓 Mon carnet du chasseur de nuages : ' + n + ' / ' + CLOUDS.length + '</b><div class="bar"><i style="width:' + (100 * n / CLOUDS.length) + '%"></i></div>' + msg;
  }

  showCloud('cumulus');
  paintSeen();

  // ---------- Mots magiques ----------
  var WORDS = [
    ['Cirrus', "« boucle de cheveux » : les nuages fins et frisés tout en haut."],
    ['Cumulus', "« tas » : les nuages gonflés comme des choux."],
    ['Stratus', "« étendu » : les nuages plats qui s'étalent en couches."],
    ['Nimbus', "« pluie » : un nuage qui apporte la pluie."],
    ['Alto', "« haut » : un nuage à moyenne hauteur, au milieu du ciel."]
  ];
  var chips = document.getElementById('chips'), chipText = document.getElementById('chipText');
  WORDS.forEach(function (w) {
    var b = document.createElement('button'); b.textContent = w[0];
    b.onclick = function () {
      chips.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); chipText.textContent = '🔤 ' + w[0] + ' = ' + w[1];
    };
    chips.appendChild(b);
  });
  var extra = document.createElement('p');
  extra.innerHTML = '🧩 <b>À toi de jouer :</b> « cumulo-nimbus », ça veut donc dire un nuage gonflé comme un chou qui apporte la pluie !';
  chipText.parentNode.appendChild(extra);

  // ---------- Défi : reconnais le nuage ----------
  var box = document.getElementById('cquizBox'), qi = 0, score = 0, order = [];
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var TYPES = [
    { t: 'image', n: 6 }, { t: 'meteo', n: 4 }
  ];
  function newGame() {
    qi = 0; score = 0;
    var imgQ = shuffle(CLOUDS).slice(0, 6).map(function (c) { return { type: 'img', c: c }; });
    var wQ = shuffle(CLOUDS).slice(0, 4).map(function (c) { return { type: 'weather', c: c }; });
    order = shuffle(imgQ.concat(wQ));
    ask();
  }
  function options(c) {
    var others = shuffle(CLOUDS.filter(function (x) { return x !== c; })).slice(0, 2);
    return shuffle([c].concat(others));
  }
  function ask() {
    if (qi >= order.length) {
      var s = score >= 9 ? '🏆🌟🌟🌟' : score >= 6 ? '🌟🌟' : '🌟';
      box.innerHTML = '<p class="big">' + s + '<br>' + score + ' sur ' + order.length + '</p><p style="text-align:center">' +
        (score >= 9 ? 'Tu es un vrai chasseur de nuages !' : 'Retourne voir le guide et réessaie !') + '</p><p style="text-align:center"><button class="next" id="again2">Rejouer 🔄</button></p>';
      document.getElementById('again2').onclick = newGame;
      return;
    }
    var it = order[qi], opts = options(it.c);
    var html = '<p>Question ' + (qi + 1) + ' sur ' + order.length + '</p>';
    if (it.type === 'img') html += ART[it.c.k]() + '<div class="q">Comment s\'appelle ce nuage ?</div>';
    else html += '<div class="q">Quel nuage annonce ça : « ' + it.c.weather + ' » ?</div>';
    html += '<div class="answers"></div><div class="msg"></div>';
    box.innerHTML = html;
    var wrap = box.querySelector('.answers');
    opts.forEach(function (o) {
      var b = document.createElement('button'); b.className = 'a'; b.textContent = o.name;
      b.onclick = function () {
        wrap.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.textContent === it.c.name) x.classList.add('good'); });
        var msg = box.querySelector('.msg');
        if (o === it.c) { score++; msg.textContent = '🎉 Bravo ! ' + it.c.name + ' : ' + it.c.nick + '.'; }
        else { b.classList.add('bad'); msg.textContent = '😅 Non, c\'est ' + it.c.name + ' : ' + it.c.nick + '.'; }
        var n = document.createElement('button'); n.className = 'next'; n.textContent = qi === order.length - 1 ? 'Voir mon score' : 'Suivant ➡️';
        n.onclick = function () { qi++; ask(); };
        box.appendChild(n);
      };
      wrap.appendChild(b);
    });
  }
  newGame();
})();
