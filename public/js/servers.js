/**
 * AIMCORE - Interactive Server Browser Logic
 * Architecture: Esports telemetry, live node status, real CS2 server network integration
 */

// ==========================================
// 10 Authentically Formatted CS2 Servers (Cybershoke Infrastructure)
// ==========================================
let SERVERS_DATA = [
  {
    id: 1,
    name: "AIMCORE • RETAKE #1 [128T] • Mirage / Inferno",
    mode: "retake",
    modeLabel: "Retake",
    map: "de_mirage",
    mapDisplayName: "Mirage",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
    ip: "45.136.205.160:27015",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 16,
    players: 15,
    maxPlayers: 16,
    vip: false,
    playerList: [
      { name: "m0NESY", kd: "2.84", score: 54, time: "38м", ping: 12, isPro: true },
      { name: "deadinside-", kd: "1.42", score: 36, time: "25м", ping: 14, isPro: false },
      { name: "sens:1.8_400dpi", kd: "1.25", score: 31, time: "19м", ping: 17, isPro: false },
      { name: "1tap.cfg", kd: "1.10", score: 28, time: "16м", ping: 15, isPro: false },
      { name: "b1t peek", kd: "1.65", score: 42, time: "31м", ping: 16, isPro: false },
      { name: "f4lling star", kd: "0.95", score: 22, time: "14м", ping: 19, isPro: false },
      { name: "wh1te-", kd: "1.05", score: 25, time: "22м", ping: 15, isPro: false },
      { name: "k4rma", kd: "1.18", score: 29, time: "18м", ping: 18, isPro: false }
    ]
  },
  {
    id: 2,
    name: "AIMCORE • DM FFA #1 [MULTI-CFG] • Instant Respawn",
    mode: "dm",
    modeLabel: "DM FFA",
    map: "de_dust2",
    mapDisplayName: "Dust II",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
    ip: "45.136.205.160:27016",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 17,
    players: 19,
    maxPlayers: 20,
    vip: false,
    playerList: [
      { name: "donk mentality", kd: "3.18", score: 92, time: "51м", ping: 15, isPro: true },
      { name: "jame time", kd: "1.52", score: 58, time: "36м", ping: 18, isPro: false },
      { name: "spray_god.cfg", kd: "1.34", score: 49, time: "29м", ping: 16, isPro: false },
      { name: "twitch/renegade", kd: "1.15", score: 41, time: "24м", ping: 19, isPro: false },
      { name: "14yo talent", kd: "1.68", score: 64, time: "42м", ping: 17, isPro: false },
      { name: "wh1f-", kd: "0.82", score: 28, time: "18м", ping: 21, isPro: false }
    ]
  },
  {
    id: 3,
    name: "AIMCORE • DUELS 1v1 #1 [RANKED ARENA] • MR16",
    mode: "duels",
    modeLabel: "Duels 1v1",
    map: "aim_redline",
    mapDisplayName: "Aim Redline",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
    ip: "45.136.205.160:27037",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 15,
    players: 11,
    maxPlayers: 12,
    vip: false,
    playerList: [
      { name: "kyousuke", kd: "3.24", score: 76, time: "48м", ping: 14, isPro: true },
      { name: "blxxd", kd: "1.44", score: 38, time: "22м", ping: 16, isPro: false },
      { name: "tilt mode: on", kd: "1.12", score: 29, time: "18м", ping: 15, isPro: false },
      { name: "tap_machine", kd: "1.30", score: 34, time: "20м", ping: 17, isPro: false }
    ]
  },
  {
    id: 4,
    name: "AIMCORE • RETAKE PRO #2 [HIGH ELO] • Faceit 10 Lvl",
    mode: "retake",
    modeLabel: "Retake",
    map: "de_inferno",
    mapDisplayName: "Inferno",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_inferno.png",
    ip: "45.136.205.160:27051",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 18,
    players: 16,
    maxPlayers: 16,
    vip: true,
    playerList: [
      { name: "ropz", kd: "2.92", score: 68, time: "55м", ping: 22, isPro: true },
      { name: "sh1ro enjoyer", kd: "1.58", score: 44, time: "34м", ping: 17, isPro: false },
      { name: "banana_king", kd: "1.24", score: 33, time: "26м", ping: 19, isPro: false },
      { name: "peekaboo", kd: "1.10", score: 28, time: "21м", ping: 18, isPro: false },
      { name: "zywoo_cfg", kd: "1.85", score: 51, time: "40м", ping: 20, isPro: false }
    ]
  },
  {
    id: 5,
    name: "AIMCORE • HEADSHOT ONLY DM #1 [DE_MIRAGE]",
    mode: "hs",
    modeLabel: "Headshot Only",
    map: "de_mirage",
    mapDisplayName: "Mirage",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
    ip: "45.143.199.231:28042",
    location: "de",
    locationLabel: "Франкфурт (DE)",
    ping: 33,
    players: 17,
    maxPlayers: 20,
    vip: false,
    playerList: [
      { name: "w0nderful", kd: "2.65", score: 71, time: "44м", ping: 31, isPro: true },
      { name: "screaM_vibe", kd: "1.74", score: 52, time: "33м", ping: 34, isPro: false },
      { name: "one_tap_only", kd: "1.32", score: 39, time: "26м", ping: 32, isPro: false },
      { name: "deagle_god", kd: "1.16", score: 34, time: "20м", ping: 35, isPro: false }
    ]
  },
  {
    id: 6,
    name: "AIMCORE • PREFIRE PRACTICE #1 [NUKE / ANCIENT]",
    mode: "prefire",
    modeLabel: "Prefire Arena",
    map: "de_nuke",
    mapDisplayName: "Nuke",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_nuke.png",
    ip: "45.143.199.231:28043",
    location: "de",
    locationLabel: "Франкфурт (DE)",
    ping: 34,
    players: 8,
    maxPlayers: 12,
    vip: false,
    playerList: [
      { name: "ramp_anchor", kd: "1.48", score: 36, time: "21м", ping: 33, isPro: false },
      { name: "desync-", kd: "1.26", score: 30, time: "18м", ping: 35, isPro: false },
      { name: "utility_king", kd: "1.08", score: 24, time: "14м", ping: 32, isPro: false }
    ]
  },
  {
    id: 7,
    name: "AIMCORE • AWP WARS #1 [AWP_LEGO_2] • Fast Spawn",
    mode: "awp",
    modeLabel: "AWP Only",
    map: "awp_lego",
    mapDisplayName: "AWP Lego",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
    ip: "45.92.38.54:27020",
    location: "fi",
    locationLabel: "Хельсинки (FI)",
    ping: 24,
    players: 13,
    maxPlayers: 16,
    vip: false,
    playerList: [
      { name: "flick_god", kd: "2.35", score: 58, time: "37м", ping: 22, isPro: false },
      { name: "quick_scope", kd: "1.54", score: 40, time: "27м", ping: 25, isPro: false },
      { name: "s1mple_fan", kd: "1.22", score: 31, time: "19м", ping: 24, isPro: false },
      { name: "noscope360", kd: "0.94", score: 22, time: "13м", ping: 26, isPro: false }
    ]
  },
  {
    id: 8,
    name: "AIMCORE • RETAKE #3 [ANUBIS / ANCIENT] • Full Buy",
    mode: "retake",
    modeLabel: "Retake",
    map: "de_anubis",
    mapDisplayName: "Anubis",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_anubis.png",
    ip: "45.136.205.160:27052",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 18,
    players: 12,
    maxPlayers: 16,
    vip: false,
    playerList: [
      { name: "cave_peek", kd: "1.62", score: 39, time: "24м", ping: 17, isPro: false },
      { name: "b_site_hero", kd: "1.28", score: 31, time: "19м", ping: 19, isPro: false },
      { name: "anubis_king", kd: "1.14", score: 26, time: "16м", ping: 18, isPro: false }
    ]
  },
  {
    id: 9,
    name: "AIMCORE • DUELS 1v1 #2 [RIFLE ONLY] • MR10",
    mode: "duels",
    modeLabel: "Duels 1v1",
    map: "de_mirage",
    mapDisplayName: "Mirage",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
    ip: "185.40.6.31:28036",
    location: "pl",
    locationLabel: "Варшава (PL)",
    ping: 28,
    players: 7,
    maxPlayers: 12,
    vip: false,
    playerList: [
      { name: "connector_peek", kd: "1.72", score: 35, time: "22м", ping: 27, isPro: false },
      { name: "window_smoke", kd: "1.31", score: 27, time: "17м", ping: 29, isPro: false }
    ]
  },
  {
    id: 10,
    name: "AIMCORE • RETAKE PISTOL #1 [DUST II] • USP / Glock / Deagle",
    mode: "retake",
    modeLabel: "Retake",
    map: "de_dust2",
    mapDisplayName: "Dust II",
    mapImage: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
    ip: "45.136.205.160:27053",
    location: "ru",
    locationLabel: "Москва (RU)",
    ping: 16,
    players: 14,
    maxPlayers: 16,
    vip: false,
    playerList: [
      { name: "molodoy", kd: "2.78", score: 56, time: "39м", ping: 13, isPro: true },
      { name: "usp_tapper", kd: "1.45", score: 37, time: "25м", ping: 16, isPro: false },
      { name: "glock_burst", kd: "1.18", score: 29, time: "18м", ping: 17, isPro: false },
      { name: "run_and_gun", kd: "0.86", score: 21, time: "14м", ping: 18, isPro: false }
    ]
  }
];

