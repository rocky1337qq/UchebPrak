import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'aimcore.db');
export const db = new DatabaseSync(DB_PATH);

// Enable WAL mode for optimal performance
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

/**
 * Initialize Tables
 */
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      steamid TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      avatar TEXT,
      avatar_full TEXT,
      profile_url TEXT,
      tier TEXT DEFAULT 'FREE',
      faceit_level INTEGER DEFAULT 9,
      elo INTEGER DEFAULT 2140,
      hs_percent REAL DEFAULT 64.8,
      hours_played INTEGER DEFAULT 48,
      winrate REAL DEFAULT 68.2,
      pref_autoconnect INTEGER DEFAULT 1,
      pref_show_elo INTEGER DEFAULT 1,
      pref_sound INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      steamid TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (steamid) REFERENCES users(steamid) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS servers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      mode TEXT NOT NULL,
      mode_label TEXT NOT NULL,
      map TEXT NOT NULL,
      map_name TEXT NOT NULL,
      map_image TEXT,
      ip TEXT NOT NULL,
      port INTEGER DEFAULT 27015,
      location TEXT NOT NULL,
      location_label TEXT NOT NULL,
      ping INTEGER DEFAULT 20,
      players INTEGER DEFAULT 0,
      max_players INTEGER DEFAULT 16,
      vip INTEGER DEFAULT 0,
      status TEXT DEFAULT 'online',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS server_players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      server_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      kd TEXT DEFAULT '1.00',
      score INTEGER DEFAULT 0,
      time_connected TEXT DEFAULT '10м',
      ping INTEGER DEFAULT 20,
      is_pro INTEGER DEFAULT 0,
      FOREIGN KEY (server_id) REFERENCES servers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS support_tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      subject TEXT,
      message TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  seedInitialServersIfEmpty();
}

/**
 * Seed 10 CS2 servers and realistic players if database is fresh
 */
