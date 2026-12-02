import express from 'express';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import {
  initDatabase,
  getUser,
  upsertUser,
  updateUserPreferences,
  updateUserSubscription,
  createSession,
  getUserBySession,
  deleteSession,
  getAllServers,
  getServerPlayers,
  tickLiveServers,
  createSupportTicket
} from './db.js';

import {
  getSteamLoginUrl,
  verifySteamLogin,
  fetchSteamProfile
} from './steam-auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite schema and seed tables
initDatabase();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser middleware (Zero-dependency)
app.use((req, res, next) => {
  const cookieHeader = req.headers.cookie;
  req.cookies = {};
  if (cookieHeader) {
    cookieHeader.split(';').forEach(c => {
      const parts = c.trim().split('=');
      if (parts.length >= 2) {
        req.cookies[parts[0]] = decodeURIComponent(parts.slice(1).join('='));
      }
    });
  }

  // Attach authenticated user from SQLite session if token present
  const sessionToken = req.cookies.aimcore_session;
  req.user = getUserBySession(sessionToken);
  next();
});

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// Authentication Routes (Steam OpenID 2.0 & Demo)
// ==========================================

// 1. Redirect to Steam Community for authentication
app.get('/auth/steam', (req, res) => {
  const steamUrl = getSteamLoginUrl(req);
  res.redirect(steamUrl);
});

// 2. Steam callback return URL
app.get('/auth/steam/return', async (req, res) => {
  const verification = await verifySteamLogin(req.query);

  if (verification.valid && verification.steamId) {
    const profile = await fetchSteamProfile(verification.steamId);
    const user = upsertUser(profile);

    const sessionToken = crypto.randomBytes(32).toString('hex');
    createSession(sessionToken, user.steamid);

    res.cookie('aimcore_session', sessionToken, {
      path: '/',
      httpOnly: true,
      maxAge: 14 * 86400 * 1000
    });

    res.redirect('/profile?auth_success=1');
  } else {
    console.error('[Steam Auth Verification Failed]', verification.error);
    res.redirect('/profile?auth_error=1');
  }
});

// 3. Demo Instant Login (for local testing without Steam account)
app.post('/api/auth/demo', (req, res) => {
  const demoProfile = {
    steamid: '76561198829104128',
    username: 'aimcore_pro',
    avatar: '/assets/images/player-molodoy.png',
    avatar_full: '/assets/images/player-molodoy.png',
    profile_url: 'https://steamcommunity.com/profiles/76561198829104128',
    tier: 'FREE',
    faceit_level: 9,
    elo: 2140,
    hs_percent: 64.8,
    hours_played: 48,
    winrate: 68.2
  };

  const user = upsertUser(demoProfile);
  const sessionToken = crypto.randomBytes(32).toString('hex');
  createSession(sessionToken, user.steamid);

  res.cookie('aimcore_session', sessionToken, {
    path: '/',
    httpOnly: true,
    maxAge: 14 * 86400 * 1000
  });

  res.json({ success: true, user });
});

app.get('/auth/demo', (req, res) => {
  const demoProfile = {
    steamid: '76561198829104128',
    username: 'aimcore_pro',
    avatar: '/assets/images/player-molodoy.png',
    avatar_full: '/assets/images/player-molodoy.png',
    profile_url: 'https://steamcommunity.com/profiles/76561198829104128'
  };

  const user = upsertUser(demoProfile);
  const sessionToken = crypto.randomBytes(32).toString('hex');
  createSession(sessionToken, user.steamid);

  res.cookie('aimcore_session', sessionToken, {
    path: '/',
    httpOnly: true,
    maxAge: 14 * 86400 * 1000
  });

  res.redirect('/profile');
});

// 4. Current User Session Check
app.get('/api/auth/me', (req, res) => {
  if (req.user) {
    res.json({ authenticated: true, user: req.user });
  } else {
    res.json({ authenticated: false, user: null });
  }
});

// 5. Logout
app.post('/api/auth/logout', (req, res) => {
  const sessionToken = req.cookies.aimcore_session;
  if (sessionToken) {
    deleteSession(sessionToken);
  }
  res.clearCookie('aimcore_session', { path: '/' });
  res.json({ success: true });
});

// ==========================================
// User Profile Preferences & Subscription APIs
// ==========================================

app.post('/api/user/preferences', (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }

  const updatedUser = updateUserPreferences(req.user.steamid, req.body);
  res.json({ success: true, user: updatedUser });
});

app.post('/api/user/subscription', (req, res) => {
  const tier = req.body.tier || 'PREMIUM';
  if (req.user) {
    const updated = updateUserSubscription(req.user.steamid, tier);
    return res.json({ success: true, user: updated });
  }
  // Allow guest subscription simulation
  res.json({ success: true, tier });
});

// ==========================================
// Real-time Servers APIs & Server-Sent Events (SSE)
// ==========================================

// REST: Get all servers
app.get('/api/servers', (req, res) => {
  const servers = getAllServers();
  res.json(servers);
});

// REST: Get players on a specific server
app.get('/api/servers/:id/players', (req, res) => {
  const serverId = parseInt(req.params.id, 10);
  const players = getServerPlayers(serverId);
  res.json(players);
});

// Server-Sent Events (SSE) for Real-Time Live Server Telemetry
const sseClients = new Set();

app.get('/api/servers/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  // Send initial snapshot immediately
  const initialData = getAllServers();
  res.write(`data: ${JSON.stringify(initialData)}\n\n`);

  sseClients.add(res);

  req.on('close', () => {
    sseClients.delete(res);
  });
});

// Live Engine: Update server scores, pings and players every 3.5 seconds
setInterval(() => {
  const freshData = tickLiveServers();
  if (sseClients.size > 0) {
    const message = `data: ${JSON.stringify(freshData)}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(message);
      } catch (err) {
        sseClients.delete(client);
      }
    }
  }
}, 3500);

// ==========================================
// Support Tickets API
// ==========================================
app.post('/api/support/ticket', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Пожалуйста, заполните все обязательные поля' });
  }
  createSupportTicket({ name, email, subject, message });
  res.json({ success: true });
});

// ==========================================
// Page Routing
// ==========================================
app.get('/servers', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'servers.html'));
});

app.get('/premium', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'premium.html'));
});

app.get('/faq', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'faq.html'));
});

app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AIMCORE server running on http://localhost:${PORT}`);
  console.log(`SQLite database active at aimcore.db`);
});
