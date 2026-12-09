// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v24.0 — ZERO-LAG PRO MULTIPLAYER
// Compact 16Hz Adaptive Deltas | 6-STUN WebRTC ICE | Auto-Reconnect
// Live Ping (ms) | URL Invite Links (?room=) | Zero Broadcast Storms
// ============================================================

const XYROX_STORAGE_KEY = "xyrox_city_v20_state";
const XYROX_FIREBASE_KEY = "xyrox_city_v20_fb";
const XYROX_SETTINGS_KEY = "xyrox_city_v20_prefs";
const XYROX_CHANNEL = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("xyrox_city_v20_chan") : null;
const DEFAULT_FIREBASE_DB_URL = "";

const PEER_ICE_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
    { urls: "stun:stun3.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" },
    { urls: "stun:global.stun.twilio.com:3478" }
  ],
  iceCandidatePoolSize: 6
};

const DEFAULT_HOME_VIP = {
  wallTexture: "stark_glass", wallColor: "#f8fafc", roofColor: "#0f172a", glassColor: "#38bdf8", neonColor: "#38bdf8", interiorMood: "cyber_blue",
  floors: 3, hasPool: true, hasGarage: true, hasHelipad: true, hasGarden: true, hasNeon: true
};
const DEFAULT_HOME_CITIZEN = {
  wallTexture: "italian_marble", wallColor: "#f8fafc", roofColor: "#0ea5e9", glassColor: "#38bdf8", neonColor: "#38bdf8", interiorMood: "daylight",
  floors: 2, hasPool: false, hasGarage: true, hasHelipad: false, hasGarden: true, hasNeon: true
};

const DEFAULT_MP_SESSIONS = {
  flight:     { active: false, region: "xyrox", destRegion: "hyper", ticketHolders: [], boarded: [], host: "", ts: 0 },
  space:      { active: false, ticketHolders: [], boarded: [], host: "", phase: "idle", ts: 0 },
  moonReturn: { active: false, boarded: [], host: "", ts: 0 }
};

const DEFAULT_WORLD_STATE = {
  adminPassword: "anwar2026",
  settings: {
    weather: "clear", timeOfDay: 11, autoTime: true,
    trafficDensity: 14, policeEnabled: true,
    speedMultiplier: 1.0, gravityFactor: 1.0, priceMultiplier: 1.0,
    anwarTowerUnlocked: true, broadcastMessage: ""
  },
  customCitizens: [
    { id: "c_rahul", name: "Rahul", gender: "male", houseName: "Rahul Luxury Villa", x: -165, z: -165, color: "#38bdf8", car: "BMW M4", cash: 350000 },
    { id: "c_faisal", name: "Faisal", gender: "male", houseName: "Faisal Mansion", x: -55, z: -165, color: "#a855f7", car: "Audi R8", cash: 620000 },
    { id: "c_aisha", name: "Aisha", gender: "female", houseName: "Aisha Pearl Villa", x: 55, z: -165, color: "#ec4899", car: "Porsche 911", cash: 540000 }
  ],
  players: {
    "Anwar Sath": {
      name: "Anwar Sath", passwordHash: "VIP_FOUNDER", isVIP: true, gender: "male",
      money: 50000000000, plate: "ANWAR 01", outfitColor: "#facc15", glasses: "aviator",
      wanted: 0, jailed: false, region: "xyrox", roomCode: "",
      inInteriorId: "", intX: 0, intY: 0, intZ: 0, intRotY: 0,
      posture: "stand", bedSlot: -1, animalForm: "", carriedBy: "", tinyCar: false, spaceSuit: false, pendingMorph: null,
      ridingDriver: "", ridingSeat: 0, moving: false, vx: 0, vz: 0, evaX: 0, evaY: 12.5, evaZ: -16.5,
      homeCustom: Object.assign({}, DEFAULT_HOME_VIP),
      houses: ["Anwar Royal Villa", "Anwar Sky Penthouse"],
      cars: ["Bugatti Chiron", "HyperX Neon Concept", "Lamborghini Aventador", "Ferrari SF90 Stradale", "Porsche 911 GT3 RS (NEW)", "Formula 1 Hyper Racer (NEW)", "Mustang GT Muscle (NEW)", "Rolls Royce Phantom", "Tesla Cybertruck (NEW)", "G-Wagon Brabus 800", "Ducati Panigale V4", "BMW S1000RR M-Sport (NEW)", "Harley Cruiser Chopper (NEW)", "Luxury Executive Helicopter", "Stealth Tactical Chopper (NEW)", "Gulfstream VIP Private Jet", "F-22 Supersonic Fighter (NEW)", "Xyrox Metro City Bus (NEW)", "Hyper Express Bus (NEW)", "Xyrox Yellow City Taxi (JOB)", "Hyper Cyber Neon Taxi (JOB)", "Luxury Superyacht"],
      businesses: ["Xyrox 5-Star Grand Hotel", "Anwar Supercar Dealership", "Hyper Tech Tower"],
      parkedVehicles: [
        { id: "pv_bugatti", name: "Bugatti Chiron", color: 0x1d4ed8, plate: "ANWAR 01", region: "xyrox", x: 286, z: -65, rotY: 0 },
        { id: "pv_ducati", name: "Ducati Panigale V4", color: 0xdc2626, plate: "ANWAR 01", region: "xyrox", x: 280, z: -65, rotY: 0 },
        { id: "pv_cyber", name: "Tesla Cybertruck (NEW)", color: 0xcbd5e1, plate: "ANWAR 01", region: "xyrox", x: 274, z: -42, rotY: -0.4 }
      ],
      x: 262, y: 0, z: -42, rotY: 0, inCarName: "", carColor: 0x1d4ed8, online: false, lastSeen: 0
    }
  },
  mpBabies: [],
  mpSessions: JSON.parse(JSON.stringify(DEFAULT_MP_SESSIONS)),
  transactions: [
    { id: "tx_init", from: "Xyrox Central Bank", to: "Anwar Sath", amount: 50000000000, type: "CASH", note: "Founder & #1 Billionaire Reserve", time: "Genesis" }
  ],
  news: [
    "v24.0 ZERO-LAG MULTIPLAYER: 16Hz Smooth Co-Op, 6-STUN Mobile Connect, Live Ping & 1-Tap Invite Links!",
    "HQ LABS 16 CHEMICALS + SPACE SKYBRIDGE + WARDROBE STUDIO: All synced smoothly in Multiplayer Rooms!",
    "GITHUB PAGES READY: Share your Room Invite Link so friends auto-join right next to you!"
  ],
  chat: [
    { sender: "XYROX v24", text: "Welcome to v24.0 Zero-Lag Multiplayer! Tap MULTI to Host a Room, copy your Invite Link & play smoothly!", time: "Now" }
  ]
};

