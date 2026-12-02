/**
 * Steam OpenID 2.0 Authentication Provider
 * Pure Vanilla Node.js - Zero external npm dependencies.
 * Conforms to Valve Steam OpenID specifications.
 */

const STEAM_OPENID_URL = 'https://steamcommunity.com/openid/login';

/**
 * Generate official Steam OpenID 2.0 authentication URL
 */
export function getSteamLoginUrl(req) {
  const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.get('host');
  const returnTo = `${protocol}://${host}/auth/steam/return`;
  const realm = `${protocol}://${host}/`;

  const params = new URLSearchParams({
    'openid.ns': 'http://specs.openid.net/auth/2.0',
    'openid.mode': 'checkid_setup',
    'openid.return_to': returnTo,
    'openid.realm': realm,
    'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
    'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select'
  });

  return `${STEAM_OPENID_URL}?${params.toString()}`;
}

/**
 * Verify Steam callback signature directly with Valve servers
 */
export function verifySteamLogin(query) {
  return new Promise(async (resolve) => {
    try {
      if (!query || query['openid.mode'] !== 'id_res') {
        return resolve({ valid: false, error: 'Invalid OpenID mode' });
      }

      const claimedId = query['openid.claimed_id'] || '';
      const match = claimedId.match(/^https:\/\/steamcommunity\.com\/openid\/id\/(\d+)$/);
      if (!match) {
        return resolve({ valid: false, error: 'Invalid Steam claimed_id' });
      }
      const steamId = match[1];

      // Build verification payload
      const verifyParams = new URLSearchParams();
      for (const [key, value] of Object.entries(query)) {
        if (key.startsWith('openid.')) {
          verifyParams.set(key, value);
        }
      }
      verifyParams.set('openid.mode', 'check_authentication');

      // POST to Valve for cryptographic verification
      const response = await fetch(STEAM_OPENID_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'AIMCORE-CS2-Platform/1.0'
        },
        body: verifyParams.toString()
      });

      const responseText = await response.text();
      const isValid = responseText.includes('is_valid:true');

      if (isValid) {
        resolve({ valid: true, steamId });
      } else {
        resolve({ valid: false, error: 'Steam signature check failed' });
      }
    } catch (err) {
      console.error('[Steam Auth Error]', err.message);
      resolve({ valid: false, error: err.message });
    }
  });
}

/**
 * Fetch player profile (avatar, nickname) using public Steam XML or Web API
 */
export async function fetchSteamProfile(steamId) {
  const fallback = {
    steamid: steamId,
    username: `player_${steamId.slice(-4)}`,
    avatar: '/assets/images/player-molodoy.png',
    avatar_full: '/assets/images/player-molodoy.png',
    profile_url: `https://steamcommunity.com/profiles/${steamId}`
  };

  try {
    // 1. If STEAM_API_KEY environment variable is present, use Web API
    const apiKey = process.env.STEAM_API_KEY;
    if (apiKey) {
      const res = await fetch(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${apiKey}&steamids=${steamId}`);
      if (res.ok) {
        const data = await res.json();
        const player = data?.response?.players?.[0];
        if (player) {
          return {
            steamid: steamId,
            username: player.personaname || fallback.username,
            avatar: player.avatarmedium || player.avatar || fallback.avatar,
            avatar_full: player.avatarfull || fallback.avatar_full,
            profile_url: player.profileurl || fallback.profile_url
          };
        }
      }
    }

    // 2. Otherwise fetch Valve's public profile XML (no API key required)
    const xmlRes = await fetch(`https://steamcommunity.com/profiles/${steamId}/?xml=1`, {
      headers: { 'User-Agent': 'AIMCORE-CS2-Platform/1.0' },
      signal: AbortSignal.timeout(4000)
    });

    if (xmlRes.ok) {
      const xml = await xmlRes.text();
      const nameMatch = xml.match(/<steamID><!\[CDATA\[(.*?)\]\]><\/steamID>/) || xml.match(/<steamID>(.*?)<\/steamID>/);
      const avatarMatch = xml.match(/<avatarFull><!\[CDATA\[(.*?)\]\]><\/avatarFull>/) || xml.match(/<avatarFull>(.*?)<\/avatarFull>/);
      const urlMatch = xml.match(/<customURL><!\[CDATA\[(.*?)\]\]><\/customURL>/) || xml.match(/<customURL>(.*?)<\/customURL>/);

      return {
        steamid: steamId,
        username: nameMatch ? nameMatch[1] : fallback.username,
        avatar: avatarMatch ? avatarMatch[1] : fallback.avatar,
        avatar_full: avatarMatch ? avatarMatch[1] : fallback.avatar_full,
        profile_url: urlMatch ? `https://steamcommunity.com/id/${urlMatch[1]}` : fallback.profile_url
      };
    }
  } catch (err) {
    console.warn(`[Steam Profile Fetch Warning] ${err.message}. Using fallback profile.`);
  }

  return fallback;
}