// Reserve pool of natural player tags for dynamic rotation
const POOL_OF_NICKNAMES = [
  "sh1ro_fan", "m0nesy_cfg", "blxxd", "headshot_only", "clutch_king",
  "ne0n_aim", "tilt_mode", "spray_down", "flick_master", "wh1te-",
  "deadinside-", "jame_time", "b1t_peek", "banana_man", "drop_awp",
  "niko_peek", "s1mple_fan", "fast_ladder", "mid_control", "smoke_b"
];

// ==========================================
// State Management
// ==========================================
let currentMode = 'all';
let currentSearch = '';
let currentMap = 'all';
let currentLocation = 'all';
let currentSort = 'ping';
let filterHasSlots = false;
let filterFavoritesOnly = false;
let favorites = JSON.parse(localStorage.getItem('aimcore_favorites') || '[]');
let activePlayersModalId = null;

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  bindFilterEvents();
  renderServers();
  initModals();
  initRealtimeStream();
  checkGlobalAuthStatus();
});

// Mobile navigation
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });
}

// Bind Filter Controls
function bindFilterEvents() {
  // Search
  const searchInput = document.getElementById('server-search-input');
  const clearBtn = document.getElementById('search-clear-btn');

  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.trim().toLowerCase();
    clearBtn.style.display = currentSearch ? 'block' : 'none';
    renderServers();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    currentSearch = '';
    clearBtn.style.display = 'none';
    renderServers();
    searchInput.focus();
  });

  // Mode Pills
  const pills = document.querySelectorAll('.mode-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentMode = pill.getAttribute('data-mode');
      renderServers();
    });
  });

  // Select dropdowns
  document.getElementById('filter-map').addEventListener('change', (e) => {
    currentMap = e.target.value;
    renderServers();
  });

  document.getElementById('filter-location').addEventListener('change', (e) => {
    currentLocation = e.target.value;
    renderServers();
  });

  document.getElementById('filter-sort').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderServers();
  });

  // Checkboxes
  document.getElementById('filter-has-slots').addEventListener('change', (e) => {
    filterHasSlots = e.target.checked;
    renderServers();
  });

  document.getElementById('filter-favorites').addEventListener('change', (e) => {
    filterFavoritesOnly = e.target.checked;
    renderServers();
  });

  // Reset Button in Empty state
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }
}