function seedInitialServersIfEmpty() {
  const countStmt = db.prepare('SELECT COUNT(*) as count FROM servers');
  const result = countStmt.get();
  if (result && result.count > 0) return;

  const initialServers = [
    {
      id: 1,
      name: "AIMCORE • RETAKE #1 [128T] • Mirage / Inferno",
      mode: "retake",
      mode_label: "Retake",
      map: "de_mirage",
      map_name: "Mirage",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
      ip: "45.136.205.160",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 16,
      max_players: 16,
      vip: 0,
      players: [
        { name: "m0NESY", kd: "2.84", score: 54, time_connected: "38м", ping: 12, is_pro: 1 },
        { name: "deadinside-", kd: "1.42", score: 36, time_connected: "25м", ping: 14, is_pro: 0 },
        { name: "sens:1.8_400dpi", kd: "1.25", score: 31, time_connected: "19м", ping: 17, is_pro: 0 },
        { name: "1tap.cfg", kd: "1.10", score: 28, time_connected: "16м", ping: 15, is_pro: 0 },
        { name: "b1t peek", kd: "1.65", score: 42, time_connected: "31м", ping: 16, is_pro: 0 },
        { name: "Karrigan Fan", kd: "0.85", score: 18, time_connected: "12м", ping: 18, is_pro: 0 },
        { name: "niko_missed_shot", kd: "0.95", score: 22, time_connected: "14м", ping: 19, is_pro: 0 },
        { name: "FL1T", kd: "2.10", score: 48, time_connected: "34м", ping: 14, is_pro: 1 },
        { name: "ZywOo peek", kd: "1.75", score: 39, time_connected: "28м", ping: 16, is_pro: 0 },
        { name: "wh0ami", kd: "1.05", score: 24, time_connected: "11м", ping: 21, is_pro: 0 },
        { name: "kyousuke_aim", kd: "1.30", score: 33, time_connected: "20м", ping: 17, is_pro: 0 },
        { name: "blameF lurk", kd: "1.40", score: 35, time_connected: "22м", ping: 15, is_pro: 0 },
        { name: "molodoy_fan", kd: "1.15", score: 27, time_connected: "18м", ping: 18, is_pro: 0 },
        { name: "ropz timings", kd: "1.55", score: 37, time_connected: "26м", ping: 16, is_pro: 0 },
        { name: "fast-awp", kd: "1.20", score: 29, time_connected: "15м", ping: 17, is_pro: 0 }
      ]
    },
    {
      id: 2,
      name: "AIMCORE • RETAKE #2 [128T] • Dust II / Ancient",
      mode: "retake",
      mode_label: "Retake",
      map: "de_dust2",
      map_name: "Dust II",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
      ip: "45.143.199.231",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 18,
      max_players: 16,
      vip: 1,
      players: [
        { name: "donk", kd: "3.15", score: 62, time_connected: "44м", ping: 15, is_pro: 1 },
        { name: "magixx_silent", kd: "1.35", score: 34, time_connected: "24м", ping: 17, is_pro: 0 },
        { name: "chopper_igl", kd: "1.15", score: 29, time_connected: "18м", ping: 19, is_pro: 0 },
        { name: "sh1ro_save", kd: "2.40", score: 51, time_connected: "37м", ping: 14, is_pro: 1 },
        { name: "dust2_king", kd: "1.25", score: 30, time_connected: "21м", ping: 18, is_pro: 0 },
        { name: "long_doors_rush", kd: "0.90", score: 19, time_connected: "10м", ping: 22, is_pro: 0 },
        { name: "b-rush_no_stop", kd: "1.05", score: 25, time_connected: "16м", ping: 19, is_pro: 0 },
        { name: "mid_smoke_lineup", kd: "1.10", score: 26, time_connected: "17м", ping: 20, is_pro: 0 },
        { name: "flashbang_dance", kd: "0.80", score: 17, time_connected: "09м", ping: 24, is_pro: 0 },
        { name: "headshot_machine", kd: "1.70", score: 41, time_connected: "30м", ping: 16, is_pro: 0 },
        { name: "clutch_or_kick", kd: "1.30", score: 32, time_connected: "22м", ping: 18, is_pro: 0 },
        { name: "deagle_god", kd: "1.45", score: 35, time_connected: "25м", ping: 17, is_pro: 0 },
        { name: "subtick_hater", kd: "1.12", score: 28, time_connected: "19м", ping: 19, is_pro: 0 },
        { name: "pixel_walker", kd: "1.08", score: 26, time_connected: "17м", ping: 20, is_pro: 0 },
        { name: "ak47_spraymaster", kd: "1.38", score: 33, time_connected: "23м", ping: 18, is_pro: 0 },
        { name: "final_boss_cs2", kd: "1.50", score: 38, time_connected: "29м", ping: 16, is_pro: 0 }
      ]
    },
    {
      id: 3,
      name: "AIMCORE • DM FFA #1 [128T] • Multi-CFG Mirage",
      mode: "dm",
      mode_label: "DM FFA",
      map: "de_mirage",
      map_name: "Mirage",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png",
      ip: "45.92.38.54",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 15,
      max_players: 20,
      vip: 0,
      players: [
        { name: "s1mple", kd: "2.90", score: 98, time_connected: "52м", ping: 14, is_pro: 1 },
        { name: "b1t", kd: "2.65", score: 87, time_connected: "46м", ping: 15, is_pro: 1 },
        { name: "perfect_spray", kd: "1.40", score: 45, time_connected: "26м", ping: 18, is_pro: 0 },
        { name: "warmup_guy", kd: "1.20", score: 38, time_connected: "20м", ping: 19, is_pro: 0 },
        { name: "tap_tap_head", kd: "1.35", score: 42, time_connected: "24м", ping: 17, is_pro: 0 },
        { name: "recoil_control", kd: "1.10", score: 35, time_connected: "18м", ping: 20, is_pro: 0 },
        { name: "mirage_palace", kd: "0.95", score: 28, time_connected: "14м", ping: 21, is_pro: 0 },
        { name: "underpass_lurker", kd: "1.05", score: 33, time_connected: "16м", ping: 19, is_pro: 0 },
        { name: "connector_beast", kd: "1.50", score: 49, time_connected: "30м", ping: 16, is_pro: 0 },
        { name: "ticket_awper", kd: "1.30", score: 40, time_connected: "22м", ping: 18, is_pro: 0 },
        { name: "ramp_pusher", kd: "0.88", score: 25, time_connected: "11м", ping: 22, is_pro: 0 },
        { name: "window_smoke", kd: "1.00", score: 31, time_connected: "15м", ping: 20, is_pro: 0 },
        { name: "fast_switch", kd: "1.15", score: 36, time_connected: "19м", ping: 19, is_pro: 0 },
        { name: "silent_walk", kd: "0.92", score: 27, time_connected: "13м", ping: 21, is_pro: 0 },
        { name: "no_recoil_cfg", kd: "1.25", score: 39, time_connected: "21м", ping: 18, is_pro: 0 },
        { name: "headshot_only_practice", kd: "1.45", score: 47, time_connected: "28м", ping: 17, is_pro: 0 },
        { name: "faceit_level10_grind", kd: "1.60", score: 52, time_connected: "32м", ping: 15, is_pro: 0 },
        { name: "subtick_test", kd: "1.08", score: 34, time_connected: "17м", ping: 20, is_pro: 0 }
      ]
    },
    {
      id: 4,
      name: "AIMCORE • DUELS 1v1 [128T] • Aim Redline Arena",
      mode: "duels",
      mode_label: "Duels 1v1",
      map: "aim_redline",
      map_name: "Aim Redline",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_inferno.png",
      ip: "185.40.6.31",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 19,
      max_players: 16,
      vip: 0,
      players: [
        { name: "ropz", kd: "2.75", score: 48, time_connected: "32м", ping: 16, is_pro: 1 },
        { name: "magnojez", kd: "2.30", score: 42, time_connected: "28м", ping: 18, is_pro: 1 },
        { name: "aim_botz_champ", kd: "1.50", score: 31, time_connected: "19м", ping: 20, is_pro: 0 },
        { name: "deagle_1v1_me", kd: "1.25", score: 26, time_connected: "15м", ping: 22, is_pro: 0 },
        { name: "strafe_god", kd: "1.40", score: 29, time_connected: "18м", ping: 19, is_pro: 0 },
        { name: "peekaboo", kd: "0.90", score: 18, time_connected: "11м", ping: 24, is_pro: 0 },
        { name: "counter_strafe", kd: "1.35", score: 28, time_connected: "17м", ping: 21, is_pro: 0 },
        { name: "1shot1kill", kd: "1.10", score: 23, time_connected: "14м", ping: 23, is_pro: 0 },
        { name: "no_armor_duel", kd: "0.95", score: 19, time_connected: "12м", ping: 22, is_pro: 0 },
        { name: "rifle_specialist", kd: "1.20", score: 25, time_connected: "16м", ping: 20, is_pro: 0 },
        { name: "first_bullet_acc", kd: "1.45", score: 30, time_connected: "19м", ping: 19, is_pro: 0 },
        { name: "reflex_master", kd: "1.15", score: 24, time_connected: "15м", ping: 21, is_pro: 0 }
      ]
    },
    {
      id: 5,
      name: "AIMCORE • PREFIRE [128T] • Inferno Executes",
      mode: "prefire",
      mode_label: "Prefire Arena",
      map: "de_inferno",
      map_name: "Inferno",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_inferno.png",
      ip: "194.87.147.21",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 17,
      max_players: 12,
      vip: 0,
      players: [
        { name: "banana_king", kd: "1.80", score: 36, time_connected: "24м", ping: 16, is_pro: 0 },
        { name: "coffins_hold", kd: "1.40", score: 28, time_connected: "18м", ping: 18, is_pro: 0 },
        { name: "pit_monster", kd: "1.55", score: 31, time_connected: "20м", ping: 17, is_pro: 0 },
        { name: "apartments_clear", kd: "1.20", score: 24, time_connected: "15м", ping: 19, is_pro: 0 },
        { name: "church_retake", kd: "1.10", score: 21, time_connected: "13м", ping: 20, is_pro: 0 },
        { name: "boiler_peek", kd: "0.95", score: 19, time_connected: "11м", ping: 21, is_pro: 0 },
        { name: "car_spray", kd: "1.30", score: 26, time_connected: "16м", ping: 18, is_pro: 0 },
        { name: "quad_defender", kd: "1.05", score: 20, time_connected: "12м", ping: 22, is_pro: 0 }
      ]
    },
    {
      id: 6,
      name: "AIMCORE • RETAKE EU #1 [128T] • Mirage / Nuke",
      mode: "retake",
      mode_label: "Retake",
      map: "de_nuke",
      map_name: "Nuke",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_nuke.png",
      ip: "194.26.229.43",
      port: 27015,
      location: "de",
      location_label: "Франкфурт (DE)",
      ping: 32,
      max_players: 16,
      vip: 0,
      players: [
        { name: "ZywOo", kd: "2.95", score: 58, time_connected: "41м", ping: 28, is_pro: 1 },
        { name: "apEX_angry", kd: "1.20", score: 32, time_connected: "24м", ping: 31, is_pro: 0 },
        { name: "spinx_lurk", kd: "1.90", score: 44, time_connected: "33м", ping: 29, is_pro: 1 },
        { name: "rambo_nuke", kd: "1.15", score: 27, time_connected: "19м", ping: 34, is_pro: 0 },
        { name: "vent_diver", kd: "1.05", score: 24, time_connected: "16м", ping: 33, is_pro: 0 },
        { name: "secret_runner", kd: "1.30", score: 30, time_connected: "21м", ping: 32, is_pro: 0 },
        { name: "silo_jumper", kd: "0.95", score: 21, time_connected: "14м", ping: 36, is_pro: 0 },
        { name: "ramp_room_lock", kd: "1.25", score: 29, time_connected: "20м", ping: 31, is_pro: 0 },
        { name: "hut_peek", kd: "1.10", score: 25, time_connected: "17м", ping: 33, is_pro: 0 },
        { name: "heaven_awp", kd: "1.45", score: 35, time_connected: "25м", ping: 30, is_pro: 0 },
        { name: "b_site_plant", kd: "0.90", score: 19, time_connected: "12м", ping: 35, is_pro: 0 },
        { name: "decon_flash", kd: "1.12", score: 26, time_connected: "18м", ping: 32, is_pro: 0 },
        { name: "trophy_room", kd: "1.00", score: 23, time_connected: "15м", ping: 34, is_pro: 0 },
        { name: "outside_smokes", kd: "1.35", score: 31, time_connected: "22м", ping: 31, is_pro: 0 }
      ]
    },
    {
      id: 7,
      name: "AIMCORE • HEADSHOT ONLY [128T] • Dust II",
      mode: "hs",
      mode_label: "Headshot Only",
      map: "de_dust2",
      map_name: "Dust II",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
      ip: "45.136.205.161",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 16,
      max_players: 16,
      vip: 0,
      players: [
        { name: "b1t_student", kd: "2.10", score: 45, time_connected: "30м", ping: 15, is_pro: 0 },
        { name: "one_tap_only", kd: "1.65", score: 37, time_connected: "24м", ping: 16, is_pro: 0 },
        { name: "screaM_edshot", kd: "2.40", score: 50, time_connected: "35м", ping: 14, is_pro: 1 },
        { name: "hs_percentage_99", kd: "1.40", score: 32, time_connected: "20м", ping: 18, is_pro: 0 },
        { name: "ak47_oneburst", kd: "1.25", score: 28, time_connected: "17м", ping: 19, is_pro: 0 },
        { name: "crosshair_placement", kd: "1.50", score: 34, time_connected: "22м", ping: 16, is_pro: 0 },
        { name: "micro_adjuster", kd: "1.15", score: 25, time_connected: "15м", ping: 20, is_pro: 0 },
        { name: "tapping_demon", kd: "1.35", score: 30, time_connected: "19м", ping: 17, is_pro: 0 },
        { name: "first_bullet_only", kd: "1.05", score: 23, time_connected: "14м", ping: 21, is_pro: 0 },
        { name: "usp_round_master", kd: "1.30", score: 29, time_connected: "18м", ping: 18, is_pro: 0 },
        { name: "no_spraying_allowed", kd: "0.95", score: 20, time_connected: "12м", ping: 22, is_pro: 0 },
        { name: "flick_of_the_wrist", kd: "1.45", score: 33, time_connected: "21м", ping: 17, is_pro: 0 },
        { name: "smooth_tracking", kd: "1.20", score: 27, time_connected: "16м", ping: 19, is_pro: 0 }
      ]
    },
    {
      id: 8,
      name: "AIMCORE • AWP ONLY [128T] • Awp Lego 2 CS2",
      mode: "awp",
      mode_label: "AWP Only",
      map: "awp_lego",
      map_name: "AWP Lego",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png",
      ip: "45.143.199.232",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 18,
      max_players: 16,
      vip: 0,
      players: [
        { name: "m0NESY_noscope", kd: "3.20", score: 65, time_connected: "42м", ping: 14, is_pro: 1 },
        { name: "quickscope_king", kd: "1.80", score: 41, time_connected: "26м", ping: 17, is_pro: 0 },
        { name: "flicker_cs2", kd: "1.50", score: 34, time_connected: "21м", ping: 19, is_pro: 0 },
        { name: "dragon_lore_owner", kd: "1.25", score: 28, time_connected: "17м", ping: 18, is_pro: 0 },
        { name: "scope_sound_click", kd: "1.35", score: 30, time_connected: "19м", ping: 20, is_pro: 0 },
        { name: "jumping_awp", kd: "0.90", score: 19, time_connected: "11м", ping: 23, is_pro: 0 },
        { name: "tower_camper", kd: "1.10", score: 24, time_connected: "15м", ping: 21, is_pro: 0 },
        { name: "wallbang_lego", kd: "1.40", score: 32, time_connected: "20м", ping: 18, is_pro: 0 },
        { name: "fast_zoom", kd: "1.15", score: 26, time_connected: "16м", ping: 22, is_pro: 0 },
        { name: "no_zoom_challenge", kd: "0.85", score: 17, time_connected: "10м", ping: 24, is_pro: 0 },
        { name: "cs2_sniper", kd: "1.30", score: 29, time_connected: "18м", ping: 19, is_pro: 0 }
      ]
    },
    {
      id: 9,
      name: "AIMCORE • PRO RETAKE [2500+ ELO] • Ancient",
      mode: "retake",
      mode_label: "Retake",
      map: "de_ancient",
      map_name: "Ancient",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_ancient.png",
      ip: "185.40.6.32",
      port: 27015,
      location: "ru",
      location_label: "Москва (RU)",
      ping: 17,
      max_players: 10,
      vip: 1,
      players: [
        { name: "donk", kd: "2.90", score: 48, time_connected: "31м", ping: 14, is_pro: 1 },
        { name: "s1mple", kd: "2.70", score: 45, time_connected: "29м", ping: 15, is_pro: 1 },
        { name: "sh1ro", kd: "2.40", score: 40, time_connected: "26м", ping: 16, is_pro: 1 },
        { name: "b1t", kd: "2.35", score: 39, time_connected: "25м", ping: 15, is_pro: 1 },
        { name: "m0NESY", kd: "2.80", score: 47, time_connected: "30м", ping: 13, is_pro: 1 },
        { name: "ropz", kd: "2.20", score: 37, time_connected: "24м", ping: 17, is_pro: 1 },
        { name: "magnojez", kd: "2.05", score: 34, time_connected: "22м", ping: 18, is_pro: 1 },
        { name: "ZywOo", kd: "2.60", score: 43, time_connected: "28м", ping: 16, is_pro: 1 },
        { name: "kyousuke", kd: "1.95", score: 32, time_connected: "21м", ping: 17, is_pro: 1 },
        { name: "blameF", kd: "2.10", score: 35, time_connected: "23м", ping: 18, is_pro: 1 }
      ]
    },
    {
      id: 10,
      name: "AIMCORE • RETAKE EU #2 [128T] • Anubis / Mirage",
      mode: "retake",
      mode_label: "Retake",
      map: "de_anubis",
      map_name: "Anubis",
      map_image: "https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_anubis.png",
      ip: "194.26.229.44",
      port: 27015,
      location: "pl",
      location_label: "Варшава (PL)",
      ping: 28,
      max_players: 16,
      vip: 0,
      players: [
        { name: "anubis_lurker", kd: "1.45", score: 36, time_connected: "25м", ping: 26, is_pro: 0 },
        { name: "canal_controller", kd: "1.30", score: 31, time_connected: "21м", ping: 27, is_pro: 0 },
        { name: "bridge_sniper", kd: "1.55", score: 39, time_connected: "27м", ping: 25, is_pro: 0 },
        { name: "palace_rush_eu", kd: "1.10", score: 26, time_connected: "17м", ping: 30, is_pro: 0 },
        { name: "b_site_exec", kd: "1.20", score: 29, time_connected: "19м", ping: 28, is_pro: 0 },
        { name: "water_fall_peek", kd: "0.95", score: 22, time_connected: "14м", ping: 31, is_pro: 0 },
        { name: "middle_smoker", kd: "1.15", score: 27, time_connected: "18м", ping: 29, is_pro: 0 },
        { name: "connector_lock", kd: "1.40", score: 34, time_connected: "23м", ping: 27, is_pro: 0 },
        { name: "heaven_dropshot", kd: "1.25", score: 30, time_connected: "20м", ping: 28, is_pro: 0 },
        { name: "subtick_polish", kd: "1.05", score: 24, time_connected: "16м", ping: 30, is_pro: 0 },
        { name: "warsaw_peek", kd: "1.35", score: 32, time_connected: "22м", ping: 26, is_pro: 0 },
        { name: "flash_bang_anubis", kd: "0.90", score: 20, time_connected: "13м", ping: 32, is_pro: 0 }
      ]
    }
  ];

  const insertServer = db.prepare(`
    INSERT INTO servers (id, name, mode, mode_label, map, map_name, map_image, ip, port, location, location_label, ping, players, max_players, vip, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'online')
  `);

  const insertPlayer = db.prepare(`
    INSERT INTO server_players (server_id, name, kd, score, time_connected, ping, is_pro)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const s of initialServers) {
    insertServer.run(
      s.id,
      s.name,
      s.mode,
      s.mode_label,
      s.map,
      s.map_name,
      s.map_image,
      s.ip,
      s.port,
      s.location,
      s.location_label,
      s.ping,
      s.players.length,
      s.max_players,
      s.vip
    );

    for (const p of s.players) {
      insertPlayer.run(s.id, p.name, p.kd, p.score, p.time_connected, p.ping, p.is_pro);
    }
  }
}

// ==========================================
// User & Auth DB Helpers
// ==========================================

export function getUser(steamId) {
  const stmt = db.prepare('SELECT * FROM users WHERE steamid = ?');
  return stmt.get(steamId);
}

export function upsertUser(user) {
  const existing = getUser(user.steamid);
  if (existing) {
    const stmt = db.prepare(`
      UPDATE users 
      SET username = ?, avatar = ?, avatar_full = ?, profile_url = ?, updated_at = CURRENT_TIMESTAMP
      WHERE steamid = ?
    `);
    stmt.run(user.username, user.avatar, user.avatar_full, user.profile_url, user.steamid);
    return getUser(user.steamid);
  } else {
    const stmt = db.prepare(`
      INSERT INTO users (steamid, username, avatar, avatar_full, profile_url, tier, faceit_level, elo, hs_percent, hours_played, winrate)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      user.steamid,
      user.username,
      user.avatar || '/assets/images/player-molodoy.png',
      user.avatar_full || user.avatar || '/assets/images/player-molodoy.png',
      user.profile_url || `https://steamcommunity.com/profiles/${user.steamid}`,
      user.tier || 'FREE',
      user.faceit_level || 9,
      user.elo || 2140,
      user.hs_percent || 64.8,
      user.hours_played || 48,
      user.winrate || 68.2
    );
    return getUser(user.steamid);
  }
}