function hashPassword(pw) {
  let h = 2166136261;
  const s = "xyrox_v8_" + String(pw);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return "H" + (h >>> 0).toString(16);
}

function computeAppHash(p) {
  if (!p) return "";
  const c = p.custom;
  const cs = c ? `${c.outfit || ""}|${c.hair || ""}|${c.shoes || ""}|${c.watch || ""}|${c.outfitColor || ""}|${c.pantsColor || ""}|${c.hairColor || ""}|${c.shoeColor || ""}|${c.skinTone || ""}` : "";
  return `${p.gender || "male"}|${p.outfitColor || ""}|${p.glasses || ""}|${cs}`;
}

window.XyroxSync = {
  peer: null,
  connections: [],
  roomCode: null,
  isHost: false,
  localPlayerName: "",
  listeners: [],
  deltaListeners: [],
  eventListeners: [],
  disconnectListeners: [],
  seenEventIds: new Set(),
  _memState: null,
  _lastSentAppHash: "",
  _deltaSeq: 0,
  _pingTimer: null,
  _reconnectAttempts: 0,
  _manualDisconnect: false,
  pingMs: 0,
  connStatus: "local", // "local" | "connecting" | "connected" | "reconnecting"

  setLocalPlayerName(name) { this.localPlayerName = name || ""; },
  getFirebaseUrl() { return (localStorage.getItem(XYROX_FIREBASE_KEY) || DEFAULT_FIREBASE_DB_URL || "").replace(/\/+$/, ""); },
  setFirebaseUrl(url) { localStorage.setItem(XYROX_FIREBASE_KEY, (url || "").trim().replace(/\/+$/, "")); },

  getPendingInviteRoom() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const r = (params.get("room") || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
      return r.length >= 3 ? r : "";
    } catch (e) { return ""; }
  },

  getShareableInviteLink() {
    if (!this.roomCode) return "";
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("room", this.roomCode);
      return u.toString();
    } catch (e) { return ""; }
  },

  getPeerCount() {
    return this.connections.filter(c => c && c.open).length;
  },

  getConnectionQuality() {
    if (!this.roomCode) return { label: "LOCAL SYNC", color: "#38bdf8", ms: 0 };
    if (this.connStatus === "connecting" || this.connStatus === "reconnecting") return { label: "RECONNECTING...", color: "#facc15", ms: this.pingMs };
    if (this.getPeerCount() === 0) return { label: this.isHost ? "WAITING FOR FRIENDS" : "CONNECTING...", color: "#38bdf8", ms: 0 };
    if (this.pingMs <= 0) return { label: "CONNECTED", color: "#4ade80", ms: 0 };
    if (this.pingMs < 95) return { label: `EXCELLENT (${this.pingMs}ms)`, color: "#4ade80", ms: this.pingMs };
    if (this.pingMs < 200) return { label: `GOOD (${this.pingMs}ms)`, color: "#facc15", ms: this.pingMs };
    return { label: `HIGH PING (${this.pingMs}ms)`, color: "#fb923c", ms: this.pingMs };
  },

  getLocalPrefs() {
    const defaults = {
      graphics: "high", chunkRadius: 2, streamPreset: "balanced", lodEnabled: true, entityBubble: true,
      exposure: 1.16, waterWaves: true, navStyle: "cyber", minimapRotate: true, cinGlow: true, dynamicFov: true,
      mpRate: "smooth", // "smooth" (16Hz / 62ms), "balanced" (10Hz / 100ms), "saver" (6Hz / 165ms)
      camSens: 1.25, fov: 65, controlMode: "joystick", sfxVol: 0.7, radioVol: 0.45,
      showFps: true, autoDayNight: true
    };
    try { return Object.assign(defaults, JSON.parse(localStorage.getItem(XYROX_SETTINGS_KEY) || "{}")); }
    catch (e) { return defaults; }
  },
  saveLocalPrefs(prefs) { try { localStorage.setItem(XYROX_SETTINGS_KEY, JSON.stringify(prefs)); } catch (e) {} },

  _ensureDefaults(parsed) {
    const merged = Object.assign(JSON.parse(JSON.stringify(DEFAULT_WORLD_STATE)), parsed || {});
    merged.settings = Object.assign(JSON.parse(JSON.stringify(DEFAULT_WORLD_STATE.settings)), (parsed && parsed.settings) || {});
    merged.mpBabies = Array.isArray(parsed && parsed.mpBabies) ? parsed.mpBabies : [];
    merged.mpSessions = Object.assign(JSON.parse(JSON.stringify(DEFAULT_MP_SESSIONS)), (parsed && parsed.mpSessions) || {});
    merged.mpSessions.flight = Object.assign(JSON.parse(JSON.stringify(DEFAULT_MP_SESSIONS.flight)), merged.mpSessions.flight || {});
    merged.mpSessions.space = Object.assign(JSON.parse(JSON.stringify(DEFAULT_MP_SESSIONS.space)), merged.mpSessions.space || {});
    merged.mpSessions.moonReturn = Object.assign(JSON.parse(JSON.stringify(DEFAULT_MP_SESSIONS.moonReturn)), merged.mpSessions.moonReturn || {});
    Object.values(merged.players || {}).forEach(p => { if (p) p._appHash = computeAppHash(p); });
    return merged;
  },

  getState() {
    if (this._memState) return this._memState;
    try {
      const raw = localStorage.getItem(XYROX_STORAGE_KEY);
      if (!raw) {
        this._memState = this._ensureDefaults(DEFAULT_WORLD_STATE);
        this.saveState(this._memState, false);
        return this._memState;
      }
      this._memState = this._ensureDefaults(JSON.parse(raw));
      return this._memState;
    } catch (e) {
      this._memState = this._ensureDefaults(DEFAULT_WORLD_STATE);
      return this._memState;
    }
  },

  // SMART NON-CLOBBERING MERGE (Only runs on explicit STATE_UPDATE, NEVER on 16Hz movement deltas!)
  mergeIncomingState(incoming) {
    if (!incoming || !incoming.players) return this.getState();
    const cur = this.getState();
    const me = this.localPlayerName;

    cur.settings = Object.assign(cur.settings || {}, incoming.settings || {});
    if (Array.isArray(incoming.customCitizens)) cur.customCitizens = incoming.customCitizens;
    if (Array.isArray(incoming.mpBabies)) cur.mpBabies = incoming.mpBabies;
    if (Array.isArray(incoming.transactions)) cur.transactions = incoming.transactions;
    if (Array.isArray(incoming.news)) cur.news = incoming.news;
    if (Array.isArray(incoming.chat)) cur.chat = incoming.chat;

    if (incoming.mpSessions) {
      ["flight", "space", "moonReturn"].forEach(k => {
        if (incoming.mpSessions[k] && (incoming.mpSessions[k].ts || 0) >= ((cur.mpSessions[k] && cur.mpSessions[k].ts) || 0)) {
          cur.mpSessions[k] = Object.assign({}, cur.mpSessions[k] || {}, incoming.mpSessions[k]);
        }
      });
    }

    Object.keys(incoming.players).forEach(pName => {
      const incP = incoming.players[pName];
      if (!incP) return;
      if (pName === me && cur.players[me]) {
        cur.players[me].money = incP.money;
        if (typeof incP.isVIP === "boolean") cur.players[me].isVIP = incP.isVIP;
        if (incP.cars && incP.cars.length > (cur.players[me].cars || []).length) cur.players[me].cars = incP.cars;
        if (typeof incP.jailed === "boolean") cur.players[me].jailed = incP.jailed;
        if (typeof incP.wanted === "number" && incP.wanted === 0) cur.players[me].wanted = 0;
        if (typeof incP.carriedBy === "string") cur.players[me].carriedBy = incP.carriedBy;
        if (incP.pendingMorph && (!cur.players[me].pendingMorph || incP.pendingMorph.ts > (cur.players[me].pendingMorph.ts || 0))) {
          cur.players[me].pendingMorph = incP.pendingMorph;
        }
        if (incP.adminCmd && (!cur.players[me].adminCmd || incP.adminCmd.ts > (cur.players[me].adminCmd.ts || 0))) {
          cur.players[me].adminCmd = incP.adminCmd;
        }
        return;
      }
      const ex = cur.players[pName];
      if (!ex || (incP.lastSeen || 0) >= (ex.lastSeen || 0) - 500) {
        cur.players[pName] = Object.assign(ex || {}, incP);
        cur.players[pName]._appHash = computeAppHash(cur.players[pName]);
      }
    });

    this._memState = cur;
    try { localStorage.setItem(XYROX_STORAGE_KEY, JSON.stringify(cur)); } catch (e) {}
    return cur;
  },

  // ULTRA-LIGHTWEIGHT COMPACT PLAYER DELTA (~150 bytes! ZERO localStorage write, ZERO full state dump!)
  sendPlayerDelta(playerName, delta, forceFullAppearance = false) {
    if (!playerName || playerName === "Guest") return;
    const st = this.getState();
    const now = Date.now();
    const curP = st.players[playerName] || { name: playerName };
    Object.assign(curP, delta, {
      roomCode: this.roomCode || "",
      online: true,
      lastSeen: now
    });
    curP._appHash = computeAppHash(curP);
    st.players[playerName] = curP;

    this._deltaSeq++;
    const appChanged = forceFullAppearance || (curP._appHash !== this._lastSentAppHash) || (this._deltaSeq % 35 === 0);
    if (appChanged) this._lastSentAppHash = curP._appHash;

    // Build ultra-compact wire payload (strips heavy cars/houses/parkedVehicles/homeCustom arrays!)
    const wire = {
      name: playerName,
      isVIP: !!curP.isVIP,
      region: curP.region || "xyrox",
      inInteriorId: curP.inInteriorId || "",
      x: curP.x || 0, y: curP.y || 0, z: curP.z || 0,
      vx: curP.vx || 0, vz: curP.vz || 0,
      rotY: curP.rotY || 0,
      posture: curP.posture || "stand",
      animalForm: curP.animalForm || "",
      carriedBy: curP.carriedBy || "",
      tinyCar: !!curP.tinyCar,
      spaceSuit: !!curP.spaceSuit,
      inCarName: curP.inCarName || "",
      carColor: curP.carColor || 0x1d4ed8,
      ridingDriver: curP.ridingDriver || "",
      ridingSeat: curP.ridingSeat || 0,
      bedSlot: curP.bedSlot !== undefined ? curP.bedSlot : -1,
      bedMood: !!curP.bedMood
    };
    if (wire.inInteriorId) {
      wire.intX = curP.intX || 0; wire.intY = curP.intY || 0; wire.intZ = curP.intZ || 0; wire.intRotY = curP.intRotY || 0;
    }
    if (wire.inInteriorId === "__SPACE_EVA__") {
      wire.evaX = curP.evaX || 0; wire.evaY = curP.evaY || 12.5; wire.evaZ = curP.evaZ || -16.5;
    }
    if (appChanged) {
      wire.gender = curP.gender || "male";
      wire.outfitColor = curP.outfitColor || "#38bdf8";
      wire.glasses = curP.glasses || "none";
      wire.plate = curP.plate || "XYR 101";
      wire.custom = curP.custom || null;
    }

    const pkt = { type: "PLAYER_DELTA", name: playerName, data: wire, roomCode: this.roomCode || "" };
    if (XYROX_CHANNEL) { try { XYROX_CHANNEL.postMessage(pkt); } catch (e) {} }
    this.broadcastToPeers(pkt);
  },

  // ZERO-LAG IN-MEMORY DELTA APPLY (No localStorage write, No DOM thrashing, Instant Host Relay!)
  applyPlayerDelta(name, data, sourceConn = null) {
    if (!name || !data || name === this.localPlayerName) return;
    const st = this.getState();
    const now = Date.now();
    const ex = st.players[name] || { name };
    Object.assign(ex, data, { lastSeen: now, _rxAt: performance.now(), online: true });
    if (data.gender !== undefined || data.outfitColor !== undefined || data.glasses !== undefined || data.custom !== undefined || !ex._appHash) {
      ex._appHash = computeAppHash(ex);
    }
    st.players[name] = ex;

    if (sourceConn && !sourceConn._playerName) sourceConn._playerName = name;

    // Host relays compact delta directly to all other open guests (1-hop ultra-low latency!)
    if (this.isHost && this.connections.length > 1) {
      const pkt = { type: "PLAYER_DELTA", name, data, roomCode: this.roomCode || "" };
      for (let i = 0; i < this.connections.length; i++) {
        const c = this.connections[i];
        if (c && c.open && c !== sourceConn) {
          try { c.send(pkt); } catch (e) {}
        }
      }
    }
    for (let i = 0; i < this.deltaListeners.length; i++) {
      try { this.deltaListeners[i](name, ex); } catch (e) {}
    }
  },

  onDelta(cb) { this.deltaListeners.push(cb); },

  // INSTANT SYNCHRONIZED MULTIPLAYER EVENT BUS (Tickets, Launches, Bio-Morph Hits, Baby Carry, Shrink Cars, Chat!)
  sendMPEvent(kind, payload = {}) {
    const ev = {
      id: "ev_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      kind,
      from: this.localPlayerName || "Player",
      roomCode: this.roomCode || "",
      payload,
      ts: Date.now()
    };
    this.seenEventIds.add(ev.id);
    if (this.seenEventIds.size > 240) {
      const first = this.seenEventIds.values().next().value;
      this.seenEventIds.delete(first);
    }
    const pkt = { type: "MP_EVENT", event: ev };
    if (XYROX_CHANNEL) { try { XYROX_CHANNEL.postMessage(pkt); } catch (e) {} }
    this.broadcastToPeers(pkt);
    return ev;
  },

  handleIncomingMPEvent(ev, sourceConn = null) {
    if (!ev || !ev.id || this.seenEventIds.has(ev.id)) return;
    this.seenEventIds.add(ev.id);
    if (this.roomCode && ev.roomCode && ev.roomCode !== this.roomCode) return;
    if (this.isHost && this.connections.length > 1) {
      const pkt = { type: "MP_EVENT", event: ev };
      for (let i = 0; i < this.connections.length; i++) {
        const c = this.connections[i];
        if (c && c.open && c !== sourceConn) { try { c.send(pkt); } catch (e) {} }
      }
    }
    if (ev.kind === "PLAYER_LEAVE" && ev.payload && ev.payload.name) {
      const st = this.getState();
      const lp = st.players && st.players[ev.payload.name];
      if (lp) { lp.online = false; lp.lastSeen = 0; lp.ridingDriver = ""; lp.carriedBy = ""; }
    }
    this.eventListeners.forEach(cb => { try { cb(ev); } catch (e) {} });
  },

  onMPEvent(cb) { this.eventListeners.push(cb); },

  getActiveRoomPlayers(myName) {
    const st = this.getState();
    const now = Date.now();
    const rc = this.roomCode || "";
    const me = myName || this.localPlayerName;
    const list = Object.values(st.players || {}).filter(p => {
      if (!p || !p.name) return false;
      if (p.name === me) return true;
      const fresh = (p.online !== false) && (now - (p.lastSeen || 0) < 15000);
      if (!fresh) return false;
      if (rc) return !p.roomCode || p.roomCode === rc;
      return true;
    });
    list.sort((a, b) => (a.name === me ? -1 : b.name === me ? 1 : a.name.localeCompare(b.name)));
    return list;
  },

  // LOCAL-ONLY PERSISTENCE (Saves progress to browser storage with ZERO network traffic or lag!)
  saveLocalStateOnly(mutator) {
    const state = this.getState();
    if (mutator) mutator(state);
    this._memState = state;
    try { localStorage.setItem(XYROX_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    return state;
  },

  saveState(state, broadcast = true) {
    this._memState = state;
    try {
      localStorage.setItem(XYROX_STORAGE_KEY, JSON.stringify(state));
      if (broadcast) {
        const pkt = { type: "STATE_UPDATE", state };
        if (XYROX_CHANNEL) XYROX_CHANNEL.postMessage(pkt);
        this.broadcastToPeers(pkt);
      }
      const fb = this.getFirebaseUrl();
      if (fb) fetch(`${fb}/xyrox_state_v20.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(state) }).catch(() => {});
    } catch (e) {}
  },

  updateState(mutator) {
    const state = this.getState(); mutator(state); this.saveState(state, true); this.notifyListeners(state); return state;
  },

  notifyListeners(state) { this.listeners.forEach(cb => { try { cb(state); } catch (e) {} }); },
  onDisconnect(cb) { this.disconnectListeners.push(cb); },
  triggerDisconnect(reason) { this.disconnectListeners.forEach(cb => { try { cb(reason); } catch (e) {} }); },

  onSync(callback) {
    this.listeners.push(callback);
    if (XYROX_CHANNEL && !this._channelBound) {
      this._channelBound = true;
      XYROX_CHANNEL.onmessage = (ev) => {
        const d = ev.data;
        if (!d) return;
        if (d.type === "PLAYER_DELTA") { this.applyPlayerDelta(d.name, d.data, null); }
        else if (d.type === "MP_EVENT") { this.handleIncomingMPEvent(d.event, null); }
        else if (d.type === "STATE_UPDATE") {
          const merged = this.mergeIncomingState(d.state);
          this.notifyListeners(merged);
        }
      };
    }
    if (!this._storageBound) {
      this._storageBound = true;
      window.addEventListener("storage", (ev) => {
        if (ev.key === XYROX_STORAGE_KEY && ev.newValue) {
          try { const merged = this.mergeIncomingState(JSON.parse(ev.newValue)); this.notifyListeners(merged); } catch (e) {}
        }
      });
    }
    if (!this._fbBound) {
      this._fbBound = true;
      setInterval(() => {
        const fb = this.getFirebaseUrl(); if (!fb) return;
        fetch(`${fb}/xyrox_state_v20.json`).then(r => r.json()).then(data => {
          if (data && data.players) { const merged = this.mergeIncomingState(data); this.notifyListeners(merged); }
        }).catch(() => {});
      }, 3200);
    }
  },

  // ---------------- CITIZEN AUTH (USERNAME + PASSWORD + GENDER) ----------------
  findPlayerKeyInsensitive(st, name) {
    const low = name.trim().toLowerCase();
    return Object.keys(st.players || {}).find(k => k.toLowerCase() === low) || null;
  },

  registerCitizen(username, password, outfitColor = "#38bdf8", gender = "male") {
    const cleanName = (username || "").trim(), cleanPass = (password || "").trim();
    if (cleanName.length < 2) return { ok: false, msg: "Username must be at least 2 characters." };
    if (cleanPass.length < 4) return { ok: false, msg: "Password must be at least 4 characters." };
    if (cleanName.toLowerCase() === "anwar sath") return { ok: false, msg: "Anwar Sath is reserved for anwar.html!" };
    const st = this.getState();
    if (this.findPlayerKeyInsensitive(st, cleanName)) return { ok: false, msg: `Account '${cleanName}' already exists! Use LOGIN.` };

    const g = (gender === "female") ? "female" : "male";
    this.updateState(s => {
      s.players[cleanName] = {
        name: cleanName, passwordHash: hashPassword(cleanPass), isVIP: false, gender: g,
        money: 2500, plate: "XYR " + Math.floor(100 + Math.random() * 899),
        outfitColor: outfitColor || (g === "female" ? "#ec4899" : "#38bdf8"), glasses: "none",
        wanted: 0, jailed: false, region: "xyrox", roomCode: "",
        inInteriorId: "", intX: 0, intY: 0, intZ: 0, intRotY: 0,
        posture: "stand", bedSlot: -1, animalForm: "", carriedBy: "", tinyCar: false, spaceSuit: false, pendingMorph: null,
        ridingDriver: "", ridingSeat: 0, moving: false, vx: 0, vz: 0, evaX: 0, evaY: 12.5, evaZ: -16.5,
        homeCustom: Object.assign({}, DEFAULT_HOME_CITIZEN),
        houses: [cleanName + "'s Modern Home"],
        cars: ["Electric City Scooter"],
        businesses: [],
        unlockedZones: ["Xyrox City Downtown", "Emerald Forest & Village"],
        parkedVehicles: [
          { id: "pv_" + Date.now(), name: "Electric City Scooter", color: 0x06b6d4, plate: "XYR 101", region: "xyrox", x: -156, z: 165, rotY: 0 }
        ],
        x: -175, y: 0, z: 185, rotY: 0, inCarName: "", carColor: 0x06b6d4, online: true, lastSeen: Date.now()
      };
      s.news.unshift(`NEW CITIZEN: ${cleanName} (${g.toUpperCase()}) moved into a 2-floor home in Xyrox City!`);
      if (s.news.length > 16) s.news.pop();
    });
    return { ok: true, name: cleanName, msg: `Welcome ${cleanName}! Your 2-floor home & garage are ready!` };
  },

  loginCitizen(username, password) {
    const cleanName = (username || "").trim(), cleanPass = (password || "").trim();
    if (!cleanName || !cleanPass) return { ok: false, msg: "Enter both Username and Password." };
    if (cleanName.toLowerCase() === "anwar sath") return { ok: false, msg: "Anwar Sath logs in via anwar.html." };
    const st = this.getState(), exactKey = this.findPlayerKeyInsensitive(st, cleanName);
    if (!exactKey) return { ok: false, msg: `Account '${cleanName}' not found! Tap CREATE NEW ACCOUNT.` };
    const acc = st.players[exactKey];
    if (acc.passwordHash && acc.passwordHash !== hashPassword(cleanPass)) return { ok: false, msg: "Incorrect Password!" };
    return { ok: true, name: exactKey, msg: `Welcome back, ${exactKey}!` };
  },

  resetCitizenPassword(username, newPass) {
    if (!newPass || newPass.length < 4) return false;
    this.updateState(st => { if (st.players[username]) st.players[username].passwordHash = hashPassword(newPass); });
    return true;
  },

  // ---------------- MULTIPLAYER FAMILY BABY HELPERS ----------------
  spawnBaby(parentA, parentB, region, inInteriorId, x, y, z) {
    let created = null;
    this.updateState(st => {
      st.mpBabies = st.mpBabies || [];
      st.mpBabies = st.mpBabies.filter(b => !(b.parents.includes(parentA) && b.parents.includes(parentB)));
      created = {
        id: "baby_" + Date.now(),
        parents: [parentA, parentB],
        followParent: parentA,
        region: region || "xyrox",
        inInteriorId: inInteriorId || "",
        x: Math.round(x), y: Number(y.toFixed(2)), z: Math.round(z),
        outfitColor: ["#facc15", "#38bdf8", "#f472b6", "#4ade80"][Math.floor(Math.random() * 4)],
        createdAt: Date.now()
      };
      st.mpBabies.push(created);
      st.news.unshift(`FAMILY NEWS: A cute baby arrived for ${parentA} & ${parentB}! "I am your baby!"`);
      if (st.news.length > 16) st.news.pop();
    });
    return created;
  },

  switchBabyFollowParent(babyId, newParent) {
    this.updateState(st => {
      const b = (st.mpBabies || []).find(x => x.id === babyId);
      if (b && b.parents.includes(newParent)) b.followParent = newParent;
    });
  },

  removeBabiesForPlayer(playerName) {
    let removed = false;
    this.updateState(st => {
      const before = (st.mpBabies || []).length;
      st.mpBabies = (st.mpBabies || []).filter(b => !b.parents.includes(playerName));
      removed = st.mpBabies.length < before;
    });
    return removed;
  },

  // ---------------- PEERJS / WEBRTC MULTIPLAYER WITH 6-STUN ICE, PING & AUTO-RECONNECT ----------------
  broadcastToPeers(payload, exceptConn = null) {
    for (let i = 0; i < this.connections.length; i++) {
      const conn = this.connections[i];
      if (conn && conn.open && conn !== exceptConn) {
        try { conn.send(payload); } catch (e) {}
      }
    }
  },

  _startPingMonitor() {
    if (this._pingTimer) clearInterval(this._pingTimer);
    this._pingTimer = setInterval(() => {
      const openConns = this.connections.filter(c => c && c.open);
      if (!openConns.length) { this.pingMs = 0; return; }
      const now = Date.now();
      openConns.forEach(c => { try { c.send({ type: "MP_PING", ts: now }); } catch (e) {} });
    }, 3000);
  },

  _stopPingMonitor() {
    if (this._pingTimer) { clearInterval(this._pingTimer); this._pingTimer = null; }
    this.pingMs = 0;
  },

  _bindPeerConn(conn) {
    conn.on("data", (data) => {
      if (!data) return;
      if (data.type === "MP_PING") {
        try { conn.send({ type: "MP_PONG", ts: data.ts }); } catch (e) {}
      } else if (data.type === "MP_PONG") {
        const rtt = Math.max(1, Math.min(999, Date.now() - (data.ts || Date.now())));
        this.pingMs = this.pingMs ? Math.round(this.pingMs * 0.65 + rtt * 0.35) : rtt;
      } else if (data.type === "PLAYER_DELTA") {
        this.applyPlayerDelta(data.name, data.data, conn);
      } else if (data.type === "MP_EVENT") {
        this.handleIncomingMPEvent(data.event, conn);
      } else if (data.type === "STATE_UPDATE") {
        const merged = this.mergeIncomingState(data.state);
        this.notifyListeners(merged);
        if (this.isHost) this.broadcastToPeers({ type: "STATE_UPDATE", state: merged }, conn);
      }
    });
    conn.on("error", (err) => {
      console.warn("MP data channel warning:", err);
    });
  },

  _tryPeerSignalingReconnect() {
    if (this._manualDisconnect || !this.peer || this.peer.destroyed) return;
    if (this._reconnectAttempts >= 5) {
      this.connStatus = "local";
      this.triggerDisconnect("peer_disconnected");
      return;
    }
    this._reconnectAttempts++;
    this.connStatus = "reconnecting";
    setTimeout(() => {
      try {
        if (this.peer && !this.peer.destroyed && this.peer.disconnected) this.peer.reconnect();
      } catch (e) {}
    }, 1000 * this._reconnectAttempts);
  },

  disconnectMultiplayer(playerName) {
    this._manualDisconnect = true;
    this._stopPingMonitor();
    try {
      if (playerName) this.sendMPEvent("PLAYER_LEAVE", { name: playerName });
      this.connections.forEach(c => { try { c.close(); } catch (e) {} });
      this.connections = [];
      if (this.peer) { try { this.peer.destroy(); } catch (e) {} this.peer = null; }
      this.roomCode = null; this.isHost = false; this.connStatus = "local";
    } catch (e) {}
    if (playerName) {
      this.saveLocalStateOnly(st => {
        if (st.players[playerName]) {
          st.players[playerName].online = false;
          st.players[playerName].roomCode = "";
          st.players[playerName].ridingDriver = "";
          st.players[playerName].carriedBy = "";
        }
        st.mpBabies = (st.mpBabies || []).filter(b => !b.parents.includes(playerName));
      });
    }
    this.triggerDisconnect("manual");
  },


  // On-demand multi-CDN PeerJS loader so HOST/JOIN never fail if CDN was slow!
  ensurePeerJS(cb) {
    if (typeof window.Peer !== "undefined") { cb(true); return; }
    const urls = [
      "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js",
      "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js"
    ];
    let done = false;
    const finish = (ok) => { if (done) return; done = true; cb(ok); };
    let waitTicks = 0;
    const tryLoad = (idx) => {
      if (done) return;
      if (typeof window.Peer !== "undefined") { finish(true); return; }
      if (idx >= urls.length) { finish(false); return; }
      const s = document.createElement("script");
      s.src = urls[idx];
      s.async = true;
      const t = setTimeout(() => { try { s.remove(); } catch (e) {} tryLoad(idx + 1); }, 5500);
      s.onload = () => { clearTimeout(t); if (typeof window.Peer !== "undefined") finish(true); else tryLoad(idx + 1); };
      s.onerror = () => { clearTimeout(t); tryLoad(idx + 1); };
      document.head.appendChild(s);
    };
    const poll = setInterval(() => {
      waitTicks++;
      if (typeof window.Peer !== "undefined") { clearInterval(poll); finish(true); }
      else if (waitTicks >= 8) { clearInterval(poll); tryLoad(0); }
    }, 150);
  },

  hostRoom(customCode, onReady) {
    this.ensurePeerJS((loaded) => {
      if (!loaded || typeof window.Peer === "undefined") {
        onReady({ ok: false, msg: "Could not load PeerJS (check internet). Local same-device multi-tab sync still works!" });
        return;
      }
      this._doHostRoom(customCode, onReady);
    });
  },

  _doHostRoom(customCode, onReady) {
    this._manualDisconnect = false;
    this._reconnectAttempts = 0;
    this._stopPingMonitor();
    if (this.peer) { try { this.peer.destroy(); } catch (e) {} this.peer = null; this.connections = []; }

    const raw = (customCode || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
    const code = raw.length >= 3 ? raw : ("XYROX-" + Math.floor(1000 + Math.random() * 9000));
    let settled = false;
    const finish = (res) => { if (settled) return; settled = true; clearTimeout(to); onReady(res); };
    const to = setTimeout(() => {
      this.connStatus = "local";
      finish({ ok: false, msg: "Host timed out (check internet & try again)." });
    }, 12000);

    this.connStatus = "connecting";
    try {
      const useSecure = (typeof location !== "undefined" && location.protocol === "https:");
      this.peer = new Peer(code, { secure: useSecure, config: PEER_ICE_CONFIG, pingInterval: 5000, debug: 0 });
      this.peer.on("open", (id) => {
        this.roomCode = id; this.isHost = true; this.connStatus = "connected"; this._reconnectAttempts = 0;
        this._startPingMonitor();
        if (this.localPlayerName) {
          this.saveLocalStateOnly(st => { if (st.players[this.localPlayerName]) st.players[this.localPlayerName].roomCode = id; });
        }
        finish({ ok: true, code: id, msg: `Room Hosted! Share Code or Invite Link: ${id}` });
      });
      this.peer.on("connection", (conn) => {
        this.connections.push(conn);
        this._bindPeerConn(conn);
        conn.on("open", () => {
          this._lastSentAppHash = "";
          conn.send({ type: "STATE_UPDATE", state: this.getState() });
          this.notifyListeners(this.getState());
          setTimeout(() => {
            this.sendMPEvent("HOST_WELCOME", { hostName: this.localPlayerName, roomCode: this.roomCode });
          }, 260);
        });
        conn.on("close", () => {
          const goneName = conn._playerName || "";
          this.connections = this.connections.filter(c => c !== conn);
          if (goneName) {
            const st = this.getState();
            if (st.players[goneName]) { st.players[goneName].online = false; st.players[goneName].lastSeen = 0; }
            this.sendMPEvent("PLAYER_LEAVE", { name: goneName });
          }
          this.triggerDisconnect("peer_closed");
        });
      });
      this.peer.on("disconnected", () => this._tryPeerSignalingReconnect());
      this.peer.on("error", (err) => {
        const kind = (err && err.type) ? err.type : "network";
        if (kind === "unavailable-id") {
          finish({ ok: false, msg: `Room Code "${code}" is already active! Leave blank for a new code, or tap JOIN.` });
        } else {
          finish({ ok: false, msg: "Room error: " + kind });
        }
      });
    } catch (e) { finish({ ok: false, msg: "Could not host room." }); }
  },

  joinRoom(code, onReady) {
    const target = (code || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
    if (!target) { onReady({ ok: false, msg: "Please enter a Room Code (e.g. XYROX-1234)!" }); return; }
    this.ensurePeerJS((loaded) => {
      if (!loaded || typeof window.Peer === "undefined") {
        onReady({ ok: false, msg: "Could not load PeerJS (check internet & try again)." });
        return;
      }
      this._doJoinRoom(target, onReady);
    });
  },

  _doJoinRoom(code, onReady) {
    const target = (code || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
    if (!target) { onReady({ ok: false, msg: "Enter Room Code!" }); return; }

    this._manualDisconnect = false;
    this._reconnectAttempts = 0;
    this._stopPingMonitor();
    if (this.peer) { try { this.peer.destroy(); } catch (e) {} this.peer = null; this.connections = []; }

    let settled = false;
    const finish = (res) => { if (settled) return; settled = true; clearTimeout(to); onReady(res); };
    const to = setTimeout(() => {
      if (!settled) {
        this.connStatus = "local";
        try { if (this.peer) this.peer.destroy(); } catch (e) {}
        this.peer = null;
        finish({ ok: false, msg: `Could not reach Room "${target}" (check code or ask host to re-host).` });
      }
    }, 12000);

    this.connStatus = "connecting";
    try {
      const useSecure = (typeof location !== "undefined" && location.protocol === "https:");
      this.peer = new Peer(undefined, { secure: useSecure, config: PEER_ICE_CONFIG, pingInterval: 5000, debug: 0 });
      this.peer.on("open", () => {
        const conn = this.peer.connect(target, { reliable: true, serialization: "json" });
        this._bindPeerConn(conn);
        conn.on("open", () => {
          this.connections = [conn]; this.roomCode = target; this.isHost = false; this.connStatus = "connected"; this._reconnectAttempts = 0;
          this._startPingMonitor();
          this._lastSentAppHash = "";
          if (this.localPlayerName) {
            const st = this.getState();
            if (st.players[this.localPlayerName]) {
              st.players[this.localPlayerName].roomCode = target;
              st.players[this.localPlayerName].online = true;
              st.players[this.localPlayerName].lastSeen = Date.now();
            }
            conn.send({ type: "STATE_UPDATE", state: st });
          }
          this.sendMPEvent("FRIEND_JOINED", { playerName: this.localPlayerName, roomCode: target });
          finish({ ok: true, code: target, msg: `Joined Room ${target}! Smooth Co-Op Active!` });
        });
        conn.on("close", () => {
          this.connections = this.connections.filter(c => c !== conn);
          if (!this._manualDisconnect && this.roomCode && this._reconnectAttempts < 3) {
            this._reconnectAttempts++;
            this.connStatus = "reconnecting";
            setTimeout(() => {
              if (!this._manualDisconnect && this.roomCode) {
                this.joinRoom(target, () => {});
              }
            }, 1600 * this._reconnectAttempts);
          } else {
            this.roomCode = null; this.connStatus = "local"; this._stopPingMonitor();
            this.triggerDisconnect("host_closed");
          }
        });
      });
      this.peer.on("disconnected", () => this._tryPeerSignalingReconnect());
      this.peer.on("error", (err) => {
        const kind = (err && err.type) ? err.type : "network";
        const msg = kind === "peer-unavailable" ? `Room "${target}" not found! Check spelling or ask host to tap HOST.` : ("Join error: " + kind);
        finish({ ok: false, msg });
      });
    } catch (e) { finish({ ok: false, msg: "Could not join room." }); }
  },

  transferMoney(fromName, toName, amount, note = "Live Transfer") {
    amount = Math.floor(Number(amount)); if (isNaN(amount) || amount <= 0) return { ok: false, msg: "Invalid amount!" };
    let res = { ok: false, msg: "Player not found!" };
    this.updateState((st) => {
      const s = st.players[fromName], r = st.players[toName];
      if (!s || !r) return; if (s.money < amount) { res = { ok: false, msg: "Insufficient balance!" }; return; }
      s.money -= amount; r.money += amount;
      st.transactions.unshift({ id: "tx_" + Date.now(), from: fromName, to: toName, amount, type: "CASH", note, time: new Date().toLocaleTimeString() });
      if (st.transactions.length > 50) st.transactions.pop();
      st.news.unshift(`${fromName} transferred $${amount.toLocaleString()} to ${toName}!`);
      res = { ok: true, msg: `Sent $${amount.toLocaleString()} to ${toName}!` };
    });
    return res;
  },

  giftAsset(fromName, toName, assetType, assetName) {
    let res = { ok: false, msg: "Transfer failed!" };
    this.updateState((st) => {
      const s = st.players[fromName], r = st.players[toName]; if (!s || !r) return;
      const key = assetType === "car" ? "cars" : assetType === "house" ? "houses" : "businesses";
      s[key] = s[key] || []; r[key] = r[key] || [];
      if (!s[key].includes(assetName)) { res = { ok: false, msg: "Not owned!" }; return; }
      if (!s.isVIP) s[key] = s[key].filter(x => x !== assetName);
      if (!r[key].includes(assetName)) r[key].push(assetName);
      st.transactions.unshift({ id: "tx_" + Date.now(), from: fromName, to: toName, amount: 0, type: assetType.toUpperCase(), note: `Gifted ${assetName}`, time: new Date().toLocaleTimeString() });
      st.news.unshift(`${fromName} gifted ${assetName} to ${toName}!`);
      res = { ok: true, msg: `Gifted ${assetName} to ${toName}!` };
    });
    return res;
  },

  pushNews(text) { this.updateState((st) => { st.news.unshift(text); if (st.news.length > 16) st.news.pop(); }); },
  sendChat(sender, text) {
    if (!text || !text.trim()) return;
    const clean = text.trim();
    this.saveLocalStateOnly((st) => { st.chat.push({ sender, text: clean, time: new Date().toLocaleTimeString() }); if (st.chat.length > 45) st.chat.shift(); });
    this.sendMPEvent("CHAT_BUBBLE", { sender, text: clean });
  }
};