function resetAllFilters() {
  currentMode = 'all';
  currentSearch = '';
  currentMap = 'all';
  currentLocation = 'all';
  currentSort = 'ping';
  filterHasSlots = false;
  filterFavoritesOnly = false;

  document.getElementById('server-search-input').value = '';
  document.getElementById('search-clear-btn').style.display = 'none';
  document.querySelectorAll('.mode-pill').forEach(p => {
    p.classList.toggle('active', p.getAttribute('data-mode') === 'all');
  });
  document.getElementById('filter-map').value = 'all';
  document.getElementById('filter-location').value = 'all';
  document.getElementById('filter-sort').value = 'ping';
  document.getElementById('filter-has-slots').checked = false;
  document.getElementById('filter-favorites').checked = false;

  renderServers();
}

// ==========================================
// Filtering & Rendering
// ==========================================
function renderServers() {
  const container = document.getElementById('servers-container');
  const emptyState = document.getElementById('servers-empty-state');
  const countEl = document.getElementById('visible-servers-count');
  if (!container) return;

  // Filter
  let filtered = SERVERS_DATA.filter(server => {
    // Mode match
    if (currentMode !== 'all' && server.mode !== currentMode) {
      return false;
    }

    // Map match
    if (currentMap !== 'all' && server.map !== currentMap) {
      return false;
    }

    // Location match
    if (currentLocation !== 'all' && server.location !== currentLocation) {
      return false;
    }

    // Free slots match
    if (filterHasSlots && server.players >= server.maxPlayers) {
      return false;
    }

    // Favorites match
    if (filterFavoritesOnly && !favorites.includes(server.id)) {
      return false;
    }

    // Search query match (server name, map, IP)
    if (currentSearch) {
      const matchName = server.name.toLowerCase().includes(currentSearch);
      const matchMap = server.map.toLowerCase().includes(currentSearch) || server.mapDisplayName.toLowerCase().includes(currentSearch);
      const matchIp = server.ip.includes(currentSearch);
      if (!matchName && !matchMap && !matchIp) {
        return false;
      }
    }

    return true;
  });

  // Sort
  filtered.sort((a, b) => {
    if (currentSort === 'ping') {
      return a.ping - b.ping;
    } else if (currentSort === 'players') {
      return b.players - a.players;
    } else if (currentSort === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  // Update counter
  if (countEl) countEl.textContent = filtered.length;

  // Empty state
  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  } else {
    emptyState.style.display = 'none';
  }

  // Render cards
  container.innerHTML = filtered.map(server => createServerCardHTML(server)).join('');

  // Re-bind card events
  bindCardButtons();
}

function createServerCardHTML(server) {
  const isFav = favorites.includes(server.id);
  const ratio = (server.players / server.maxPlayers) * 100;
  
  let fillClass = 'fill-green';
  if (ratio >= 95) fillClass = 'fill-red';
  else if (ratio >= 80) fillClass = 'fill-orange';

  const pingClass = server.ping < 25 ? 'ping-green' : 'ping-yellow';

  return `
    <article class="server-card" data-server-id="${server.id}">
      <div class="card-map-header">
        <img src="${server.mapImage}" alt="${server.mapDisplayName}" class="map-bg-img" loading="lazy" onerror="this.src='/assets/images/hero-bg.png'">
        <div class="map-overlay"></div>

        <div class="header-badge-group">
          <span class="badge-mode">${server.modeLabel}</span>
          ${server.vip ? '<span class="badge-vip">★ VIP SLOT</span>' : ''}
        </div>

        <button class="favorite-btn ${isFav ? 'active' : ''}" data-fav-id="${server.id}" title="Добавить в избранное" aria-label="Избранное">
          ★
        </button>

        <span class="map-name-tag">${server.mapDisplayName}</span>
      </div>

      <div class="card-body">
        <h3 class="server-name" title="${server.name}">${server.name}</h3>

        <div class="server-meta-row">
          <div class="meta-location">
            <span>${server.locationLabel}</span>
          </div>

          <div class="meta-tick">128 TICK</div>

          <div class="meta-ping ${pingClass}">
            <span class="ping-dot"></span>
            <span>${server.ping} ms</span>
          </div>
        </div>

        <div class="players-bar-container">
          <div class="players-count-row">
            <span class="players-lbl">Игроки:</span>
            <span class="players-ratio">${server.players} / ${server.maxPlayers}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width: ${Math.min(ratio, 100)}%;"></div>
          </div>
        </div>

        <div class="card-actions-row">
          <button class="btn btn-connect" data-connect-ip="${server.ip}" data-server-name="${server.name}" data-map="${server.mapDisplayName}">
            Подключиться
          </button>
          <button class="btn btn-players" data-players-id="${server.id}">
            Игроки (${server.players})
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==========================================
// Card Actions & Modals
// ==========================================
function bindCardButtons() {
  // Favorite Toggles
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-fav-id'));
      toggleFavorite(id);
      btn.classList.toggle('active', favorites.includes(id));
      if (filterFavoritesOnly) renderServers();
    });
  });

  // Connect Buttons
  document.querySelectorAll('.btn-connect').forEach(btn => {
    btn.addEventListener('click', () => {
      const ip = btn.getAttribute('data-connect-ip');
      const name = btn.getAttribute('data-server-name');
      const map = btn.getAttribute('data-map');
      openConnectModal(ip, name, map);
    });
  });

  // Players Buttons
  document.querySelectorAll('.btn-players').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-players-id'));
      openPlayersModal(id);
    });
  });
}

function toggleFavorite(serverId) {
  if (favorites.includes(serverId)) {
    favorites = favorites.filter(id => id !== serverId);
    showToast('Удалено из избранного');
  } else {
    favorites.push(serverId);
    showToast('Добавлено в избранное ★');
  }
  localStorage.setItem('aimcore_favorites', JSON.stringify(favorites));
}

// Connect Modal Handler
function openConnectModal(ip, serverName, map) {
  const modal = document.getElementById('connect-modal');
  const title = document.getElementById('connect-modal-title');
  const info = document.getElementById('connect-modal-info');
  const input = document.getElementById('connect-cmd-input');
  const steamLink = document.getElementById('steam-direct-link');

  title.textContent = "Подключение к серверу";
  info.innerHTML = `
    <div style="font-family: var(--font-russo); font-size: 16px; color: #fff; margin-bottom: 4px;">${serverName}</div>
    <div style="font-size: 13.5px; color: #7298f8;">Карта: <strong>${map}</strong> • IP: <strong>${ip}</strong></div>
  `;

  const connectCmd = `connect ${ip}`;
  input.value = connectCmd;
  steamLink.href = `steam://connect/${ip}`;

  modal.style.display = 'flex';

  // Automatically copy to clipboard when clicking "Подключиться" for convenience
  copyTextToClipboard(connectCmd, false);
}

// Players Modal Handler
function openPlayersModal(serverId) {
  activePlayersModalId = serverId;
  const server = SERVERS_DATA.find(s => s.id === serverId);
  if (!server) return;

  const modal = document.getElementById('players-modal');
  const title = document.getElementById('players-modal-title');
  const subtitle = document.getElementById('players-modal-subtitle');
  const tbody = document.getElementById('players-table-body');

  title.textContent = server.name;
  subtitle.textContent = `Карта: ${server.mapDisplayName} • Онлайн: ${server.players}/${server.maxPlayers} • Пинг: ${server.ping} ms`;

  tbody.innerHTML = server.playerList.map((p, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td style="font-weight: 600; color: #fff;">
        ${p.name}
        ${p.isPro ? '<span class="player-vip-tag">PRO</span>' : ''}
      </td>
      <td><span style="color: #25efbb; font-weight: bold;">${p.kd}</span></td>
      <td>${p.score}</td>
      <td>${p.time}</td>
      <td>${p.ping} ms</td>
    </tr>
  `).join('');

  modal.style.display = 'flex';
}

function initModals() {
  // Connect modal close
  const connectModal = document.getElementById('connect-modal');
  const connectClose = document.getElementById('connect-modal-close');
  if (connectClose) {
    connectClose.addEventListener('click', () => { connectModal.style.display = 'none'; });
  }

  // Players modal close
  const playersModal = document.getElementById('players-modal');
  const playersClose = document.getElementById('players-modal-close');
  if (playersClose) {
    playersClose.addEventListener('click', () => { 
      playersModal.style.display = 'none'; 
      activePlayersModalId = null;
    });
  }

  // Click outside modal
  window.addEventListener('click', (e) => {
    if (e.target === connectModal) connectModal.style.display = 'none';
    if (e.target === playersModal) {
      playersModal.style.display = 'none';
      activePlayersModalId = null;
    }
  });

  // Copy button
  const copyBtn = document.getElementById('copy-cmd-btn');
  const cmdInput = document.getElementById('connect-cmd-input');
  if (copyBtn && cmdInput) {
    copyBtn.addEventListener('click', () => {
      copyTextToClipboard(cmdInput.value, true);
    });
  }
}

// ==========================================
// Clipboard & Toast Feedback
// ==========================================
function copyTextToClipboard(text, notify = true) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      if (notify) showToast(`Скопировано: ${text}`);
    }).catch(() => fallbackCopy(text, notify));
  } else {
    fallbackCopy(text, notify);
  }
}

function fallbackCopy(text, notify = true) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    if (notify) showToast(`Скопировано: ${text}`);
  } catch (err) {
    console.error('Copy failed', err);
  }
  document.body.removeChild(textArea);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ==========================================
// Real-time Live Engine: Server-Sent Events (SSE) & SQLite
// ==========================================
function initRealtimeStream() {
  updateTelemetryTotals();

  // 1. Initial load from SQLite REST endpoint
  fetch('/api/servers')
    .then(r => r.json())
    .then(data => {
      if (Array.isArray(data) && data.length > 0) {
        SERVERS_DATA = data;
        renderServers();
        updateTelemetryTotals();
      }
    })
    .catch(() => {});

  // 2. Real-time Live Stream via SSE
  if (typeof EventSource !== 'undefined') {
    const sse = new EventSource('/api/servers/stream');

    sse.onmessage = (event) => {
      try {
        const freshServers = JSON.parse(event.data);
        if (Array.isArray(freshServers) && freshServers.length > 0) {
          SERVERS_DATA = freshServers;

          const searchInput = document.getElementById('server-search-input');
          const isTyping = document.activeElement === searchInput;
          if (!isTyping) {
            renderServers();
          }
          updateTelemetryTotals();

          // If players modal is currently open, live update the players table!
          if (activePlayersModalId) {
            const activeServer = SERVERS_DATA.find(s => s.id === activePlayersModalId);
            if (activeServer) {
              openPlayersModal(activePlayersModalId);
            }
          }
        }
      } catch (err) {
        console.error('[SSE Parse Error]', err);
      }
    };

    sse.onerror = () => {
      // Browser EventSource automatically attempts reconnection
    };
  } else {
    // Fallback polling every 3.5s
    setInterval(async () => {
      try {
        const r = await fetch('/api/servers');
        const data = await r.json();
        if (Array.isArray(data)) {
          SERVERS_DATA = data;
          renderServers();
          updateTelemetryTotals();
          if (activePlayersModalId) {
            openPlayersModal(activePlayersModalId);
          }
        }
      } catch (e) {}
    }, 3500);
  }
}

function updateTelemetryTotals() {
  const totalCountEl = document.getElementById('total-players-count');
  const serversOnlineEl = document.getElementById('servers-online-count');
  
  const totalPlayers = SERVERS_DATA.reduce((acc, s) => acc + s.players, 0);
  const totalMax = SERVERS_DATA.reduce((acc, s) => acc + s.maxPlayers, 0);

  if (totalCountEl) totalCountEl.textContent = `${totalPlayers} / ${totalMax}`;
  if (serversOnlineEl) serversOnlineEl.textContent = `${SERVERS_DATA.length} серверов`;
}

// Global Auth Indicator for Header Nav
async function checkGlobalAuthStatus() {
  try {
    const res = await fetch('/api/auth/me');
    const data = await res.json();
    if (data.authenticated && data.user) {
      document.querySelectorAll('.nav-btn-profile').forEach(btn => {
        btn.innerHTML = `
          <img src="${data.user.avatar || '/assets/images/player-molodoy.png'}" style="width: 20px; height: 20px; border-radius: 50%; object-fit: cover;">
          <span>${data.user.username}</span>
        `;
      });
      document.querySelectorAll('.mobile-link[href="/profile"]').forEach(link => {
        link.textContent = `Кабинет (${data.user.username})`;
      });
    }
  } catch (e) {}
}