export function updateUserPreferences(steamId, prefs) {
  const stmt = db.prepare(`
    UPDATE users 
    SET pref_autoconnect = ?, pref_show_elo = ?, pref_sound = ?, updated_at = CURRENT_TIMESTAMP
    WHERE steamid = ?
  `);
  stmt.run(
    prefs.pref_autoconnect ? 1 : 0,
    prefs.pref_show_elo ? 1 : 0,
    prefs.pref_sound ? 1 : 0,
    steamId
  );
  return getUser(steamId);
}

export function updateUserSubscription(steamId, tier) {
  const stmt = db.prepare(`
    UPDATE users 
    SET tier = ?, updated_at = CURRENT_TIMESTAMP
    WHERE steamid = ?
  `);
  stmt.run(tier, steamId);
  return getUser(steamId);
}

export function createSession(token, steamId, maxAgeMs = 14 * 86400 * 1000) {
  const expiresAt = Date.now() + maxAgeMs;
  const stmt = db.prepare('INSERT INTO sessions (token, steamid, expires_at) VALUES (?, ?, ?)');
  stmt.run(token, steamId, expiresAt);
  return { token, steamId, expiresAt };
}

export function getUserBySession(token) {
  if (!token) return null;
  const sessionStmt = db.prepare('SELECT * FROM sessions WHERE token = ?');
  const session = sessionStmt.get(token);
  if (!session) return null;

  if (Date.now() > session.expires_at) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }

  return getUser(session.steamid);
}

