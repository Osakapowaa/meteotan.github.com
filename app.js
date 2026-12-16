(function () {
  var W = 900, H = 450;
  var cv = document.getElementById('scene');
  var ctx = cv.getContext('2d');

  var WEATHERS = {
    soleil: { label: '☀️ Soleil', sky: ['#4fb3ff', '#bfe9ff'], sun: 1, clouds: 1, cloudCol: 255, temp: 28,
      title: '☀️ Le soleil',
      how: "Le soleil est une énorme étoile. Sa lumière chauffe la Terre et fait briller le ciel bleu.",
      fun: "La lumière du soleil met environ 8 minutes pour arriver jusqu'à nous !",
      wear: "Une casquette, de la crème solaire et une bouteille d'eau." },
    nuages: { label: '☁️ Nuages', sky: ['#8fb6d9', '#d9e6f2'], sun: 0.35, clouds: 7, cloudCol: 245, temp: 16,
      title: '☁️ Les nuages',
      how: "Un nuage, c'est plein de minuscules gouttes d'eau ou de petits cristaux de glace qui flottent dans le ciel.",
      fun: "Un gros nuage peut peser autant que 100 éléphants !",
      wear: "Une petite veste légère, au cas où." },
    pluie: { label: '🌧️ Pluie', sky: ['#5d6d7e', '#9fb0bf'], clouds: 8, cloudCol: 150, rain: 260, temp: 11,
      title: '🌧️ La pluie',
      how: "Les gouttes d'eau dans le nuage deviennent grosses et lourdes. Alors elles tombent : il pleut !",
      fun: "Une goutte de pluie tombe à environ 20 km/h.",
      wear: "Un imperméable, des bottes en caoutchouc et un parapluie. Splash dans les flaques !" },
    orage: { label: '⚡ Orage', sky: ['#2b2f45', '#5a5f7a'], clouds: 8, cloudCol: 85, rain: 340, lightning: 1, temp: 18,
      title: '⚡ L\'orage',
      how: "Dans un gros nuage noir, la glace et l'eau se frottent et fabriquent de l'électricité. L'éclair part d'un coup, et le tonnerre est le bruit qu'il fait.",
      fun: "Compte les secondes entre l'éclair et le tonnerre : 3 secondes = environ 1 km !",
      wear: "Reste bien à l'abri dans la maison, loin des arbres et des fenêtres." },
    neige: { label: '❄️ Neige', sky: ['#9bb5d1', '#e8f1fa'], clouds: 6, cloudCol: 225, snow: 170, ground: 1, temp: -3,
      title: '❄️ La neige',
      how: "Quand il fait très froid dans le nuage, l'eau gèle en petits cristaux. Ils s'accrochent entre eux et forment des flocons.",
      fun: "Chaque flocon a une forme d'étoile, et il n'y en a pas deux pareils !",
      wear: "Un bonnet, une écharpe, des gants et un gros manteau. On fait un bonhomme de neige ?" },
    vent: { label: '💨 Vent', sky: ['#6ec6f5', '#d5f1ff'], sun: 0.4, clouds: 5, cloudCol: 255, wind: 1, temp: 14,
      title: '💨 Le vent',
      how: "Quand l'air chaud monte, l'air froid arrive pour prendre sa place. Cet air qui bouge, c'est le vent !",
      fun: "Dans une tempête, le vent peut souffler à plus de 100 km/h.",
      wear: "Un coupe-vent bien fermé... et sors ton cerf-volant !" },
    brouillard: { label: '🌫️ Brouillard', sky: ['#b8c2c9', '#e6eaed'], fog: 1, clouds: 2, cloudCol: 235, temp: 8,
      title: '🌫️ Le brouillard',
      how: "Le brouillard, c'est un nuage posé par terre ! Il se forme quand l'air frais touche le sol.",
      fun: "Dans le brouillard épais, on ne voit pas plus loin que 50 mètres.",
      wear: "Un manteau chaud et des vêtements clairs pour être bien vu." },
    arc: { label: '🌈 Arc-en-ciel', sky: ['#7cc8ff', '#e3f6ff'], sun: 0.8, clouds: 3, cloudCol: 250, rain: 70, rainbow: 1, temp: 19,
      title: '🌈 L\'arc-en-ciel',
      how: "Quand le soleil brille pendant qu'il pleut, la lumière traverse les gouttes et se sépare en 7 couleurs.",
      fun: "Les couleurs : rouge, orange, jaune, vert, bleu, indigo et violet. Toujours dans le même ordre !",
      wear: "Une veste de pluie, et ouvre grand les yeux pour le chercher !" }
  };
  var ORDER = ['soleil', 'nuages', 'pluie', 'orage', 'neige', 'vent', 'brouillard', 'arc'];
  var cur = null, cfg = null;

  var drops = [], flakes = [], clouds = [], splashes = [], bolt = null, flash = 0, boltTimer = 100, t = 0, extras = [];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function setWeather(key) {
    cur = key; cfg = WEATHERS[key];
    var btns = document.querySelectorAll('#buttons button');
    btns.forEach(function (b) { b.classList.toggle('on', b.dataset.k === key); });
    document.getElementById('infoTitle').textContent = cfg.title;
    document.getElementById('infoHow').textContent = cfg.how;
    document.getElementById('infoFun').textContent = cfg.fun;
    document.getElementById('infoWear').textContent = cfg.wear;
    document.getElementById('slider').value = cfg.temp;
    updateTemp(cfg.temp);
    drops = []; flakes = []; splashes = []; extras = []; bolt = null; flash = 0;
    var n = cfg.rain || 0;
    for (var i = 0; i < n; i++) drops.push(newDrop(true));
    for (i = 0; i < (cfg.snow || 0); i++) flakes.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(2, 5), s: rnd(0.6, 1.6), p: rnd(0, 6) });
    clouds = [];
    for (i = 0; i < cfg.clouds; i++) clouds.push({ x: rnd(-100, W), y: rnd(20, cfg.rain || cfg.snow ? 120 : 200), s: rnd(0.8, 1.6), v: rnd(0.15, 0.5) * (cfg.wind ? 5 : 1) });
    if (cfg.wind) for (i = 0; i < 14; i++) extras.push({ x: rnd(0, W), y: rnd(150, 400), l: rnd(40, 100), v: rnd(6, 12) });
  }

  function newDrop(init) {
    return { x: rnd(-50, W + 50), y: init ? rnd(0, H) : rnd(-40, 0), v: rnd(9, 15), l: rnd(10, 20) };
  }

  function updateTemp(v) {
    v = +v;
    document.getElementById('tempVal').textContent = v;
    document.getElementById('tempIcon').textContent = v <= 0 ? '🥶' : v < 12 ? '🧥' : v < 25 ? '🙂' : '🥵';
    var txt;
    if (v <= -5) txt = "🥶 Brrr ! Il gèle, la neige et la glace restent dehors.";
    else if (v <= 0) txt = "❄️ Ça gèle : l'eau devient de la glace !";
    else if (v < 10) txt = "🧣 Il fait froid : bonnet et écharpe !";
    else if (v < 18) txt = "🧥 Il fait frais : prends un pull.";
    else if (v < 26) txt = "😎 Il fait bon : un t-shirt suffit.";
    else if (v < 33) txt = "🍦 Il fait chaud : une glace, vite !";
    else txt = "🥵 Canicule ! Bois beaucoup d'eau et reste à l'ombre.";
    document.getElementById('sliderText').textContent = txt;
  }

  function cloud(x, y, s, col) {
    ctx.fillStyle = 'rgb(' + col + ',' + col + ',' + Math.min(255, col + 8) + ')';
    ctx.beginPath();
    ctx.arc(x, y, 30 * s, 0, 7);
    ctx.arc(x + 32 * s, y - 14 * s, 38 * s, 0, 7);
    ctx.arc(x + 72 * s, y, 32 * s, 0, 7);
    ctx.arc(x + 36 * s, y + 10 * s, 32 * s, 0, 7);
    ctx.fill();
  }

  function drawSun(strength) {
    var x = 750, y = 90, pulse = Math.sin(t / 30) * 4;
    ctx.save();
    ctx.globalAlpha = strength;
    var g = ctx.createRadialGradient(x, y, 20, x, y, 130 + pulse);
    g.addColorStop(0, 'rgba(255,240,150,.8)'); g.addColorStop(1, 'rgba(255,240,150,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 150, y - 150, 300, 300);
    ctx.translate(x, y); ctx.rotate(t / 200);
    ctx.strokeStyle = '#ffc400'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (var i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath(); ctx.moveTo(56, 0); ctx.lineTo(80 + pulse, 0); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = strength;
    ctx.fillStyle = '#ffd93b'; ctx.beginPath(); ctx.arc(x, y, 46, 0, 7); ctx.fill();
    ctx.fillStyle = '#7a4b00'; ctx.beginPath(); ctx.arc(x - 15, y - 8, 4, 0, 7); ctx.arc(x + 15, y - 8, 4, 0, 7); ctx.fill();
    ctx.strokeStyle = '#7a4b00'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y + 4, 18, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
  }

  function drawRainbow() {
    var cols = ['#ff3b3b', '#ff9f1c', '#ffe14d', '#4cd137', '#3aa8ff', '#4b3fd6', '#a14bd6'];
    ctx.save(); ctx.globalAlpha = 0.7 + Math.sin(t / 40) * 0.1; ctx.lineWidth = 12;
    for (var i = 0; i < cols.length; i++) {
      ctx.strokeStyle = cols[i];
      ctx.beginPath(); ctx.arc(330, 420, 300 - i * 12, Math.PI, 0); ctx.stroke();
    }
    ctx.restore();
  }

  function drawGround() {
    ctx.fillStyle = cfg.ground ? '#f6fbff' : cur === 'neige' ? '#fff' : '#6cc04a';
    ctx.beginPath(); ctx.moveTo(0, H);
    ctx.lineTo(0, 400);
    ctx.quadraticCurveTo(220, 370, 450, 400);
    ctx.quadraticCurveTo(700, 430, W, 390);
    ctx.lineTo(W, H); ctx.fill();
    // petite maison
    ctx.fillStyle = '#e8a87c'; ctx.fillRect(90, 340, 80, 60);
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(80, 342); ctx.lineTo(130, 300); ctx.lineTo(180, 342); ctx.fill();
    ctx.fillStyle = '#7f5539'; ctx.fillRect(120, 368, 20, 32);
    ctx.fillStyle = (cur === 'orage' || cur === 'pluie') ? '#ffe680' : '#bfe6ff'; ctx.fillRect(98, 352, 16, 16); ctx.fillRect(146, 352, 16, 16);
    if (cfg.ground) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(78, 344); ctx.lineTo(130, 300); ctx.lineTo(182, 344); ctx.lineTo(170, 346); ctx.lineTo(130, 312); ctx.lineTo(90, 346); ctx.fill(); }
    // arbre
    var sway = cfg.wind ? Math.sin(t / 10) * 10 : 0;
    ctx.fillStyle = '#7f5539'; ctx.fillRect(680, 330, 16, 70);
    ctx.fillStyle = cfg.ground ? '#eaf4fb' : '#2e8b3d';
    ctx.beginPath(); ctx.arc(688 + sway * 0.6, 315, 42, 0, 7); ctx.arc(660 + sway, 335, 30, 0, 7); ctx.arc(716 + sway, 335, 30, 0, 7); ctx.fill();
    if (cur === 'neige') { // bonhomme de neige
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#9bb5d1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(450, 395, 28, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(450, 357, 20, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(444, 354, 2.5, 0, 7); ctx.arc(456, 354, 2.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#ff7f11'; ctx.beginPath(); ctx.moveTo(450, 358); ctx.lineTo(468, 362); ctx.lineTo(450, 365); ctx.fill();
    }
    if (cur === 'vent') { // cerf-volant
      var kx = 450 + Math.sin(t / 25) * 40, ky = 120 + Math.cos(t / 30) * 20;
      ctx.strokeStyle = '#444'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(300, 395); ctx.quadraticCurveTo(380, 330, kx, ky + 30); ctx.stroke();
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(Math.sin(t / 25) * 0.3);
      ctx.fillStyle = '#e63946'; ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(25, 0); ctx.lineTo(0, 35); ctx.lineTo(-25, 0); ctx.fill();
      ctx.fillStyle = '#ffd93b'; ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(25, 0); ctx.lineTo(0, 0); ctx.fill();
      ctx.restore();
    }
  }

  function makeBolt() {
    var pts = [], x = rnd(250, 650), y = 90;
    pts.push([x, y]);
    while (y < 395) { y += rnd(25, 45); x += rnd(-30, 30); pts.push([x, y]); }
    bolt = { pts: pts, life: 14 };
    flash = 1;
  }

  function frame() {
    t++;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, cfg.sky[0]); g.addColorStop(1, cfg.sky[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    if (cfg.sun) drawSun(cfg.sun);
    if (cfg.rainbow) drawRainbow();
    drawGround();

    // nuages
    clouds.forEach(function (c) {
      c.x += c.v; if (c.x > W + 60) c.x = -160;
      cloud(c.x, c.y, c.s, cfg.cloudCol);
    });

    // pluie
    ctx.strokeStyle = 'rgba(40,90,170,.75)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    var slant = cfg.wind ? 6 : 2;
    drops.forEach(function (d, i) {
      d.y += d.v; d.x -= slant * 0.3;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - slant * 0.3 * 1.2, d.y - d.l); ctx.stroke();
      if (d.y > 395 + Math.random() * 40) {
        if (Math.random() < 0.35) splashes.push({ x: d.x, y: 395 + Math.random() * 35, r: 1 });
        drops[i] = newDrop(false);
      }
    });
    ctx.lineWidth = 1.5;
    splashes = splashes.filter(function (s) {
      s.r += 0.6; ctx.strokeStyle = 'rgba(255,255,255,' + (1 - s.r / 9) + ')';
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r, s.r / 2.5, 0, 0, 7); ctx.stroke();
      return s.r < 9;
    });

    // neige
    ctx.fillStyle = '#fff';
    flakes.forEach(function (f) {
      f.y += f.s; f.x += Math.sin(t / 30 + f.p) * 0.6;
      if (f.y > H) { f.y = -5; f.x = rnd(0, W); }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    });

    // vent
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
    extras.forEach(function (e) {
      e.x += e.v; if (e.x > W + 100) { e.x = -120; e.y = rnd(150, 400); }
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.bezierCurveTo(e.x + e.l * 0.3, e.y - 14, e.x + e.l * 0.6, e.y + 14, e.x + e.l, e.y); ctx.stroke();
    });

    // orage
    if (cfg.lightning) {
      boltTimer--;
      if (boltTimer <= 0) { makeBolt(); boltTimer = rnd(90, 220); }
    }
    if (bolt) {
      ctx.strokeStyle = '#fffbe0'; ctx.lineWidth = 6; ctx.shadowColor = '#fff27a'; ctx.shadowBlur = 25; ctx.lineJoin = 'round';
      ctx.beginPath(); bolt.pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      ctx.shadowBlur = 0;
      if (--bolt.life <= 0) bolt = null;
    }
    if (flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (flash * 0.6) + ')'; ctx.fillRect(0, 0, W, H); flash -= 0.07; }

    // brouillard
    if (cfg.fog) {
      for (var i = 0; i < 4; i++) {
        var fy = 180 + i * 70, fx = ((t * (0.3 + i * 0.1)) % (W + 400)) - 200;
        var fg = ctx.createLinearGradient(0, fy - 60, 0, fy + 60);
        fg.addColorStop(0, 'rgba(235,238,240,0)'); fg.addColorStop(.5, 'rgba(235,238,240,.7)'); fg.addColorStop(1, 'rgba(235,238,240,0)');
        ctx.fillStyle = fg; ctx.fillRect(fx - 200, fy - 60, W + 400, 120);
      }
    }
    requestAnimationFrame(frame);
  }

  // Interactions : toucher la scène
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    document.getElementById('hint').style.display = 'none';
    if (cfg.lightning) { makeBolt(); bolt.pts[0][0] = x; return; }
    if (cfg.snow) { for (var i = 0; i < 25; i++) flakes.push({ x: x + rnd(-30, 30), y: y + rnd(-20, 20), r: rnd(2, 5), s: rnd(0.8, 2), p: rnd(0, 6) }); if (flakes.length > 400) flakes.splice(0, 25); return; }
    if (cfg.rain) { for (i = 0; i < 20; i++) drops.push({ x: x + rnd(-40, 40), y: y - rnd(0, 40), v: rnd(9, 15), l: rnd(10, 20) }); if (drops.length > 600) drops.splice(0, 20); return; }
    if (cfg.wind) { for (i = 0; i < 6; i++) extras.push({ x: x - 100, y: y + rnd(-40, 40), l: rnd(40, 100), v: rnd(8, 14) }); return; }
    clouds.push({ x: x - 50, y: y, s: rnd(0.8, 1.3), v: rnd(0.2, 0.6) }); if (clouds.length > 12) clouds.shift();
  });

  // Boutons
  var nav = document.getElementById('buttons');
  ORDER.forEach(function (k) {
    var b = document.createElement('button');
    b.textContent = WEATHERS[k].label; b.dataset.k = k;
    b.addEventListener('click', function () { setWeather(k); });
    nav.appendChild(b);
  });

  document.getElementById('slider').addEventListener('input', function (e) { updateTemp(e.target.value); });

  // Quiz
  var QUIZ = [
    { q: "Que fait tomber un nuage de pluie ?", a: ["Des gouttes d'eau", "Du sable", "Des bonbons"], c: 0 },
    { q: "Qu'est-ce qu'on entend après un éclair ?", a: ["Le tonnerre", "Le vent", "Une chanson"], c: 0 },
    { q: "Combien de couleurs a l'arc-en-ciel ?", a: ["3", "7", "12"], c: 1 },
    { q: "La neige, c'est de l'eau...", a: ["Brûlante", "Gelée", "Sucrée"], c: 1 },
    { q: "Le brouillard, c'est comme...", a: ["Un nuage posé par terre", "De la fumée de volcan", "De la poussière"], c: 0 },
    { q: "Quel objet sert à mesurer la température ?", a: ["Une règle", "Un thermomètre", "Une horloge"], c: 1 },
    { q: "Que fait le vent ?", a: ["Il pousse les nuages", "Il fabrique la neige", "Il éteint le soleil"], c: 0 },
    { q: "Que met-on quand il pleut ?", a: ["Un maillot de bain", "Un imperméable", "Des lunettes de ski"], c: 1 }
  ];
  var qi = 0, score = 0, box = document.getElementById('quizBox');

  function showQ() {
    if (qi >= QUIZ.length) {
      var stars = score >= 7 ? '🏆🌟🌟🌟' : score >= 5 ? '🌟🌟' : '🌟';
      box.innerHTML = '<p class="big">' + stars + '<br>Tu as ' + score + ' sur ' + QUIZ.length + ' !</p><p style="text-align:center">' +
        (score >= 7 ? 'Bravo, tu es un vrai météorologue !' : 'Bien joué ! Relis les fiches et réessaie.') + '</p><p style="text-align:center"><button class="next" id="again">Rejouer 🔄</button></p>';
      document.getElementById('again').onclick = function () { qi = 0; score = 0; showQ(); };
      return;
    }
    var it = QUIZ[qi];
    box.innerHTML = '<p>Question ' + (qi + 1) + ' sur ' + QUIZ.length + '</p><div class="q"></div><div class="answers"></div><div class="msg"></div>';
    box.querySelector('.q').textContent = it.q;
    var wrap = box.querySelector('.answers');
    it.a.forEach(function (txt, i) {
      var b = document.createElement('button'); b.className = 'a'; b.textContent = txt;
      b.onclick = function () {
        wrap.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        var msg = box.querySelector('.msg');
        if (i === it.c) { score++; b.classList.add('good'); msg.textContent = '🎉 Bravo, c\'est correct !'; }
        else { b.classList.add('bad'); wrap.children[it.c].classList.add('good'); msg.textContent = '😅 Presque ! La bonne réponse est en vert.'; }
        var n = document.createElement('button'); n.className = 'next'; n.textContent = qi === QUIZ.length - 1 ? 'Voir mon score' : 'Suivant ➡️';
        n.onclick = function () { qi++; showQ(); };
        box.appendChild(n);
      };
      wrap.appendChild(b);
    });
  }

  setWeather('soleil');
  showQ();
  frame();
})();
