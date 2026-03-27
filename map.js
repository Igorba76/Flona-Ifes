/* ============================================================
   FLORA IFES — Mapa Interativo (Canvas + OSM tiles)
   Arquivo: map.js
   ============================================================ */

(function () {

  /* ──────────────────────────────────────────────────────────
     DADOS: Espécies
  ────────────────────────────────────────────────────────── */
  const ESPECIES = [
    { id:1,  nome:"Acerola",   sci:"Malpighia emarginata",   obs:"Azedas",          cor:"#e53935", emoji:"🍒" },
    { id:2,  nome:"Amora",     sci:"Morus nigra",            obs:"Maioria verde",    cor:"#6a1fa2", emoji:"🫐" },
    { id:3,  nome:"Banana",    sci:"Musa acuminata",         obs:"Sem cachos",       cor:"#f9a825", emoji:"🍌" },
    { id:4,  nome:"Caju",      sci:"Anacardium occidentale", obs:"Ainda pequeno",    cor:"#e65100", emoji:"🥭" },
    { id:5,  nome:"Carambola", sci:"Averrhoa carambola",     obs:"Bastante frutas",  cor:"#f57f17", emoji:"⭐" },
    { id:6,  nome:"Castanha",  sci:"Anacardium occidentale", obs:"Sem frutas",       cor:"#795548", emoji:"🌰" },
    { id:7,  nome:"Coco",      sci:"Cocos nucifera",         obs:"Bem maduros",      cor:"#2e7d32", emoji:"🥥" },
    { id:8,  nome:"Goiaba",    sci:"Psidium guajava",        obs:"Docinha",          cor:"#00897b", emoji:"🍃" },
    { id:9,  nome:"Jambo",     sci:"Syzygium malaccense",    obs:"Bem vermelhos",    cor:"#c62828", emoji:"🔴" },
    { id:10, nome:"Limão",     sci:"Citrus aurantiifolia",   obs:"Azedas",           cor:"#9e9d24", emoji:"🍋" },
    { id:11, nome:"Laranja",   sci:"Citrus sinensis",        obs:"Caídas no chão",   cor:"#ef6c00", emoji:"🍊" },
    { id:12, nome:"Manga",     sci:"Mangifera indica",       obs:"Sem frutas",       cor:"#ff8f00", emoji:"🥭" },
    { id:13, nome:"Mamão",     sci:"Carica papaya",          obs:"Em crescimento",   cor:"#f4511e", emoji:"🧡" },
    { id:14, nome:"Mexerica",  sci:"Citrus reticulata",      obs:"Frutas verdes",    cor:"#fb8c00", emoji:"🍊" },
    { id:15, nome:"Pitaya",    sci:"Hylocereus undatus",     obs:"Sem frutas",       cor:"#ad1457", emoji:"🐉" },
    { id:16, nome:"Pitanga",   sci:"Eugenia uniflora",       obs:"Sem frutas",       cor:"#b71c1c", emoji:"🍓" },
    { id:17, nome:"Cajazinho", sci:"Spondias mombin",        obs:"Pequenos frutos",  cor:"#a07800", emoji:"🟡" },
    { id:18, nome:"Uva",       sci:"Vitis vinifera",         obs:"Crescendo",        cor:"#6a1fa2", emoji:"🍇" },
  ];

  /* ──────────────────────────────────────────────────────────
     DADOS: Pontos georeferenciados (38 exemplares)
  ────────────────────────────────────────────────────────── */
  const PONTOS = [
    { esp:1,  local:"Atrás da biblioteca",  lat:-20.80362078, lng:-41.15463357 },
    { esp:1,  local:"Mineração",            lat:-20.80367981, lng:-41.15428172 },
    { esp:1,  local:"Atrás do bloco 5",     lat:-20.80287229, lng:-41.15416444 },
    { esp:1,  local:"Atrás do bloco 5",     lat:-20.80276898, lng:-41.15409677 },
    { esp:2,  local:"Mineração",            lat:-20.80376415, lng:-41.15408775 },
    { esp:3,  local:"Atrás do bloco 5",     lat:-20.80285753, lng:-41.15405392 },
    { esp:4,  local:"Lado da quadra",       lat:-20.80237048, lng:-41.15385093 },
    { esp:4,  local:"Estacionamento",       lat:-20.80233464, lng:-41.15497866 },
    { esp:5,  local:"Entrada do IFES",      lat:-20.80276687, lng:-41.15550869 },
    { esp:6,  local:"Estacionamento",       lat:-20.80221024, lng:-41.15489070 },
    { esp:6,  local:"Estacionamento",       lat:-20.80224569, lng:-41.15505760 },
    { esp:7,  local:"Entre Bloco 4/6",      lat:-20.80271205, lng:-41.15473958 },
    { esp:7,  local:"Mineração",            lat:-20.80364608, lng:-41.15447344 },
    { esp:8,  local:"Atrás da biblioteca",  lat:-20.80369246, lng:-41.15463357 },
    { esp:8,  local:"Atrás do bloco 5",     lat:-20.80278163, lng:-41.15409677 },
    { esp:8,  local:"Atrás do bloco 7",     lat:-20.80260241, lng:-41.15398851 },
    { esp:8,  local:"Lado da quadra",       lat:-20.80190241, lng:-41.15444863 },
    { esp:8,  local:"Atrás da quadra",      lat:-20.80203313, lng:-41.15390280 },
    { esp:9,  local:"Entre Bloco 5/7",      lat:-20.80271416, lng:-41.15435841 },
    { esp:9,  local:"Entre Bloco 4/6",      lat:-20.80272259, lng:-41.15459072 },
    { esp:10, local:"Lado da quadra",       lat:-20.80243795, lng:-41.15391183 },
    { esp:11, local:"Atrás da biblioteca",  lat:-20.80365012, lng:-41.15512389 },
    { esp:12, local:"Entre bloco 1/3",      lat:-20.80318206, lng:-41.15435386 },
    { esp:12, local:"Atrás da biblioteca",  lat:-20.80365544, lng:-41.15464404 },
    { esp:12, local:"Atrás do bloco 5",     lat:-20.80277605, lng:-41.15405230 },
    { esp:13, local:"Atrás da biblioteca",  lat:-20.80364480, lng:-41.15484129 },
    { esp:13, local:"Mineração",            lat:-20.80365544, lng:-41.15440697 },
    { esp:13, local:"Mineração",            lat:-20.80354374, lng:-41.15438231 },
    { esp:14, local:"Atrás da biblioteca",  lat:-20.80361998, lng:-41.15456439 },
    { esp:14, local:"Mineração",            lat:-20.80373700, lng:-41.15431972 },
    { esp:14, local:"Atrás do bloco 5",     lat:-20.80279378, lng:-41.15404092 },
    { esp:15, local:"Mineração",            lat:-20.80372916, lng:-41.15449099 },
    { esp:16, local:"Atrás da biblioteca",  lat:-20.80359544, lng:-41.15453079 },
    { esp:16, local:"Mineração",            lat:-20.80353431, lng:-41.15441950 },
    { esp:16, local:"Atrás do bloco 5",     lat:-20.80280948, lng:-41.15403664 },
    { esp:16, local:"Entrada do IFES",      lat:-20.80267680, lng:-41.15561873 },
    { esp:17, local:"Atrás da biblioteca",  lat:-20.80369059, lng:-41.15471445 },
    { esp:18, local:"Mineração",            lat:-20.80361903, lng:-41.15447363 },
  ];

  /* ──────────────────────────────────────────────────────────
     UTILITÁRIOS
  ────────────────────────────────────────────────────────── */
  const getEsp = id => ESPECIES.find(e => e.id === id);

  /* ──────────────────────────────────────────────────────────
     ELEMENTOS DO DOM
  ────────────────────────────────────────────────────────── */
  const canvas  = document.getElementById('map-canvas');
  const wrap    = document.getElementById('map-wrap');
  const tooltip = document.getElementById('map-tooltip');
  const ctx     = canvas.getContext('2d');

  /* ──────────────────────────────────────────────────────────
     CONFIGURAÇÃO DO MAPA
  ────────────────────────────────────────────────────────── */
  const TILE_SIZE = 256;
  let zoom = 18;
  const MIN_ZOOM = 15;
  const MAX_ZOOM = 20;

  // Centro calculado automaticamente pela média dos pontos
  const CENTER_LAT = PONTOS.reduce((s, p) => s + p.lat, 0) / PONTOS.length;
  const CENTER_LNG = PONTOS.reduce((s, p) => s + p.lng, 0) / PONTOS.length;

  // Offset atual do viewport (pixels)
  let offsetX = 0;
  let offsetY = 0;

  // Cache de imagens de tiles já carregadas
  const tileCache = {};

  /* ──────────────────────────────────────────────────────────
     PROJEÇÃO MERCATOR (lat/lng → pixel global)
  ────────────────────────────────────────────────────────── */
  function deg2rad(d) { return d * Math.PI / 180; }

  function latLngToGlobal(lat, lng, z) {
    const n    = Math.pow(2, z);
    const x    = (lng + 180) / 360 * n * TILE_SIZE;
    const latR = deg2rad(lat);
    const y    = (1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2 * n * TILE_SIZE;
    return { x, y };
  }

  function globalToCanvas(gx, gy) { return { x: gx + offsetX, y: gy + offsetY }; }

  /* ──────────────────────────────────────────────────────────
     REDIMENSIONAMENTO DO CANVAS
  ────────────────────────────────────────────────────────── */
  function resizeCanvas() {
    const rect   = wrap.getBoundingClientRect();
    canvas.width  = rect.width  || wrap.clientWidth  || 900;
    canvas.height = rect.height || wrap.clientHeight || 580;
  }

  function initCenter() {
    resizeCanvas();
    const g  = latLngToGlobal(CENTER_LAT, CENTER_LNG, zoom);
    offsetX  = canvas.width  / 2 - g.x;
    offsetY  = canvas.height / 2 - g.y;
  }

  /* ──────────────────────────────────────────────────────────
     CARREGAMENTO DE TILES OSM
  ────────────────────────────────────────────────────────── */
  function getTile(tx, ty, z, cb) {
    const key = `${z}/${tx}/${ty}`;

    if (tileCache[key]) {
      if (tileCache[key].complete) cb(tileCache[key]);
      else tileCache[key].addEventListener('load', () => cb(tileCache[key]));
      return;
    }

    const subdomains = ['a', 'b', 'c'];
    const s   = subdomains[(tx + ty) % 3];
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://${s}.tile.openstreetmap.org/${z}/${tx}/${ty}.png`;
    tileCache[key] = img;
    img.onload  = () => { render(); cb(img); };
    img.onerror = () => {};
  }

  /* ──────────────────────────────────────────────────────────
     RENDERIZAÇÃO PRINCIPAL
  ────────────────────────────────────────────────────────── */
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const n  = Math.pow(2, zoom);
    const x0 = Math.floor(-offsetX / TILE_SIZE);
    const y0 = Math.floor(-offsetY / TILE_SIZE);
    const x1 = Math.ceil((canvas.width  - offsetX) / TILE_SIZE);
    const y1 = Math.ceil((canvas.height - offsetY) / TILE_SIZE);

    for (let tx = x0; tx <= x1; tx++) {
      for (let ty = y0; ty <= y1; ty++) {
        const wtx = ((tx % n) + n) % n;
        const wty = ((ty % n) + n) % n;
        const px  = tx * TILE_SIZE + offsetX;
        const py  = ty * TILE_SIZE + offsetY;

        // Placeholder cinza enquanto tile carrega
        ctx.fillStyle = '#c8d8c8';
        ctx.fillRect(px, py, TILE_SIZE - 1, TILE_SIZE - 1);

        getTile(wtx, wty, zoom, img => {
          ctx.drawImage(img, px, py, TILE_SIZE, TILE_SIZE);
          drawMarkers();
        });
      }
    }
    drawMarkers();
  }

  /* ──────────────────────────────────────────────────────────
     MARCADORES (pins com emoji)
  ────────────────────────────────────────────────────────── */
  const PIN_R = 14; // raio do círculo do pin

  function drawMarkers() {
    PONTOS.forEach(ponto => {
      const esp = getEsp(ponto.esp);
      const g   = latLngToGlobal(ponto.lat, ponto.lng, zoom);
      const c   = globalToCanvas(g.x, g.y);

      ctx.save();
      ctx.shadowColor   = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur    = 6;
      ctx.shadowOffsetY = 3;

      // Círculo do pin
      ctx.beginPath();
      ctx.arc(c.x, c.y - PIN_R - 4, PIN_R, 0, Math.PI * 2);
      ctx.fillStyle   = esp.cor;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth   = 2;
      ctx.stroke();

      // Ponteiro triangular
      ctx.beginPath();
      ctx.moveTo(c.x - 5, c.y - PIN_R - 4 + PIN_R * 0.6);
      ctx.lineTo(c.x + 5, c.y - PIN_R - 4 + PIN_R * 0.6);
      ctx.lineTo(c.x,     c.y);
      ctx.closePath();
      ctx.fillStyle   = esp.cor;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      ctx.restore();

      // Emoji no centro do círculo
      ctx.font          = `${PIN_R}px "Segoe UI Emoji","Apple Color Emoji",sans-serif`;
      ctx.textAlign     = 'center';
      ctx.textBaseline  = 'middle';
      ctx.fillText(esp.emoji, c.x, c.y - PIN_R - 4);
    });
  }

  /* ──────────────────────────────────────────────────────────
     DETECÇÃO DE CLIQUE NOS MARCADORES
  ────────────────────────────────────────────────────────── */
  function hitTest(cx, cy) {
    for (let i = PONTOS.length - 1; i >= 0; i--) {
      const ponto = PONTOS[i];
      const g  = latLngToGlobal(ponto.lat, ponto.lng, zoom);
      const c  = globalToCanvas(g.x, g.y);
      const dx = cx - c.x;
      const dy = cy - (c.y - PIN_R - 4);
      if (dx * dx + dy * dy <= (PIN_R + 4) * (PIN_R + 4)) return ponto;
      if (Math.abs(dx) < 6 && cy > c.y - PIN_R * 0.4 && cy < c.y + 2) return ponto;
    }
    return null;
  }

  /* ──────────────────────────────────────────────────────────
     TOOLTIP
  ────────────────────────────────────────────────────────── */
  function showTooltip(ponto, canvasX, canvasY) {
    const esp = getEsp(ponto.esp);

    document.getElementById('tt-head').style.background = esp.cor;
    document.getElementById('tt-nome').textContent  = `${esp.emoji} ${esp.nome}`;
    document.getElementById('tt-sci').textContent   = esp.sci;
    document.getElementById('tt-obs').textContent   = esp.obs;
    document.getElementById('tt-local').textContent = ponto.local;
    document.getElementById('tt-coord').textContent = `${ponto.lat.toFixed(6)}, ${ponto.lng.toFixed(6)}`;

    tooltip.style.display = 'block';

    const wRect = wrap.getBoundingClientRect();
    let left = canvasX + 16;
    let top  = canvasY - 20;
    if (left + 270 > wRect.width)  left = canvasX - 280;
    if (top  + 160 > wRect.height) top  = canvasY - 150;
    tooltip.style.left = Math.max(0, left) + 'px';
    tooltip.style.top  = Math.max(0, top)  + 'px';
  }

  function hideTooltip() { tooltip.style.display = 'none'; }

  /* ──────────────────────────────────────────────────────────
     INTERAÇÕES: Mouse (drag + click)
  ────────────────────────────────────────────────────────── */
  let dragging  = false;
  let lastX     = 0;
  let lastY     = 0;
  let hasDragged = false;

  canvas.addEventListener('mousedown', e => {
    dragging   = true;
    hasDragged = false;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.abs(dx) + Math.abs(dy) > 3) hasDragged = true;
    offsetX += dx;
    offsetY += dy;
    lastX = e.clientX;
    lastY = e.clientY;
    render();
  });

  window.addEventListener('mouseup', () => { dragging = false; });

  canvas.addEventListener('click', e => {
    if (hasDragged) return;
    const rect = canvas.getBoundingClientRect();
    const cx   = (e.clientX - rect.left) * (canvas.width  / rect.width);
    const cy   = (e.clientY - rect.top)  * (canvas.height / rect.height);
    const hit  = hitTest(cx, cy);
    if (hit) showTooltip(hit, e.clientX - rect.left, e.clientY - rect.top);
    else     hideTooltip();
  });

  /* ──────────────────────────────────────────────────────────
     INTERAÇÕES: Touch (mobile)
  ────────────────────────────────────────────────────────── */
  let lastTouch = null;

  canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    hasDragged = false;
    lastTouch  = e.touches[0];
  }, { passive: false });

  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    const t  = e.touches[0];
    const dx = t.clientX - lastTouch.clientX;
    const dy = t.clientY - lastTouch.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 3) hasDragged = true;
    offsetX  += dx;
    offsetY  += dy;
    lastTouch = t;
    render();
  }, { passive: false });

  canvas.addEventListener('touchend', e => {
    if (!hasDragged && e.changedTouches.length) {
      const t    = e.changedTouches[0];
      const rect = canvas.getBoundingClientRect();
      const cx   = (t.clientX - rect.left) * (canvas.width  / rect.width);
      const cy   = (t.clientY - rect.top)  * (canvas.height / rect.height);
      const hit  = hitTest(cx, cy);
      if (hit) showTooltip(hit, t.clientX - rect.left, t.clientY - rect.top);
      else     hideTooltip();
    }
  });

  /* ──────────────────────────────────────────────────────────
     INTERAÇÕES: Zoom (scroll + botões)
  ────────────────────────────────────────────────────────── */
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const rect  = canvas.getBoundingClientRect();
    const cx    = (e.clientX - rect.left) * (canvas.width  / rect.width);
    const cy    = (e.clientY - rect.top)  * (canvas.height / rect.height);
    const oldZ  = zoom;
    zoom = e.deltaY < 0
      ? Math.min(zoom + 1, MAX_ZOOM)
      : Math.max(zoom - 1, MIN_ZOOM);
    if (zoom !== oldZ) {
      const scale = Math.pow(2, zoom - oldZ);
      offsetX = cx - (cx - offsetX) * scale;
      offsetY = cy - (cy - offsetY) * scale;
      hideTooltip();
      render();
    }
  }, { passive: false });

  function zoomAt(dir, cx, cy) {
    cx = cx || canvas.width  / 2;
    cy = cy || canvas.height / 2;
    const newZ = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom + dir));
    if (newZ === zoom) return;
    const scale = Math.pow(2, newZ - zoom);
    offsetX = cx - (cx - offsetX) * scale;
    offsetY = cy - (cy - offsetY) * scale;
    zoom = newZ;
    hideTooltip();
    render();
  }

  document.getElementById('btn-zoom-in') .addEventListener('click', () => zoomAt(+1));
  document.getElementById('btn-zoom-out').addEventListener('click', () => zoomAt(-1));
  document.getElementById('btn-reset')   .addEventListener('click', () => { initCenter(); render(); });

  /* ──────────────────────────────────────────────────────────
     RESIZE
  ────────────────────────────────────────────────────────── */
  window.addEventListener('resize', () => { resizeCanvas(); render(); });

  /* ──────────────────────────────────────────────────────────
     LEGENDA CLICÁVEL
  ────────────────────────────────────────────────────────── */
  function focusEsp(espId) {
    const pts = PONTOS.filter(p => p.esp === espId);
    if (!pts.length) return;
    const p = pts[0];
    const g = latLngToGlobal(p.lat, p.lng, zoom);
    offsetX = canvas.width  / 2 - g.x;
    offsetY = canvas.height / 2 - g.y;
    hideTooltip();
    render();
    setTimeout(() => showTooltip(p, canvas.width / 2 + 20, canvas.height / 2 - 10), 200);
  }

  const legendEl = document.getElementById('map-legend');

  ESPECIES.forEach(esp => {
    const count = PONTOS.filter(p => p.esp === esp.id).length;
    const div   = document.createElement('div');
    div.className = 'legend-item';
    div.innerHTML = `
      <div class="legend-dot" style="background:${esp.cor}"></div>
      <div style="flex:1">
        <span class="legend-name">${esp.emoji} ${esp.nome}</span>
        <span class="legend-sci">${esp.sci}</span>
      </div>
      <span class="legend-count">${count}</span>`;
    div.addEventListener('click', () => focusEsp(esp.id));
    legendEl.appendChild(div);
  });

  /* ──────────────────────────────────────────────────────────
     INICIALIZAÇÃO
  ────────────────────────────────────────────────────────── */
  initCenter();
  render();

})();