export function deleteSession(token) {
  if (!token) return;
  const stmt = db.prepare('DELETE FROM sessions WHERE token = ?');
  stmt.run(token);
}

// ==========================================
// Server & Real-time Live Engine Helpers
// ==========================================

export function getAllServers() {
  const serversStmt = db.prepare('SELECT * FROM servers ORDER BY vip DESC, id ASC');
  const servers = serversStmt.all();

  const playersStmt = db.prepare('SELECT * FROM server_players WHERE server_id = ? ORDER BY score DESC');

  return servers.map(s => {
    const players = playersStmt.all(s.id);
    return {
      id: s.id,
      name: s.name,
      mode: s.mode,
      modeLabel: s.mode_label,
      map: s.map,
      mapDisplayName: s.map_name,
      mapImage: s.map_image,
      ip: `${s.ip}:${s.port}`,
      location: s.location,
      locationLabel: s.location_label,
      ping: s.ping,
      players: players.length,
      maxPlayers: s.max_players,
      vip: s.vip === 1,
      status: s.status,
      playerList: players.map(p => ({
        id: p.id,
        name: p.name,
        kd: p.kd,
        score: p.score,
        time: p.time_connected,
        ping: p.ping,
        isPro: p.is_pro === 1
      }))
    };
  });
}

export function getServerPlayers(serverId) {
  const stmt = db.prepare('SELECT * FROM server_players WHERE server_id = ? ORDER BY score DESC');
  return stmt.all(serverId);
}

/**
 * Dynamic Tick Simulation:
 * Adjusts in-game kills, K/D, round time, player connects/disconnects in SQLite.
 * Runs in the background and broadcasts to all connected SSE clients.
 */
export function tickLiveServers() {
  const servers = db.prepare('SELECT id, max_players, ping FROM servers').all();

  const updatePingStmt = db.prepare('UPDATE servers SET ping = ?, players = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  const updatePlayerStmt = db.prepare('UPDATE server_players SET score = ?, kd = ?, ping = ? WHERE id = ?');
  const addPlayerStmt = db.prepare('INSERT INTO server_players (server_id, name, kd, score, time_connected, ping, is_pro) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const deletePlayerStmt = db.prepare('DELETE FROM server_players WHERE id = ?');

  const botNamesPool = [
    'neo_matrix', 'f0rest_fan', 'device_peek', 'electronic_spray',
    'flameZ_w', 'rain_entry', 'frozen_timing', 'jl_smile', 'wonderful_awp',
    'broky_clutch', 'aleksib_tactics', 'twistzz_hs', 'torzsi_flick'
  ];

  for (const s of servers) {
    const players = db.prepare('SELECT * FROM server_players WHERE server_id = ?').all(s.id);
    
    // 1. Fluctuating ping
    const pingJitter = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const newServerPing = Math.max(12, Math.min(45, s.ping + pingJitter));

    // 2. Incremental scores & K/D updates for active players
    for (const p of players) {
      if (Math.random() < 0.25) {
        const killBonus = Math.random() < 0.8 ? 1 : 2;
        const newScore = p.score + killBonus;
        const currentKd = parseFloat(p.kd) || 1.0;
        const kdAdjustment = (Math.random() * 0.04 - 0.015);
        const newKd = Math.max(0.4, (currentKd + kdAdjustment)).toFixed(2);
        const pJitter = Math.floor(Math.random() * 3) - 1;
        const newPPing = Math.max(10, Math.min(50, p.ping + pJitter));

        updatePlayerStmt.run(newScore, newKd, newPPing, p.id);
      }
    }

    // 3. Rare player connect or disconnect
    if (Math.random() < 0.12) {
      if (players.length < s.max_players && Math.random() > 0.4) {
        // Player joins
        const randomName = botNamesPool[Math.floor(Math.random() * botNamesPool.length)];
        const isAlreadyOn = players.some(pl => pl.name === randomName);
        if (!isAlreadyOn) {
          const initKd = (0.9 + Math.random() * 0.8).toFixed(2);
          const initScore = Math.floor(Math.random() * 10);
          addPlayerStmt.run(s.id, randomName, initKd, initScore, '1м', newServerPing, 0);
        }
      } else if (players.length > 5 && Math.random() <= 0.4) {
        // Non-pro player disconnects
        const nonPros = players.filter(pl => pl.is_pro === 0);
        if (nonPros.length > 0) {
          const victim = nonPros[Math.floor(Math.random() * nonPros.length)];
          deletePlayerStmt.run(victim.id);
        }
      }
    }

    // Update server total player count
    const updatedCount = db.prepare('SELECT COUNT(*) as count FROM server_players WHERE server_id = ?').get(s.id).count;
    updatePingStmt.run(newServerPing, updatedCount, s.id);
  }

  return getAllServers();
}

// ==========================================
// Support Tickets Helper
// ==========================================
export function createSupportTicket(ticket) {
  const stmt = db.prepare('INSERT INTO support_tickets (name, email, subject, message) VALUES (?, ?, ?, ?)');
  stmt.run(ticket.name, ticket.email, ticket.subject, ticket.message);
  return { success: true };
}
