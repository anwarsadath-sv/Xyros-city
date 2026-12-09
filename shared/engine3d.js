
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v7 — CORE ENGINE
// GTA Dynamic Chunk Streaming | Persistent Parked Cars | Bike Auto-Helmet
// Live 3D Home Editor | Airport Security -> Flight Cutscene -> Hyper City
// ============================================================

(function() {
  const _missingAssets = [];
  if (typeof THREE === "undefined") _missingAssets.push("Three.js (CDN)");
  if (!window.XYROX_DATA) _missingAssets.push("shared/world_data.js");
  if (!window.XyroxWorld3D) _missingAssets.push("shared/world3d.js");
  if (!window.XYROX_ICONS) _missingAssets.push("shared/icons.js");
  if (!window.XyroxShaders) _missingAssets.push("shared/shaders.js");
  if (!window.XyroxPhysics) _missingAssets.push("shared/physics.js");
  if (!window.XyroxVehicles3D) _missingAssets.push("shared/vehicles3d.js");
  if (!window.XyroxStreamer) _missingAssets.push("shared/streamer.js");
  if (!window.XyroxBioMorph) _missingAssets.push("shared/biomorph.js");
  if (_missingAssets.length > 0) {
    const ltxt = document.getElementById("introLoadText");
    if (ltxt) {
      ltxt.style.color = "#fca5a5";
      ltxt.innerHTML = "Missing: " + _missingAssets.join(", ") + ' — <a href="javascript:location.reload()" style="color:#38bdf8;text-decoration:underline;font-weight:800;">TAP TO RETRY</a>';
    }
    console.error("Xyrox v41.0 missing assets:", _missingAssets);
    return;
  }

  const DATA = window.XYROX_DATA;
  const W3D = window.XyroxWorld3D;
  const SHD = window.XyroxShaders;
  const ICO = window.XYROX_ICONS;
  const PHYS = window.XyroxPhysics;
  const STR = window.XyroxStreamer;
  const BIO = window.XyroxBioMorph;
  const WR = window.XyroxWardrobe;
  const SPACE = window.XyroxSpace3D;
  const MINI = window.XyroxMiniWorld;
  const MP = window.XyroxMP;
  const WORLD_LIMIT = DATA.WORLD_LIMIT;

  const G = {
    started: false,
    paused: false,
    introAngle: 0,
    regionId: "xyrox",          // "xyrox" | "hyper"
    prefs: window.XyroxSync.getLocalPrefs(),
    worldState: window.XyroxSync.getState(),

    // Interior & Airport State
    inInterior: false,
    currentBuilding: null,
    interiorObj: null,
    exteriorSavedPos: { x: 0, z: 0 },
    nearHotspot: null,
    posture: "stand",
    airportState: { hasTicket: false, securityCleared: false },
    spacePrep: { checkedIn: false, moonSimActive: false },
    space: { active: false, phase: "idle", t: 0, viewMode: "cabin", stageSplit: false, cosmosObj: null, cabinObj: null, rocketMesh: null, evaMesh: null, tetherLine: null, evaPos: { x: 0, y: 1.5, z: 7.5 }, splitOffset: 0, padRocket: null, padGantry: null, crewList: [], gantryCrewMeshes: [] },
    moonObj: null,

    // Flight Cutscene State (Boarding Cabin -> Cruise [Indoor/Outdoor Switchable] -> Runway Touchdown Landing!)
    flight: { active: false, phase: "boarding", progress: 0, destRegion: "hyper", planeMesh: null, cabinGroup: null, viewMode: "indoor", landSmokeDone: false },
    // Selective Premium Animation State (Taxi Key Handover, Airport Security Scan, Bus Boarding, Taxi Pickup)
    animSeq: null,
    // Full Taxi Career & Live Turn-by-Turn GPS Mission State
    taxiJob: { active: false, uniformOn: false, stage: "idle", passengerName: "", pickup: null, dropoff: null, passengerMesh: null, dropRing: null, dropBeam: null, fare: 0, tripsDone: 0 },
    // Romantic Co-Sleep 3D Hearts
    coSleepHearts: [],
    coSleepMoodActive: false,
    coSleepLight: null,
    coSleepBlanket: null,
    _romAudioTimer: null,
    _romChordStep: 0,
    _lastPosturePartnerKey: "",
    chemProjectiles: [],
    lastPendingMorphTs: 0,
    carriedBaby: null,
    nearCarryBaby: null,
    nearFrozenFriend: null,
    rescueMedic: null,
    taxiRouteGroup: null,
    taxiRoutePts: [],
    taxiRouteChevrons: [],
    navRouteGroup: null,
    navRoutePts: [],
    navRouteChevrons: [],
    lastCustomHash: "",
    _camTargetVec: new THREE.Vector3(),
    _evaV1: new THREE.Vector3(0, 15.0, -21.2),
    _evaV2: new THREE.Vector3(),
    _evaV3: new THREE.Vector3(),
    _mpPrevX: 0, _mpPrevZ: 0, _mpLastSendMs: 0, _mpVx: 0, _mpVz: 0,

    player: {
      name: "Guest", isVIP: false, gender: "male",
      x: -175, y: 0, z: 185, vy: 0, rotY: 0, visualRotY: 0, speed: 0, steerAngle: 0, bikeLean: 0, carPitch: 0, bodyRoll: 0, bodyDive: 0, suspY: 0, suspVy: 0, driftSlip: 0, curFov: 65, moveBlend: 0, landSquash: 0, wasAirborne: false, wasOnRamp: false,
      hp: 100, stamina: 100, hunger: 100, wanted: 0, jailed: false, jailTimer: 0,
      money: 2500, outfitColor: "#38bdf8", glasses: "none", plate: "XYR 101",
      custom: null,
      homeCustom: null,
      inCar: null, stolenCar: false, headlightsOn: false, helmetOn: false,
      ridingDriver: "", ridingSeat: 0, ridingCamMode: 0, ridingYawOff: 0, ridingGrace: 0, bedSlot: -1, bedRef: null,
      cars: [], houses: [], businesses: [],
      parkedVehicles: [],       // Persistent parked cars/bikes that NEVER vanish!
      unlockedZones: ["Xyrox City Downtown", "Emerald Forest & Village"],
      weapons: ["fists"], activeWeapon: "fists", shootCooldown: 0,
      animalForm: "", carriedBy: "", spaceSuit: false, drinkVials: {}, chemAmmo: {}, activeBioGun: "",
      licenses: { driving: false, flying: false },
      goldPhone: false, camMode: 0,
      camYaw: 0, camPitch: 0.2,
      portfolio: {}, gallery: [], crimesCommitted: 0,
      danceTimer: 0, punchTimer: 0, punchSide: 0, recoilKick: 0, isDead: false, scopeActive: false, gear: "D", wipersOn: false, wiperPhase: 0, turnSignal: "", rearMirrorOn: true, indoorLookYaw: 0, indoorLookPitch: -0.05, bedMood: false, radioOn: false, walkCycle: 0, sprintLock: false
    },
    keys: {},
    joy: { active: false, x: 0, y: 0 },
    steerWheel: { active: false, deg: 0, turn: 0 },
    touchCar: { gas: false, brake: false, drift: false, left: false, right: false, nos: false, heliUp: false, heliDown: false },
    waypoint: null,

    scene: null, camera: null, rearCam: null, renderer: null, carDmgCooldown: 0,
    exteriorGroup: null, regionContentGroup: null, chunkGroup: null, chunkMgr: null,
    skyDome: null, oceanMat: null, poolWaterMat: null, roadMat: null, roadMaterials: [],
    sunLight: null, hemiLight: null, fillLight: null,
    playerMesh: null, fpsModel: null, cockpitMesh: null, vehicleMesh: null,
    buildingMeshes: {}, customHouseGroup: null, parkedGroup: null, parkedMeshes: [],
    staticAABBs: [], staticCircles: [], staticSurfaces: [], spiralMountains: [], fallingProps: [], burningWrecks: [], crashCooldown: 0, camShake: 0, damageCooldown: 0, policeHitCooldown: 0,
    remoteGroup: null, babyGroup: null, remotePlayers: {}, babyMeshes: {}, nearFriendVehicle: null,
    npcs: [], traffic: [], policeCars: [], treasures: [], fountains: [],
    busStops: [], cityBuses: [], streetCars: [], parkObj: null, zooObj: null, turfObj: null, soccerBall: null, turfScore: { home: 0, away: 0 },
    particles: [], tracers: [], cashDrops: [], clouds: [], weatherMesh: null,
    nearBuilding: null, nearCustomHouse: null, nearNpc: null, nearParkedCar: null, nearTrafficCar: null, nearStreetCar: null, nearBusStop: null, nearCityBus: null,
    miniWorldObj: null, mysteriousTrees: [], customMysteriousTrees: [], nearMysteriousTree: null, miniMount: null, nearMiniCreature: null, nearMysteriousInnerDoor: null, nearMiniHutDoor: false, nearMiniHutBed: false, nearMiniReturn: false, nearMiniRelic: null, nearMiniMirror: null, nearMiniHourglass: false, nearMiniChest: false, nearMiniFaceTree: false, nearMiniLanterns: false, nearMiniRubik: false, nearMiniUlta: false, nearMiniFerris: false, nearMiniSwing: false, nearMiniSlide: false, nearMiniCannon: false, nearMiniFishing: false, nearMiniFruit: null, nearMiniSpire: false, nearMiniWatch: false, nearMiniTeacup: false, nearMiniChess: false, nearMiniDandelion: null, nearMiniLollipop: null, nearMiniLotus: false, nearMiniGiant: null, miniActivity: null, miniBuffs: { speedUntil: 0, jumpUntil: 0, glideUntil: 0 }, miniShockwaves: [], miniBounceCd: 0, miniHealCd: 0, miniReturnHome: { region: "xyrox", x: 239, z: -51 },
    audioCtx: null, radioInterval: null,
    fpsFrames: 0, fpsLast: performance.now(), fpsVal: 60, activeChunks: 0, streamStats: { chunks: 0, detailBuildings: 0, lodBuildings: 0, queueLen: 0 },
    isNightCached: false, shaderTime: 0
  };

  function getRegion() { return DATA.REGIONS[G.regionId] || DATA.REGIONS.xyrox; }
  function getExteriorGroundY(x, z) {
    if (G.inInterior) return 0;
    const reg = getRegion();
    return (PHYS && PHYS.getSurfaceY) ? PHYS.getSurfaceY(x, z, G.staticSurfaces, reg ? reg.roadLines : null) : 0;
  }

  // ---------------- LANDSCAPE FULLSCREEN LOCK ----------------
  window.enterLandscapeFullscreen = function(dismissPortrait = false) {
    if (dismissPortrait) document.body.classList.add("allow-portrait");
    const docEl = document.documentElement;
    try {
      const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.msRequestFullscreen;
      if (req && !document.fullscreenElement) {
        const p = req.call(docEl);
        if (p && p.then) p.then(() => { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); }).catch(() => {});
      } else if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => {});
      }
    } catch (e) {}
  };
  window.toggleFullscreenBtn = function() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else window.enterLandscapeFullscreen(true);
  };

  // ---------------- AUDIO ENGINE ----------------
  function ensureAudio() {
    if (!G.audioCtx) { try { G.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (G.audioCtx && G.audioCtx.state === "suspended") G.audioCtx.resume().catch(() => {});
  }
  function playSFX(type) {
    if (G.prefs.sfxVol <= 0.02) return;
    ensureAudio(); if (!G.audioCtx) return;
    const now = G.audioCtx.currentTime, vol = G.prefs.sfxVol * 0.14;
    try {
      const osc = G.audioCtx.createOscillator(), gain = G.audioCtx.createGain();
      if (type === "horn") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(340, now); gain.gain.setValueAtTime(vol, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.36); }
      else if (type === "shoot") { osc.type = "square"; osc.frequency.setValueAtTime(240, now); osc.frequency.exponentialRampToValueAtTime(45, now + 0.11); gain.gain.setValueAtTime(vol * 1.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.13); }
      else if (type === "boom") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(95, now); osc.frequency.exponentialRampToValueAtTime(22, now + 0.45); gain.gain.setValueAtTime(vol * 1.8, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.48); }
      else if (type === "cash" || type === "scan_ok") { osc.type = "sine"; osc.frequency.setValueAtTime(880, now); osc.frequency.setValueAtTime(1320, now + 0.08); gain.gain.setValueAtTime(vol, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.25); }
      else if (type === "scan_fail") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(200, now); osc.frequency.setValueAtTime(140, now + 0.12); gain.gain.setValueAtTime(vol * 1.3, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.34); }
      else if (type === "door") { osc.type = "triangle"; osc.frequency.setValueAtTime(320, now); osc.frequency.exponentialRampToValueAtTime(520, now + 0.16); gain.gain.setValueAtTime(vol * 0.8, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.19); }
      else if (type === "crash") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(115, now); osc.frequency.exponentialRampToValueAtTime(34, now + 0.16); gain.gain.setValueAtTime(vol * 1.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.19); }
      else if (type === "jump") { osc.type = "triangle"; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(440, now + 0.13); gain.gain.setValueAtTime(vol * 0.7, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.15); }
      else if (type === "splash") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(760, now); osc.frequency.exponentialRampToValueAtTime(140, now + 0.28); gain.gain.setValueAtTime(vol * 1.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.31); }
      else if (type === "rocket") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(58, now); osc.frequency.exponentialRampToValueAtTime(34, now + 0.65); gain.gain.setValueAtTime(vol * 1.9, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.70); }
      else if (type === "morph") { osc.type = "sine"; osc.frequency.setValueAtTime(160, now); osc.frequency.exponentialRampToValueAtTime(640, now + 0.45); gain.gain.setValueAtTime(vol * 1.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52); osc.connect(gain); gain.connect(G.audioCtx.destination); osc.start(now); osc.stop(now + 0.54); }
      else if (type === "vortex") {
        // Mystical Oz-style shimmering ethereal portal chord sweep!
        [220, 329.6, 440, 659.2, 880].forEach((fr, idx) => {
          const o2 = G.audioCtx.createOscillator(), g2 = G.audioCtx.createGain();
          o2.type = idx % 2 === 0 ? "sine" : "triangle";
          o2.frequency.setValueAtTime(fr * 0.72, now + idx * 0.14);
          o2.frequency.exponentialRampToValueAtTime(fr * 1.45, now + 1.9);
          g2.gain.setValueAtTime(0.001, now + idx * 0.14);
          g2.gain.linearRampToValueAtTime(vol * 0.65, now + idx * 0.14 + 0.35);
          g2.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
          o2.connect(g2); g2.connect(G.audioCtx.destination);
          o2.start(now + idx * 0.14); o2.stop(now + 2.25);
        });
      }
    } catch (e) {}
  }
  window.xyroxPlaySFX = playSFX;

  // ---------------- v11.0 MOOD VOICE, BABY VOICE & CINEMATIC SFX ----------------
  function speakVoiceLine(text, pitch = 1.15, rate = 0.96, volMult = 0.85) {
    if (G.prefs.sfxVol <= 0.02) return;
    try {
      if (typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US"; u.pitch = pitch; u.rate = rate; u.volume = Math.min(1, G.prefs.sfxVol * volMult);
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  // ---------------- v41.0 PROCEDURAL SENSUAL & ROMANTIC MOOD SOUND ENGINE ----------------
  function playBedCreakSFX(volScale = 1.0) {
    if (G.prefs.sfxVol <= 0.02) return;
    ensureAudio(); if (!G.audioCtx) return;
    const ctx = G.audioCtx, now = ctx.currentTime, vol = G.prefs.sfxVol * 0.065 * volScale;
    try {
      const osc = ctx.createOscillator(), filt = ctx.createBiquadFilter(), gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(145 + Math.random() * 25, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(128, now + 0.30);
      filt.type = "bandpass"; filt.frequency.setValueAtTime(420, now); filt.Q.setValueAtTime(4.5, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.36);
    } catch (e) {}
  }

  function playSensualSighCue(intensity = 1.0) {
    if (G.prefs.sfxVol <= 0.02) return;
    ensureAudio(); if (!G.audioCtx) return;
    const ctx = G.audioCtx, now = ctx.currentTime, vol = G.prefs.sfxVol * 0.11 * intensity;
    try {
      // 1) Breathy Whisper Air Burst (filtered noise shaped like a soft sensual exhale!)
      const len = Math.floor(ctx.sampleRate * 0.95);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
      const noise = ctx.createBufferSource(); noise.buffer = buf;
      const nFilt = ctx.createBiquadFilter();
      nFilt.type = "bandpass"; nFilt.frequency.setValueAtTime(1350, now);
      nFilt.frequency.exponentialRampToValueAtTime(760, now + 0.85);
      nFilt.Q.setValueAtTime(2.6, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(vol * 0.55, now + 0.18);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
      noise.connect(nFilt); nFilt.connect(nGain); nGain.connect(ctx.destination);
      noise.start(now); noise.stop(now + 0.95);

      // 2) Dual-Formant Soft Vocal Sigh ("Mmm... ahh..." pitch contour with gentle vibrato!)
      const basePitch = 230 + Math.random() * 55;
      const vOsc = ctx.createOscillator(); vOsc.type = "triangle";
      vOsc.frequency.setValueAtTime(basePitch, now + 0.04);
      vOsc.frequency.linearRampToValueAtTime(basePitch * 1.24, now + 0.28);
      vOsc.frequency.exponentialRampToValueAtTime(basePitch * 0.78, now + 0.88);
      const vib = ctx.createOscillator(), vibG = ctx.createGain();
      vib.frequency.setValueAtTime(5.2, now); vibG.gain.setValueAtTime(5.5, now);
      vib.connect(vibG); vibG.connect(vOsc.frequency);
      const f1 = ctx.createBiquadFilter(); f1.type = "bandpass"; f1.frequency.setValueAtTime(720, now); f1.Q.setValueAtTime(3.2, now);
      const f2 = ctx.createBiquadFilter(); f2.type = "bandpass"; f2.frequency.setValueAtTime(1180, now); f2.Q.setValueAtTime(3.8, now);
      const vGain = ctx.createGain();
      vGain.gain.setValueAtTime(0.001, now + 0.04);
      vGain.gain.linearRampToValueAtTime(vol * 0.88, now + 0.24);
      vGain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
      vOsc.connect(f1); vOsc.connect(f2);
      f1.connect(vGain); f2.connect(vGain);
      vGain.connect(ctx.destination);
      vOsc.start(now + 0.04); vOsc.stop(now + 0.95);
      vib.start(now + 0.04); vib.stop(now + 0.95);

      // 3) Warm Heartbeat Sub-Pulse ("lub-dub")
      [0.0, 0.24].forEach((off, idx) => {
        const hb = ctx.createOscillator(), hbg = ctx.createGain();
        hb.type = "sine";
        hb.frequency.setValueAtTime(idx === 0 ? 58 : 50, now + off);
        hb.frequency.exponentialRampToValueAtTime(34, now + off + 0.16);
        hbg.gain.setValueAtTime(0.001, now + off);
        hbg.gain.linearRampToValueAtTime(vol * (idx === 0 ? 1.05 : 0.75), now + off + 0.025);
        hbg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.19);
        hb.connect(hbg); hbg.connect(ctx.destination);
        hb.start(now + off); hb.stop(now + off + 0.21);
      });
    } catch (e) {}
  }

  function playRomanticChordStep(stepIdx) {
    if (G.prefs.sfxVol <= 0.02) return;
    ensureAudio(); if (!G.audioCtx) return;
    const ctx = G.audioCtx, now = ctx.currentTime, vol = G.prefs.sfxVol * 0.055;
    // Sultry Velvet Slow-Jam Chords: Fmaj7 -> Dm9 -> Bbmaj7 -> C9
    const chords = [
      [174.61, 220.00, 261.63, 329.63, 392.00],
      [146.83, 220.00, 261.63, 329.63, 349.23],
      [116.54, 174.61, 220.00, 293.66, 349.23],
      [130.81, 196.00, 233.08, 293.66, 329.63]
    ];
    const notes = chords[stepIdx % chords.length];
    notes.forEach((freq, idx) => {
      try {
        const osc = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        lp.type = "lowpass"; lp.frequency.setValueAtTime(920, now);
        lp.frequency.linearRampToValueAtTime(520, now + 2.4);
        g.gain.setValueAtTime(0.001, now + idx * 0.09);
        g.gain.linearRampToValueAtTime(vol, now + idx * 0.09 + 0.55);
        g.gain.exponentialRampToValueAtTime(0.001, now + 2.65);
        osc.connect(lp); lp.connect(g); g.connect(ctx.destination);
        osc.start(now + idx * 0.09); osc.stop(now + 2.75);
      } catch (e) {}
    });
  }

  function playRomanticMoodAudio(partnerName, climax = false) {
    playRomanticChordStep(G._romChordStep++);
    playSensualSighCue(climax ? 1.25 : 0.95);
    setTimeout(() => playBedCreakSFX(climax ? 1.1 : 0.75), 320);
    if (climax) {
      setTimeout(() => playSensualSighCue(1.15), 1100);
      setTimeout(() => playBedCreakSFX(0.95), 1450);
    }
    const lines = [
      `Mmm... come closer, ${partnerName || "love"}...`,
      `Ahh... feels so warm together...`,
      `Mmm... stay right here with me, ${partnerName || "baby"}...`,
      `Ooh... such a cozy romantic night...`
    ];
    const line = lines[Math.floor(Math.random() * lines.length)];
    speakVoiceLine(line, 1.32, 0.76, 0.78);
  }

  function startRomanticMoodAudioLoop(partnerName) {
    stopRomanticMoodAudioLoop();
    G._romChordStep = 0;
    playRomanticMoodAudio(partnerName, false);
    let tick = 0;
    G._romAudioTimer = setInterval(() => {
      if (!G.coSleepMoodActive || G.posture !== "lie" || !G.inInterior) {
        stopRomanticMoodAudioLoop();
        return;
      }
      tick++;
      playRomanticChordStep(G._romChordStep++);
      playSensualSighCue(0.92 + (tick % 2) * 0.25);
      setTimeout(() => { if (G.coSleepMoodActive) playBedCreakSFX(0.82); }, 650);
      if (tick % 3 === 0) {
        const lines = ["Mmm... so warm...", "Ahh... come closer...", "Ooh... stay with me..."];
        speakVoiceLine(lines[tick % lines.length], 1.30, 0.75, 0.68);
      }
    }, 2650);
  }

  function stopRomanticMoodAudioLoop() {
    if (G._romAudioTimer) { clearInterval(G._romAudioTimer); G._romAudioTimer = null; }
  }

  function playBabyVoice(line = "I am your baby! Hehe!") {
    if (G.prefs.sfxVol <= 0.02) return;
    ensureAudio();
    if (G.audioCtx) {
      const now = G.audioCtx.currentTime, vol = G.prefs.sfxVol * 0.12;
      [660, 880, 990, 1180].forEach((f, i) => {
        try {
          const o = G.audioCtx.createOscillator(), g = G.audioCtx.createGain();
          o.type = "triangle"; o.frequency.setValueAtTime(f, now + i * 0.09);
          g.gain.setValueAtTime(vol, now + i * 0.09); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.12);
          o.connect(g); g.connect(G.audioCtx.destination);
          o.start(now + i * 0.09); o.stop(now + i * 0.09 + 0.13);
        } catch (e) {}
      });
    }
    setTimeout(() => speakVoiceLine(line, 1.85, 1.08, 0.95), 220);
  }

  function setCinematicCaption(txt) {
    const el = document.getElementById("cinematicCaption");
    if (!el) return;
    if (!txt) { el.style.display = "none"; return; }
    el.textContent = txt; el.style.display = "block";
  }


  function toast(msg) {
    const c = document.getElementById("toastContainer"); if (!c) return;
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    c.appendChild(el); setTimeout(() => el.remove(), 3500);
  }
  window.xyroxToast = toast;
  window.toast = toast;

  function hydrateSVGIcons() {
    document.querySelectorAll("[data-ico]").forEach(el => {
      const k = el.getAttribute("data-ico"); if (ICO[k]) el.innerHTML = ICO[k];
    });
  }

  // ---------------- SCENE & REGION BUILDER (SUPPORTS XYROX CITY + HYPER CITY!) ----------------
  function init3DScene() {
    hydrateSVGIcons();
    const container = document.getElementById("gameContainer");
    G.scene = new THREE.Scene();
    G.scene.background = new THREE.Color(0x4cb5f5);
    G.scene.fog = new THREE.Fog(0x99d6fa, 210, 465);

    G.camera = new THREE.PerspectiveCamera(G.prefs.fov || 65, window.innerWidth / window.innerHeight, 0.9, 1150);
    G.rearCam = new THREE.PerspectiveCamera(68, 3.0, 0.5, 240);
    G.fpsModel = W3D.createFPSViewModel();
    G.camera.add(G.fpsModel);
    G.scene.add(G.camera);

    G.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false });
    G.renderer.setSize(window.innerWidth, window.innerHeight);
    G.renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); toast("WebGL paused — restoring graphics..."); }, false);
    G._smokeGeo = new THREE.DodecahedronGeometry(3.2, 0);
    G._smokeMatW = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.78 });
    G._smokeMatG = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.78 });
    const _isMobInit = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    G.isMobileDevice = _isMobInit;
    G.renderer.shadowMap.enabled = true;
    G.renderer.shadowMap.type = _isMobInit ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    if (_isMobInit) { G.renderer.shadowMap.autoUpdate = false; G.renderer.shadowMap.needsUpdate = true; }
    if (THREE.ACESFilmicToneMapping) {
      G.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      G.renderer.toneMappingExposure = G.prefs.exposure || 1.08;
    }
    container.innerHTML = ""; container.appendChild(G.renderer.domElement);

    if (SHD.setMaxAnisotropy && G.renderer.capabilities && G.renderer.capabilities.getMaxAnisotropy) {
      const hwAniso = G.renderer.capabilities.getMaxAnisotropy();
      SHD.setMaxAnisotropy(_isMobInit ? Math.min(4, hwAniso) : Math.min(16, hwAniso));
    }
    const envTex = SHD.createPBRReflectionEnv(G.renderer);
    if (envTex) G.scene.environment = envTex;

    G.exteriorGroup = new THREE.Group();
    G.scene.add(G.exteriorGroup);

    // GLSL Sky Dome & Ocean Water
    G.skyDome = SHD.createSkyDome();
    G.exteriorGroup.add(G.skyDome);

    // Cinematic 3-Point Atmospheric Exterior Lighting (Sky Bounce + Golden Key Sun + Cool Rim Fill!)
    G.hemiLight = new THREE.HemisphereLight(0xe0f4ff, 0x2a4526, 0.94);
    G.exteriorGroup.add(G.hemiLight);

    G.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.48);
    G.sunLight.position.set(130, 195, -95);
    G.sunLight.castShadow = true;
    const shRes = _isMobInit ? 768 : 2048;
    G.sunLight.shadow.mapSize.width = shRes; G.sunLight.shadow.mapSize.height = shRes;
    G.sunLight.shadow.camera.near = 18; G.sunLight.shadow.camera.far = _isMobInit ? 390 : 520;
    G.sunLight.shadow.bias = -0.0006;
    if (G.sunLight.shadow.normalBias !== undefined) G.sunLight.shadow.normalBias = 0.035;
    const d = _isMobInit ? 82 : 126;
    G.sunLight.shadow.camera.left = -d; G.sunLight.shadow.camera.right = d;
    G.sunLight.shadow.camera.top = d; G.sunLight.shadow.camera.bottom = -d;
    G.exteriorGroup.add(G.sunLight); G.exteriorGroup.add(G.sunLight.target);

    // Subtle Cool Rim / Sky-Bounce Fill Light (Sculpts dark sides of clearcoat cars & characters!)
    G.fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.42);
    G.fillLight.position.set(-120, 95, 130);
    G.exteriorGroup.add(G.fillLight);

    G.oceanMat = SHD.createWaterMaterial(false);
    G.poolWaterMat = SHD.createWaterMaterial(true);
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000, 24, 24), G.oceanMat);
    ocean.rotation.x = -Math.PI / 2; ocean.position.y = -2.8;
    G.oceanMesh = ocean;
    G.exteriorGroup.add(ocean);

    const aspMaps = SHD.createAsphaltMaps();
    G.roadMat = new THREE.MeshStandardMaterial({ map: aspMaps.map, bumpMap: aspMaps.bump, bumpScale: 0.22, roughness: 0.72, metalness: 0.16 });

    // Soft Volumetric Multi-Puff 3D Cumulus Clouds & Weather
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.95, metalness: 0.0, transparent: true, opacity: 0.72 });
    const puffGeo = new THREE.DodecahedronGeometry(6.5, 1);
    for (let i = 0; i < 12; i++) {
      const cg = new THREE.Group();
      const p1 = new THREE.Mesh(puffGeo, cloudMat); p1.scale.set(2.1, 0.75, 1.35);
      const p2 = new THREE.Mesh(puffGeo, cloudMat); p2.position.set(8, 2.4, 1.5); p2.scale.set(1.5, 0.85, 1.15);
      const p3 = new THREE.Mesh(puffGeo, cloudMat); p3.position.set(-7.5, 1.4, -1.8); p3.scale.set(1.4, 0.70, 1.1);
      cg.add(p1, p2, p3);
      cg.position.set((Math.random() - 0.5) * 980, 102 + Math.random() * 46, (Math.random() - 0.5) * 980);
      G.exteriorGroup.add(cg); G.clouds.push(cg);
    }
    const wGeo = new THREE.BufferGeometry(); const wPos = [];
    for (let i = 0; i < 480; i++) wPos.push((Math.random() - 0.5) * 180, Math.random() * 70, (Math.random() - 0.5) * 180);
    wGeo.setAttribute("position", new THREE.Float32BufferAttribute(wPos, 3));
    G.weatherMesh = new THREE.Points(wGeo, new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.78, transparent: true, opacity: 0.88 }));
    G.weatherMesh.visible = false; G.exteriorGroup.add(G.weatherMesh);

    // Region-specific containers
    G.regionContentGroup = new THREE.Group(); G.exteriorGroup.add(G.regionContentGroup);
    G.chunkGroup = new THREE.Group(); G.exteriorGroup.add(G.chunkGroup);
    G.customHouseGroup = new THREE.Group(); G.exteriorGroup.add(G.customHouseGroup);
    G.parkedGroup = new THREE.Group(); G.exteriorGroup.add(G.parkedGroup);
    G.taxiRouteGroup = new THREE.Group(); G.exteriorGroup.add(G.taxiRouteGroup);
    G.navRouteGroup = new THREE.Group(); G.exteriorGroup.add(G.navRouteGroup);
    G.remoteGroup = new THREE.Group(); G.scene.add(G.remoteGroup);
    G.babyGroup = new THREE.Group(); G.scene.add(G.babyGroup);

    buildRegionWorld("xyrox");
    applyGraphicsPrefs();
    setupCameraDrag();
    setupVirtualJoystick();
    setupDrSteerWheel();

    function handleViewportResize() {
      const w = (window.visualViewport && window.visualViewport.width) ? Math.round(window.visualViewport.width) : window.innerWidth;
      const h = (window.visualViewport && window.visualViewport.height) ? Math.round(window.visualViewport.height) : window.innerHeight;
      if (w < 100 || h < 100) return;
      G.camera.aspect = w / h;
      G.camera.fov = getAdaptiveBaseFov();
      G.camera.updateProjectionMatrix();
      G.renderer.setSize(w, h);
      applyGraphicsPrefs();
    }
    window.addEventListener("resize", handleViewportResize);
    window.addEventListener("orientationchange", () => { setTimeout(handleViewportResize, 120); setTimeout(handleViewportResize, 380); });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", handleViewportResize);

    let pct = 0;
    const lbar = document.getElementById("introLoadFill"), ltxt = document.getElementById("introLoadText"), lbtn = document.getElementById("introStartBox");
    const iv = setInterval(() => {
      pct = Math.min(100, pct + 25);
      if (lbar) lbar.style.width = pct + "%";
      if (ltxt) ltxt.textContent = pct < 100 ? `Streaming Chunks, GLSL Shaders & Hyper City... ${pct}%` : "NEXT-GEN WORLD STREAMER READY!";
      if (pct >= 100) { clearInterval(iv); if (lbtn) lbtn.style.display = "block"; }
    }, 130);

    animate();
  }

  function buildRegionWorld(regionId) {
    G.regionId = regionId;
    const reg = getRegion();
    const isHyper = (regionId === "hyper");

    // Clear previous region content & chunks
    while (G.regionContentGroup.children.length) G.regionContentGroup.remove(G.regionContentGroup.children[0]);
    if (G.chunkMgr) G.chunkMgr.clearAll();
    G.buildingMeshes = {}; G.npcs = []; G.traffic = []; G.policeCars = []; G.treasures = []; G.fountains = [];
    G.busStops = []; G.cityBuses = []; G.streetCars = []; G.spiralMountains = []; G.fallingProps = []; G.burningWrecks = []; G.parkObj = null; G.zooObj = null; G.turfObj = null; G.soccerBall = null; G.turfScore = { home: 0, away: 0 };
    if (G.taxiJob.active) clearTaxiMissionProps();
    G.moonObj = null;
    G.miniWorldObj = null;
    G.mysteriousTrees = [];
    G.miniMount = null;
    G.miniActivity = null;
    G.miniShockwaves = [];
    if (regionId === "miniworld" && MINI && MINI.buildMiniatureWorld3D) {
      // === v41.0 ENCHANTED MYSTERIOUS MINIATURE JUNGLE WORLD ===
      if (G.chunkMgr) { G.chunkMgr.clearAll(); G.chunkMgr = null; }
      if (G.chunkGroup) { while (G.chunkGroup.children.length) G.chunkGroup.remove(G.chunkGroup.children[0]); }
      G.miniWorldObj = MINI.buildMiniatureWorld3D(G.regionContentGroup);
      G.staticAABBs = G.miniWorldObj.colliders.slice();
      G.staticCircles = G.miniWorldObj.circles.slice();
      G.staticSurfaces = G.miniWorldObj.surfaces.slice();
      G.roadMaterials = [];
      G.customHouseGroup.visible = false;
      if (G.parkedGroup) G.parkedGroup.visible = false;
      if (G.oceanMesh) G.oceanMesh.visible = false;
      if (G.weatherMesh) G.weatherMesh.visible = false;
      G.clouds.forEach(c => { c.visible = false; });
      if (G.skyDome) G.skyDome.visible = false;
      G.scene.background.setHex(0x0b302a);
      if (G.scene.fog) { G.scene.fog.color.setHex(0x0b302a); G.scene.fog.near = 55; G.scene.fog.far = 258; }
      G.sunLight.color.setHex(0x99f6e4); G.sunLight.intensity = 1.48;
      G.hemiLight.color.setHex(0x67e8f9); G.hemiLight.groundColor.setHex(0x0e2a1e); G.hemiLight.intensity = 0.96;
      if (G.fillLight) { G.fillLight.color.setHex(0xe879f9); G.fillLight.intensity = 0.62; }
      updateMiniWorldHudUI();
      return;
    }
    updateMiniWorldHudUI();
    if (regionId === "moon" && SPACE && SPACE.buildMoonWorld3D) {
      // === v41.0 PURE 3D WALKABLE LOW-GRAVITY MOON WORLD (ZERO TREES, ZERO CARS, ZERO EARTH CLOUDS!) ===
      if (G.chunkMgr) { G.chunkMgr.clearAll(); G.chunkMgr = null; }
      if (G.chunkGroup) { while (G.chunkGroup.children.length) G.chunkGroup.remove(G.chunkGroup.children[0]); }
      G.moonObj = SPACE.buildMoonWorld3D(G.regionContentGroup);
      G.staticAABBs = G.moonObj.colliders || [];
      G.staticCircles = G.moonObj.circles || [];
      G.staticSurfaces = [{ minX: -12, maxX: 12, minZ: -26, maxZ: -2, y: 0.35 }];
      G.roadMaterials = [];
      G.customHouseGroup.visible = false;
      if (G.parkedGroup) G.parkedGroup.visible = false;
      if (G.oceanMesh) G.oceanMesh.visible = false;
      if (G.weatherMesh) G.weatherMesh.visible = false;
      G.clouds.forEach(c => { c.visible = false; });
      if (G.skyDome) G.skyDome.visible = false;
      G.scene.background.setHex(0x02040a);
      if (G.scene.fog) { G.scene.fog.color.setHex(0x02040a); G.scene.fog.near = 290; G.scene.fog.far = 820; }
      G.sunLight.color.setHex(0xffffff); G.sunLight.intensity = 1.65;
      G.hemiLight.color.setHex(0xcbd5e1); G.hemiLight.groundColor.setHex(0x1e293b); G.hemiLight.intensity = 0.56;
      return;
    }
    if (G.skyDome) G.skyDome.visible = true;
    if (G.oceanMesh) G.oceanMesh.visible = true;
    if (G.parkedGroup) G.parkedGroup.visible = true;
    G.clouds.forEach(c => { c.visible = true; });

    // 1) SINGLE SEAMLESS 1024x1024 MULTI-BIOME TERRAIN SLAB (Top strictly at y=0.0 -> ZERO overlapping zone planes, ZERO pink/green Z-fighting EVER!)
    const biomeTex = SHD.createSeamlessBiomeTerrainTexture(reg);
    const landBump = SHD.createTerrainMicroBump ? SHD.createTerrainMicroBump() : null;
    const landTopMat = new THREE.MeshStandardMaterial({ map: biomeTex, bumpMap: landBump, bumpScale: 0.14, roughness: isHyper ? 0.64 : 0.88, metalness: 0.05 });
    const landSideMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0x0f172a : 0x5c4033, roughness: 0.92 });
    const land = new THREE.Mesh(new THREE.BoxGeometry(1180, 4.4, 1180), [landSideMat, landSideMat, landTopMat, landSideMat, landSideMat, landSideMat]);
    land.position.y = -2.2; land.receiveShadow = true; G.regionContentGroup.add(land);

    // 2) ZERO-BUG SEGMENTED ASPHALT ROADS + SEAMLESS INTERSECTIONS + REAL 3D RAISED GRANITE FOOTPATHS & CORNER BOLLARDS!
    G.staticCircles = [];
    const roadMaps = SHD.createAsphaltMaps(isHyper);
    const interTex = SHD.createIntersectionMaps(isHyper);
    const footMaps = SHD.createFootpathMaps(isHyper);
    const roadNet = STR.buildZeroBugRoadAndFootpathNetwork(reg.roadLines, isHyper, roadMaps, interTex, footMaps);
    G.regionContentGroup.add(roadNet);
    G.roadMaterials = roadNet.userData.roadMaterials || [];
    if (roadNet.userData.bollardColliders) {
      roadNet.userData.bollardColliders.forEach(bc => G.staticCircles.push(bc));
    }

    // 3) Crisp Airport Runway (Non-overlapping with roads, with painted white runway threshold & centerline!)
    const rwC = document.createElement("canvas"); rwC.width = 128; rwC.height = 512;
    const rx2 = rwC.getContext("2d");
    rx2.fillStyle = "#181d25"; rx2.fillRect(0, 0, 128, 512);
    rx2.fillStyle = "#f8fafc"; rx2.fillRect(6, 0, 4, 512); rx2.fillRect(118, 0, 4, 512);
    for (let y = 24; y < 488; y += 44) rx2.fillRect(60, y, 8, 24);
    for (let sx = 18; sx <= 102; sx += 14) { rx2.fillRect(sx, 14, 8, 34); rx2.fillRect(sx, 464, 8, 34); }
    const runway = new THREE.Mesh(new THREE.PlaneGeometry(28, 170), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(rwC), roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    runway.rotation.x = -Math.PI / 2; runway.position.set(isHyper ? -45 : -155, 0.22, isHyper ? 260 : 350); runway.receiveShadow = true; G.regionContentGroup.add(runway);

    // === GTA SEAMLESS WORLD STREAMER: INSTANT LOD PROXIES + SPAWN-ZONE DETAIL + TIME-SLICED BACKGROUND STREAMING! ===
    const getCustomCfg = (b) => (b.editableOwner === "Anwar Sath")
      ? ((G.worldState.players["Anwar Sath"] || {}).homeCustom)
      : G.player.homeCustom;
    const buildBuildingDetail = (b) => {
      const mesh = b.editableOwner
        ? W3D.createEditableHome3D(b, getCustomCfg(b), G.poolWaterMat)
        : W3D.createDetailedBuilding(b, G.poolWaterMat);
      // Apply current Day/Night texture seamlessly to newly streamed buildings!
      if (G.isNightCached && mesh.userData && mesh.userData.wallMat) {
        mesh.userData.wallMat.map = mesh.userData.nightTex;
        mesh.userData.wallMat.emissive = new THREE.Color(0x7c5312);
        mesh.userData.wallMat.emissiveMap = mesh.userData.nightTex;
        mesh.userData.wallMat.emissiveIntensity = 0.58;
        mesh.userData.wallMat.needsUpdate = true;
      }
      return mesh;
    };
    G.chunkMgr = STR.createWorldStreamer(G.regionContentGroup, G.chunkGroup, reg, {
      onBuildingBuilt: (id, mesh) => { G.buildingMeshes[id] = mesh; }
    });
    const initX = G.started ? G.player.x : 0;
    const initZ = G.started ? G.player.z : 0;
    G.chunkMgr.initBuildings(initX, initZ, buildBuildingDetail, getCustomCfg);
    G.chunkMgr.warmSpawnChunks(initX, initZ);

    // EXACT SOLID 3D WEDGE RAMPS + Snow Peaks (with solid collision!)
    DATA.RAMPS.forEach(r => {
      G.regionContentGroup.add(W3D.createSolidRamp3D(r, isHyper));
    });
    if (!isHyper) {
      const spiralCfg = {
        cx: 55, cz: -420,
        rStart: 36, rEnd: 14.5, halfW: 5.2,
        baseRoadY: 1.6, summitY: 38.0,
        turns: 1.75, totalAng: 1.75 * Math.PI * 2,
        rSummit: 15.2, topExitAng: (1.75 * Math.PI * 2) % (Math.PI * 2)
      };
      G.spiralMountains.push(spiralCfg);
      G.regionContentGroup.add(W3D.createScenicSpiralMountain3D(spiralCfg));

      [[-55, -425, 38, 66], [-275, -425, 40, 72]].forEach(pk => {
        G.regionContentGroup.add(W3D.createSculptedAlpinePeak3D(pk[0], pk[1], pk[2], pk[3]));
        G.staticCircles.push({ x: pk[0], z: pk[1], r: pk[2] + 0.8, topY: pk[3] + 5 });
      });
    }
    // === v41.0 WALK-INSIDE HOLLOW MYSTERIOUS PORTAL TREE CLEANLY BESIDE EVERY HOME ON FLAT GRASS! ===
    if (MINI && MINI.createMysteriousPortalTree3D) {
      const homeTrees = isHyper
        ? [{ x: 104.5, z: -34.0, rotY: 0, label: "MYSTERIOUS TREE (ANWAR HYPER)" }]
        : [
            { x: 230.5, z: -50.0, rotY: 0, label: "MYSTERIOUS TREE (ANWAR MANSION)" },
            { x: -199.5, z: 172.0, rotY: 0, label: "MYSTERIOUS TREE (YOUR HOME)" }
          ];
      homeTrees.forEach(ht => {
        const mt = MINI.createMysteriousPortalTree3D(ht.x, ht.z, ht.rotY, ht.label);
        G.regionContentGroup.add(mt.group);
        G.mysteriousTrees.push(mt);
      });
    }

    // Shining City Landmark Fountain ("Barkath" Centerpiece!)
    const fPos = isHyper ? [{ x: -45, z: -18 }] : [{ x: -55, z: -22 }, { x: 46, z: 32 }];
    fPos.forEach(fp => {
      const fMesh = W3D.createCityPlazaFountain(fp.x, fp.z, G.poolWaterMat, isHyper);
      G.regionContentGroup.add(fMesh);
      G.fountains.push(fMesh);
      G.staticCircles.push({ x: fp.x, z: fp.z, r: 8.8, topY: 6.5 });
    });

    // === v10.0 CENTRAL PARK + FERRIS WHEEL, WILDLIFE ZOO & FOOTBALL TURF ===
    if (reg.attractions) {
      if (reg.attractions.park) {
        G.parkObj = W3D.createCentralPark3D(reg.attractions.park, G.poolWaterMat, isHyper);
        G.regionContentGroup.add(G.parkObj);
      }
      if (reg.attractions.zoo) {
        G.zooObj = W3D.createWildlifeZoo3D(reg.attractions.zoo);
        G.regionContentGroup.add(G.zooObj);
      }
      if (reg.attractions.turf) {
        G.turfObj = W3D.createFootballTurf3D(reg.attractions.turf, isHyper);
        G.regionContentGroup.add(G.turfObj.group);
        const tb = G.turfObj.bounds;
        G.turfObj.ballMesh.position.set(tb.cx, 1.25, tb.cz);
        G.regionContentGroup.add(G.turfObj.ballMesh);
        G.soccerBall = { mesh: G.turfObj.ballMesh, x: tb.cx, y: 1.25, z: tb.cz, vx: 0, vy: 0, vz: 0, goalCooldown: 0 };
      }
    }

    // === v10.0 BUS STOPS & LIVE 3D CITY BUS TRANSIT SERVICE ===
    (reg.busStops || []).forEach(bs => {
      const mesh = W3D.createBusStop3D(bs, isHyper);
      G.regionContentGroup.add(mesh);
      G.busStops.push({ ...bs, mesh });
    });

    const busSpec = DATA.VEHICLES.find(v => v.bus && (isHyper ? v.neon : !v.neon)) || DATA.VEHICLES.find(v => v.bus);
    if (busSpec) {
      const busRoutes = isHyper
        ? [{ horiz: true, lane: 0, dir: 1, start: -240 }, { horiz: false, lane: 90, dir: 1, start: -220 }, { horiz: true, lane: 180, dir: -1, start: 220 }]
        : [{ horiz: true, lane: 0, dir: 1, start: -300 }, { horiz: false, lane: -110, dir: 1, start: -260 }, { horiz: false, lane: 220, dir: -1, start: 260 }];
      busRoutes.forEach((rt, idx) => {
        const bMesh = W3D.create3DVehicle(busSpec, false);
        const bx = rt.horiz ? rt.start : rt.lane - 3.6;
        const bz = rt.horiz ? rt.lane - 3.6 : rt.start;
        bMesh.position.set(bx, 0, bz);
        bMesh.rotation.y = rt.horiz ? (rt.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (rt.dir > 0 ? 0 : Math.PI);
        const lbl = W3D.makeLabelSprite(isHyper ? `HYPER BUS #${idx + 1}` : `XYROX BUS #${idx + 1}`, "rgba(12,74,110,0.86)", "#facc15");
        lbl.scale.set(7.5, 1.3, 1); lbl.position.y = 5.2; bMesh.add(lbl);
        G.regionContentGroup.add(bMesh);
        G.cityBuses.push({ id: "bus_" + idx, x: bx, z: bz, vx: rt.horiz ? 0.36 * rt.dir : 0, vz: rt.horiz ? 0 : 0.36 * rt.dir, mesh: bMesh, spec: busSpec });
      });
    }

    // === v10.0 GTA-STYLE STEALABLE CARS PARKED OUTSIDE BUILDINGS & SHOWROOMS ===
    (reg.streetParked || []).forEach((sp, idx) => {
      const baseSpec = DATA.VEHICLES.find(v => v.name === sp.name) || DATA.VEHICLES[0];
      const fullSpec = { ...baseSpec, color: sp.color || baseSpec.color };
      const mesh = W3D.create3DVehicle(fullSpec, false);
      mesh.position.set(sp.x, getExteriorGroundY(sp.x, sp.z), sp.z);
      mesh.rotation.y = sp.rotY || 0;
      G.regionContentGroup.add(mesh);
      G.streetCars.push({ id: "sc_" + idx, x: sp.x, z: sp.z, rotY: sp.rotY || 0, spec: fullSpec, mesh, stolen: false });
    });

    rebuildStaticColliders();

    // Treasures
    const gemGeo = new THREE.OctahedronGeometry(1.7, 0);
    const gemMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0xf0abfc : 0x38bdf8, emissive: isHyper ? 0xa21caf : 0x0284c7, roughness: 0.08, metalness: 0.8 });
    [[-260, -240, 35000], [290, -240, 50000], [290, 250, 40000], [-260, 260, 25000]].forEach((t, idx) => {
      const m = new THREE.Mesh(gemGeo, gemMat); m.position.set(t[0], 2.2, t[1]); G.regionContentGroup.add(m);
      G.treasures.push({ id: idx, x: t[0], z: t[1], reward: t[2], found: false, mesh: m });
    });

    // Region NPCs (Bustling Living Population — 42+ Active Walkers in Hyper City & 28 in Xyrox!)
    const keyNpcs = isHyper ? [
      { name: "Governor Nova", role: "Hyper City Leader", gender: "female", dialog: "Welcome to Hyper City! Enjoy our 19 skyscrapers, Bus Transit, Neon Park & Football Turf!", x: 45, z: -22, color: "#06b6d4", glasses: "cyber" },
      { name: "Aero Capt. Zara", role: "Hyper Airport Pilot", gender: "female", dialog: "Walk inside our Grand Hyper Int'l Airport to fly back to Xyrox City anytime!", x: 35, z: 215, color: "#38bdf8", glasses: "aviator" },
      { name: "Coach Leo", role: "Hyper Turf Coach", gender: "male", dialog: "Run into the Soccer Ball on Hyper Football Turf and score into either goal net!", x: 212, z: 135, color: "#22c55e", glasses: "classic" },
      { name: "Conductor Ray", role: "Hyper Bus Chief", gender: "male", dialog: "Visit any Bus Stop shelter to ride Hyper Metro Express across the city!", x: -45, z: 152, color: "#d946ef", glasses: "cyber" },
      { name: "Elena Park", role: "Hyper Resident", gender: "female", dialog: "The Ferris Wheel in Hyper Neon Park looks amazing at night!", x: -206, z: 45, color: "#f472b6", glasses: "gold" },
      { name: "Dealer Max", role: "Hypercar Specialist", gender: "male", dialog: "Check out the Bugatti & HyperX parked right outside our Mega Showroom!", x: -45, z: 62, color: "#facc15", glasses: "aviator" }
    ] : [
      { name: "Mayor Vikram", role: "City Mayor", gender: "male", dialog: "Visit our Mega Airport, Central Park Ferris Wheel, Wildlife Zoo & Football Turf!", x: -140, z: 102, color: "#0ea5e9", glasses: "gold" },
      { name: "Officer Kiran", role: "SWAT Chief", gender: "male", dialog: "Careful stealing GTA-parked cars outside showrooms—police watch the streets!", x: 46, z: 181, color: "#1d4ed8", glasses: "aviator" },
      { name: "Architect Dev", role: "Home Builder", gender: "male", dialog: "Tap HOME anytime to customize your 2-floor house, pool & private garage!", x: 165, z: 62, color: "#14b8a6", glasses: "classic" },
      { name: "Salesman Sam", role: "Mega Showroom Manager", gender: "male", dialog: "Walk inside our Mega 6-Car Showroom or grab a test car parked right out front!", x: -55, z: -34, color: "#ef4444", glasses: "aviator" },
      { name: "Zookeeper Maya", role: "Wildlife Zoo Guide", gender: "female", dialog: "Come see our Elephants, Giraffes, Lions & Spotted Deer inside Xyrox Wildlife Zoo!", x: -236, z: -165, color: "#22c55e", glasses: "none" },
      { name: "Coach Arjun", role: "Football Turf Referee", gender: "male", dialog: "Dribble & kick the ball into either net on Champions Football Turf to score!", x: 238, z: 55, color: "#facc15", glasses: "classic" }
    ];
    keyNpcs.forEach((n, idx) => {
      const nGender = n.gender || "male";
      const nGlasses = n.glasses || "none";
      const npcCust = WR ? WR.getRandomNpcCustomization(idx + 11, nGender, n.color) : null;
      const mesh = W3D.createDudeCharacter(n.color, n.name, false, nGlasses, nGender, npcCust);
      mesh.position.set(n.x, getExteriorGroundY(n.x, n.z), n.z); G.regionContentGroup.add(mesh);
      G.npcs.push({ ...n, gender: nGender, glasses: nGlasses, custom: npcCust, displayLabel: n.name, origStatic: true, mesh, vx: 0, vy: 0, vz: 0, static: true, ragdoll: 0, koTimer: 0, staggerTimer: 0, hp: 100 });
    });

    const walkerCount = isHyper ? 42 : 28;
    const hyperNames = ["Aarav", "Maya", "Zayan", "Nadia", "Kian", "Sara", "Rohan", "Lina", "Omar", "Diya", "Tariq", "Chloe", "Nikhil", "Hana", "Samir", "Eva"];
    for (let i = 0; i < walkerCount; i++) {
      const isF = (i % 2 === 1);
      const spread = isHyper ? 360 : 440;
      // Place many Hyper City walkers right along the lively downtown plazas, mall, residences & avenues!
      const cx = (i < 16 && isHyper) ? ((Math.random() - 0.5) * 260) : ((Math.random() - 0.5) * spread);
      const cz = (i < 16 && isHyper) ? ((Math.random() - 0.5) * 260) : ((Math.random() - 0.5) * spread);
      const label = (isHyper && i < hyperNames.length) ? hyperNames[i] : "";
      const wCol = `hsl(${(i * 43) % 360}, 74%, 56%)`;
      const wGender = isF ? "female" : "male";
      const wGlasses = isHyper ? (i % 2 === 0 ? "cyber" : "gold") : (i % 3 === 0 ? "classic" : "none");
      const wCust = WR ? WR.getRandomNpcCustomization(i + (isHyper ? 51 : 23), wGender, wCol) : null;
      const mesh = W3D.createDudeCharacter(wCol, label, false, wGlasses, wGender, wCust);
      mesh.position.set(cx, getExteriorGroundY(cx, cz), cz); G.regionContentGroup.add(mesh);
      const ang = Math.random() * Math.PI * 2;
      const spd = isHyper ? (0.14 + Math.random() * 0.08) : (0.11 + Math.random() * 0.06);
      G.npcs.push({
        name: label || ("Citizen #" + (i + 1)),
        displayLabel: label,
        color: wCol,
        gender: wGender,
        glasses: wGlasses,
        custom: wCust,
        origStatic: false,
        role: isHyper ? "Hyper City Resident" : "Xyrox Citizen",
        dialog: isHyper ? "Living in Hyper City is awesome! Have you tried the Football Turf & Neon Park?" : "Check out the new City Bus Service, Zoo & Football Turf!",
        x: cx, y: 0, z: cz, vx: Math.cos(ang) * spd, vy: 0, vz: Math.sin(ang) * spd, static: false, ragdoll: 0, koTimer: 0, staggerTimer: 0, hp: 100, mesh
      });
    }

    // Diverse Imported Street Traffic + Police Squad
    const trafficPool = isHyper
      ? [
          { name: "Lamborghini Street", shape: "lambo", color: 0xfacc15, speed: 1.55, cat: "super" },
          { name: "Tesla Cybertruck", shape: "cybertruck", color: 0xcbd5e1, speed: 1.38, cat: "suv" },
          { name: "Bugatti Street", shape: "bugatti", color: 0x06b6d4, speed: 1.72, cat: "super", neon: true },
          { name: "Porsche 911 GT3", shape: "porsche", color: 0x38bdf8, speed: 1.54, cat: "super" }
        ]
      : [
          { name: "Porsche 911 GT3", shape: "porsche", color: 0x22c55e, speed: 1.52, cat: "super" },
          { name: "Tesla Cybertruck", shape: "cybertruck", color: 0xcbd5e1, speed: 1.36, cat: "suv" },
          { name: "G-Wagon Brabus", shape: "gwagon", color: 0x18181b, speed: 1.30, cat: "suv" },
          { name: "Mustang GT Muscle", shape: "muscle", color: 0xf97316, speed: 1.40, cat: "super" },
          { name: "Ferrari SF90", shape: "ferrari", color: 0xdc2626, speed: 1.58, cat: "super" },
          { name: "Rolls Royce Sedan", shape: "rolls", color: 0xf8fafc, speed: 1.24, cat: "suv" }
        ];
    for (let i = 0; i < 14; i++) {
      const horiz = i % 2 === 0, lane = reg.roadLines[i % reg.roadLines.length];
      const spec = { ...trafficPool[i % trafficPool.length] };
      const mesh = W3D.create3DVehicle(spec, false);
      const tx = horiz ? (Math.random() - 0.5) * 700 : lane + 3.4, tz = horiz ? lane + 3.4 : (Math.random() - 0.5) * 700;
      mesh.position.set(tx, 0, tz); mesh.rotation.y = horiz ? Math.PI / 2 : 0;
      G.regionContentGroup.add(mesh); G.traffic.push({ x: tx, z: tz, vx: horiz ? 0.52 : 0, vz: horiz ? 0 : 0.52, mesh, spec });
    }
    for (let i = 0; i < 4; i++) {
      const pMesh = W3D.create3DVehicle({ color: 0x0f172a }, true); pMesh.visible = false; G.regionContentGroup.add(pMesh);
      G.policeCars.push({ x: 0, z: 148, rotY: 0, mesh: pMesh, active: false });
    }

    // Sync initial streaming tick & linear horizon fog cleanly!
    G.streamStats = G.chunkMgr.tick(initX, initZ, 0, -1, G.prefs, G.worldState.settings.anwarTowerUnlocked, 0);
    G.activeChunks = G.streamStats.chunks;
    applyStreamingFogBounds();

    // Show Custom Admin Houses only in Xyrox City
    G.customHouseGroup.visible = !isHyper;
    rebuildCustomHouses();
    rebuildParkedVehicles3D();
    updateRegionSky();
  }

  function getPersonalHomeId() {
    if (G.regionId === "hyper") return G.player.isVIP ? "hyper_villa" : null;
    return G.player.isVIP ? "anwar_villa" : "starter_home";
  }

  function rebuildPersonalHome3D() {
    const targetId = getPersonalHomeId();
    if (!targetId) return;
    const reg = getRegion();
    const b = reg.buildings.find(x => x.id === targetId);
    if (!b) return;
    const mesh = W3D.createEditableHome3D(b, G.player.homeCustom, G.poolWaterMat);
    if (G.chunkMgr && G.chunkMgr.replaceBuildingDetail) {
      G.chunkMgr.replaceBuildingDetail(targetId, mesh, G.player.homeCustom);
    } else {
      if (G.buildingMeshes[targetId]) G.regionContentGroup.remove(G.buildingMeshes[targetId]);
      G.regionContentGroup.add(mesh);
    }
    G.buildingMeshes[targetId] = mesh;
    rebuildStaticColliders();
  }

  function rebuildStaticColliders() {
    const aabbs = [];
    const surfs = [];
    const attrCircles = [];
    const reg = getRegion();
    const isHyper = (G.regionId === "hyper");

    // 0. Airport Runway surface elevation (y = 0.22)
    if (G.regionId === "xyrox") {
      surfs.push({ minX: -169, maxX: -141, minZ: 265, maxZ: 435, y: 0.22 });
    } else if (G.regionId === "hyper") {
      surfs.push({ minX: -59, maxX: -31, minZ: 175, maxZ: 345, y: 0.22 });
    }

    // 1. All Region Buildings (Exact solid walls, walkable sidewalk plazas, Space Center & HQ Labs!)
    reg.buildings.forEach(b => {
      if (b.id === "anwar_tower" && !G.worldState.settings.anwarTowerUnlocked) return;
      let h = b.h || 12;
      let cfg = null;
      if (b.editableOwner) {
        cfg = (b.editableOwner === "Anwar Sath") ? ((G.worldState.players["Anwar Sath"] || {}).homeCustom) : G.player.homeCustom;
        const fl = Math.max(1, Math.min(3, Number((cfg && cfg.floors) || 1)));
        const isStark = (b.style === "stark_mansion" || b.editableOwner === "Anwar Sath");
        const ew = isStark ? Math.max(b.w || 32, 34) : Math.max(b.w || 24, 24);
        const ed = isStark ? Math.max(b.d || 24, 24) : Math.max(b.d || 18, 18);
        h = isStark ? (Math.max(2, fl) * 6.6 + 1.5) : (1.6 + fl * 6.2);
        if (isStark) {
          // Exact Tony Stark Glass Mansion Podium (y=0.56), Marble Deck (y=0.70) & Pool Deck (y=1.02) — ZERO Ant-Size floor clipping!
          surfs.push({ minX: b.x + 4 - (ew + 26) / 2, maxX: b.x + 4 + (ew + 26) / 2, minZ: b.z + 2 - (ed + 24) / 2, maxZ: b.z + 2 + (ed + 24) / 2, y: 0.56 });
          surfs.push({ minX: b.x - (ew + 10) / 2, maxX: b.x + (ew + 10) / 2, minZ: b.z + 1.5 - (ed + 10) / 2, maxZ: b.z + 1.5 + (ed + 10) / 2, y: 0.70 });
          if (!cfg || cfg.hasPool !== false) {
            const pX = b.x - 3, pZ = b.z + ed / 2 + 11.4;
            surfs.push({ minX: pX - 10.2, maxX: pX + 10.2, minZ: pZ - 5.9, maxZ: pZ + 5.9, y: 1.02 });
          }
          // Solid Mansion Glass Curtain Wall Footprint (exact ew x ed + 0.35 margin so Ant-Size never slips inside!)
          aabbs.push({ minX: b.x - ew / 2 - 0.35, maxX: b.x + ew / 2 + 0.35, minZ: b.z - ed / 2 - 0.35, maxZ: b.z + ed / 2 + 0.35, topY: h + 1.5, walkableTop: false });
        } else {
          // Exact Starter Modern Home Yard/Walkway Surface (y=0.51) & Plinth Footprint (ew+1.3 x ed+1.3)!
          surfs.push({ minX: b.x + 4 - (ew + 26) / 2, maxX: b.x + 4 + (ew + 26) / 2, minZ: b.z + 2 - (ed + 20) / 2, maxZ: b.z + 2 + (ed + 20) / 2, y: 0.51 });
          if (cfg && cfg.hasPool) {
            const pX = b.x - 2, pZ = b.z + ed / 2 + 10.8;
            surfs.push({ minX: pX - 8.6, maxX: pX + 8.6, minZ: pZ - 5.6, maxZ: pZ + 5.6, y: 0.88 });
          }
          aabbs.push({ minX: b.x - (ew + 1.3) / 2, maxX: b.x + (ew + 1.3) / 2, minZ: b.z - (ed + 1.3) / 2, maxZ: b.z + (ed + 1.3) / 2, topY: h + 1.5, walkableTop: false });
        }
      } else if (b.type === "space_center") {
        // Space Center Campus Slab (y = 0.55) + Earth Return Pad C (y = 1.12)
        const sw = b.w || 82, sd = b.d || 56;
        surfs.push({ minX: b.x - (sw + 54) / 2, maxX: b.x + (sw + 54) / 2, minZ: b.z + 14 - (sd + 76) / 2, maxZ: b.z + 14 + (sd + 76) / 2, y: 0.55 });
        surfs.push({ minX: b.x + 28 - 15, maxX: b.x + 28 + 15, minZ: b.z + 32 - 15, maxZ: b.z + 32 + 15, y: 1.14 });
        // Exact Space Center Solid Outdoor Structures (VAB, Mission Control Wing, Launch Pad A & B, Rockets, Gantries!)
        const vabW = sw * 0.62, vabD = sd * 0.76, vabX = b.x - sw * 0.14, vabZ = b.z - 6;
        aabbs.push({ minX: vabX - vabW / 2, maxX: vabX + vabW / 2, minZ: vabZ - vabD / 2, maxZ: vabZ + vabD / 2, topY: (b.h || 42) + 1.5 });
        const mcW = sw * 0.36, mcD = sd * 0.66, mcX = b.x + sw * 0.32, mcZ = b.z - 4;
        aabbs.push({ minX: mcX - mcW / 2, maxX: mcX + mcW / 2, minZ: mcZ - mcD / 2, maxZ: mcZ + mcD / 2, topY: 19.5 });
        // Launch Pad A + Rocket A + Gantry A
        aabbs.push({ minX: b.x - 34 - 13, maxX: b.x - 34 + 13, minZ: b.z + 28 - 13, maxZ: b.z + 28 + 13, topY: 2.65, walkableTop: true });
        attrCircles.push({ x: b.x - 34, z: b.z + 28, r: 6.2, topY: 42 });
        aabbs.push({ minX: b.x - 46.2, maxX: b.x - 41.4, minZ: b.z + 25.6, maxZ: b.z + 30.4, topY: 45, walkableTop: false });
        // Launch Pad B + Rocket B + Gantry B
        aabbs.push({ minX: b.x + 46 - 10, maxX: b.x + 46 + 10, minZ: b.z - 10 - 10, maxZ: b.z - 10 + 10, topY: 2.25, walkableTop: true });
        attrCircles.push({ x: b.x + 46, z: b.z - 10, r: 4.8, topY: 34 });
        return; // Space center handled with exact sub-colliders!
      } else if (b.type === "hq_labs") {
        surfs.push({ minX: b.x - (b.w + 14) / 2, maxX: b.x + (b.w + 14) / 2, minZ: b.z - (b.d + 14) / 2, maxZ: b.z + (b.d + 14) / 2, y: 0.50 });
      } else {
        // Standard building sidewalk stone plaza (y = 0.48)
        surfs.push({ minX: b.x - (b.w + 8) / 2, maxX: b.x + (b.w + 8) / 2, minZ: b.z - (b.d + 8) / 2, maxZ: b.z + (b.d + 8) / 2, y: 0.48 });
      }

      // Main building footprint (non-editable buildings; editable homes pushed above with exact plinth/glass bounds!)
      if (!b.editableOwner) {
        aabbs.push({ minX: b.x - b.w / 2 - 0.25, maxX: b.x + b.w / 2 + 0.25, minZ: b.z - b.d / 2 - 0.25, maxZ: b.z + b.d / 2 + 0.25, topY: h + 1.5 });
      }

      // Attached Open Private Garage (Solid BACK wall and RIGHT wall; OPEN FRONT bay so you can drive inside!)
      if (cfg && cfg.hasGarage) {
        const gx = b.x + b.w / 2 + 8.5, gw = 15, gd = 13;
        aabbs.push({ minX: gx - gw / 2, maxX: gx + gw / 2, minZ: b.z - gd / 2 - 0.6, maxZ: b.z - gd / 2 + 0.6, topY: 7.5, walkableTop: false });
        aabbs.push({ minX: gx + gw / 2 - 0.6, maxX: gx + gw / 2 + 0.6, minZ: b.z - gd / 2, maxZ: b.z + gd / 2, topY: 7.5, walkableTop: false });
      }

      // Mega Airport Control Tower + Parked Commercial Airliner Hull
      if (b.style === "airport_mega") {
        aabbs.push({ minX: b.x + b.w / 2 + 2, maxX: b.x + b.w / 2 + 10, minZ: b.z - 10, maxZ: b.z - 2, topY: 38 });
        aabbs.push({ minX: b.x - 28, maxX: b.x, minZ: b.z + b.d / 2 + 28, maxZ: b.z + b.d / 2 + 40, topY: 10 });
      }
    });

    // 2. All Admin-Spawned Custom Citizen Houses (Xyrox City)
    if (G.regionId === "xyrox") {
      (G.worldState.customCitizens || []).forEach(c => {
        surfs.push({ minX: c.x + 4 - 25, maxX: c.x + 4 + 25, minZ: c.z + 2 - 19, maxZ: c.z + 2 + 19, y: 0.51 });
        aabbs.push({ minX: c.x - 12.7, maxX: c.x + 12.7, minZ: c.z - 9.7, maxZ: c.z + 9.7, topY: 12, walkableTop: false });
        const gx = c.x + 9 + 8.5;
        aabbs.push({ minX: gx - 7.5, maxX: gx + 7.5, minZ: c.z - 7.0, maxZ: c.z - 6.0, topY: 7.5, walkableTop: false });
        aabbs.push({ minX: gx + 6.9, maxX: gx + 8.1, minZ: c.z - 6.5, maxZ: c.z + 6.5, topY: 7.5, walkableTop: false });
      });
    }

    // 3. Bus Stop Concrete Pads (y = 0.30) + Solid Back Shelter Wall!
    (reg.busStops || []).forEach(bs => {
      surfs.push({ minX: bs.x - 3.4, maxX: bs.x + 3.4, minZ: bs.z - 1.9, maxZ: bs.z + 1.9, y: 0.30 });
      aabbs.push({ minX: bs.x - 3.0, maxX: bs.x + 3.0, minZ: bs.z - 1.5, maxZ: bs.z - 0.85, topY: 3.6, walkableTop: false });
    });

    // 4. Attractions: Central Park, Wildlife Zoo & Champions Football Turf Surfaces + Solid Fences/Props!
    if (reg.attractions) {
      if (reg.attractions.park) {
        const pk = reg.attractions.park, pw = pk.w || 72, pd = pk.d || 72;
        surfs.push({ minX: pk.x - pw / 2, maxX: pk.x + pw / 2, minZ: pk.z - pd / 2, maxZ: pk.z + pd / 2, y: 0.45 });
        // Entrance Arch Pillars
        aabbs.push({ minX: pk.x - 6.2, maxX: pk.x - 4.8, minZ: pk.z + pd / 2 - 2.7, maxZ: pk.z + pd / 2 - 1.3, topY: 9, walkableTop: false });
        aabbs.push({ minX: pk.x + 4.8, maxX: pk.x + 6.2, minZ: pk.z + pd / 2 - 2.7, maxZ: pk.z + pd / 2 - 1.3, topY: 9, walkableTop: false });
        // Flowerbeds & Park Benches
        [[-18, -16], [18, 16], [18, -18], [-16, -24]].forEach(pos => {
          aabbs.push({ minX: pk.x + pos[0] - 4.1, maxX: pk.x + pos[0] + 4.1, minZ: pk.z + pos[1] - 2.2, maxZ: pk.z + pos[1] + 2.2, topY: 1.4, walkableTop: false });
        });
        [[-8, 6], [8, 6], [-8, -6], [8, -6]].forEach(bp => {
          aabbs.push({ minX: pk.x + bp[0] - 1.75, maxX: pk.x + bp[0] + 1.75, minZ: pk.z + bp[1] - 0.55, maxZ: pk.z + bp[1] + 0.55, topY: 1.2, walkableTop: false });
        });
        // Park Trees + Ferris Wheel Support Base
        [[-26, 26], [26, 26], [-26, -26], [26, -26], [24, 6], [-24, -6]].forEach(tp => {
          attrCircles.push({ x: pk.x + tp[0], z: pk.z + tp[1], r: 0.9, topY: 10 });
        });
        attrCircles.push({ x: pk.x + 14, z: pk.z - 12, r: 4.5, topY: 22 });
      }
      if (reg.attractions.zoo) {
        const z = reg.attractions.zoo, zw = z.w || 74, zd = z.d || 74;
        surfs.push({ minX: z.x - zw / 2, maxX: z.x + zw / 2, minZ: z.z - zd / 2, maxZ: z.z + zd / 2, y: 0.46 });
        // Grand Zoo Gate Pillars
        aabbs.push({ minX: z.x - 7.4, maxX: z.x - 5.6, minZ: z.z + zd / 2 - 2.9, maxZ: z.z + zd / 2 - 1.1, topY: 9.5, walkableTop: false });
        aabbs.push({ minX: z.x + 5.6, maxX: z.x + 7.4, minZ: z.z + zd / 2 - 2.9, maxZ: z.z + zd / 2 - 1.1, topY: 9.5, walkableTop: false });
        // Solid Viewing Fence Walls around all 4 Animal Enclosures!
        [[-19, -19], [19, -19], [-19, 19], [19, 19]].forEach(h => {
          const hx = z.x + h[0], hz = z.z + h[1];
          aabbs.push({ minX: hx - 12.2, maxX: hx + 12.2, minZ: hz - 12.35, maxZ: hz - 11.65, topY: 2.3, walkableTop: false });
          aabbs.push({ minX: hx - 12.2, maxX: hx + 12.2, minZ: hz + 11.65, maxZ: hz + 12.35, topY: 2.3, walkableTop: false });
          aabbs.push({ minX: hx - 12.35, maxX: hx - 11.65, minZ: hz - 12.2, maxZ: hz + 12.2, topY: 2.3, walkableTop: false });
          aabbs.push({ minX: hx + 11.65, maxX: hx + 12.35, minZ: hz - 12.2, maxZ: hz + 12.2, topY: 2.3, walkableTop: false });
          attrCircles.push({ x: hx - 8, z: hz - 8, r: 0.85, topY: 9 });
        });
      }
      if (reg.attractions.turf) {
        const tf = reg.attractions.turf, tw = tf.w || 68, td = tf.d || 44;
        surfs.push({ minX: tf.x - tw / 2, maxX: tf.x + tw / 2, minZ: tf.z - td / 2, maxZ: tf.z + td / 2, y: 0.42 });
        // North & South Perimeter Boards (leaving South center entrance open!)
        aabbs.push({ minX: tf.x - tw / 2 + 1, maxX: tf.x + tw / 2 - 1, minZ: tf.z - td / 2 + 0.4, maxZ: tf.z - td / 2 + 1.2, topY: 1.9, walkableTop: false });
        aabbs.push({ minX: tf.x - tw / 2 + 1, maxX: tf.x - 5.5, minZ: tf.z + td / 2 - 1.2, maxZ: tf.z + td / 2 - 0.4, topY: 1.9, walkableTop: false });
        aabbs.push({ minX: tf.x + 5.5, maxX: tf.x + tw / 2 - 1, minZ: tf.z + td / 2 - 1.2, maxZ: tf.z + td / 2 - 0.4, topY: 1.9, walkableTop: false });
        // 4 Stadium Floodlight Poles
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
          attrCircles.push({ x: tf.x + c[0] * (tw / 2 - 1.5), z: tf.z + c[1] * (td / 2 - 1.5), r: 0.65, topY: 17 });
        });
      }
    }

    // 5B. Walk-In Mysterious Portal Tree Hollow Bark Walls (Left/Right/Back solid, Front Ant-Size Hollow OPEN!)
    const allHomeTrees = (G.mysteriousTrees || []).concat(G.regionId === "xyrox" ? (G.customMysteriousTrees || []) : []);
    allHomeTrees.forEach(mt => {
      if (mt && mt.wallAABBs) mt.wallAABBs.forEach(wb => aabbs.push(wb));
    });

    G.staticAABBs = aabbs;
    G.staticSurfaces = surfs;
    G.attractionCircles = attrCircles;
  }

  function rebuildCustomHouses() {
    if (!G.customHouseGroup) return;
    while (G.customHouseGroup.children.length) G.customHouseGroup.remove(G.customHouseGroup.children[0]);
    G.customMysteriousTrees = [];
    (G.worldState.customCitizens || []).forEach(c => {
      const grp = W3D.createEditableHome3D({ x: c.x, z: c.z, w: 18, d: 14, name: `${c.houseName} (${c.name})` }, { wallColor: c.color || "#38bdf8", roofColor: "#eab308", floors: 1, hasGarage: true, hasGarden: true }, G.poolWaterMat);
      const npc = W3D.createDudeCharacter(c.color || "#38bdf8", c.name, false, "none", c.gender || "male"); npc.position.set(5, 0.42, 11); grp.add(npc);
      G.customHouseGroup.add(grp);
      if (MINI && MINI.createMysteriousPortalTree3D) {
        const cmt = MINI.createMysteriousPortalTree3D(c.x - 23.5, c.z + 5.5, 0, `MYSTERIOUS TREE (${c.name})`);
        G.customHouseGroup.add(cmt.group);
        G.customMysteriousTrees.push(cmt);
      }
    });
    rebuildStaticColliders();
  }

  // ---------------- PERSISTENT PARKED VEHICLES (NEVER DISAPPEAR ON EXIT!) ----------------
  function rebuildParkedVehicles3D() {
    if (!G.parkedGroup) return;
    while (G.parkedGroup.children.length) G.parkedGroup.remove(G.parkedGroup.children[0]);
    G.parkedMeshes = [];
    (G.player.parkedVehicles || []).forEach(pv => {
      if ((pv.region || "xyrox") !== G.regionId) return;
      const spec = DATA.VEHICLES.find(v => v.name === pv.name) || DATA.VEHICLES[0];
      const pvScale = (pv.tinyScale && pv.tinyScale < 0.5) ? 0.16 : 1.0;
      const mesh = W3D.create3DVehicle({ ...spec, color: pv.color || spec.color }, false);
      mesh.scale.setScalar(pvScale);
      mesh.position.set(pv.x, getExteriorGroundY(pv.x, pv.z), pv.z); mesh.rotation.y = pv.rotY || 0;
      const tagTxt = pvScale < 0.5 ? `${pv.name} [ANT-SIZE]` : `${pv.name} [${pv.plate || G.player.plate}]`;
      const lbl = W3D.makeLabelSprite(tagTxt, "rgba(6,11,24,0.78)", pvScale < 0.5 ? "#22d3ee" : "#38bdf8");
      lbl.scale.set(6.5, 1.1, 1); lbl.position.y = spec.bike ? 2.6 : 3.2; mesh.add(lbl);
      G.parkedGroup.add(mesh);
      G.parkedMeshes.push({ data: pv, spec: { ...spec, color: pv.color || spec.color }, mesh, tinyScale: pvScale, targetScale: pvScale });
    });
  }

  // ---------------- "YOUR HOUSE" LIVE ARCHITECT STUDIO (8 SCROLLABLE PREMIUM TEXTURES, PAINT, GLASS & MOOD!) ----------------
  function renderHomeTextureSwatches() {
    const box = document.getElementById("heTexScroll");
    if (!box || !window.XyroxArch3D) return;
    const curTex = (G.player.homeCustom && G.player.homeCustom.wallTexture) || (G.player.isVIP ? "stark_glass" : "italian_marble");
    box.innerHTML = window.XyroxArch3D.WALL_TEXTURES.map(t => `
      <button type="button" class="tex-swatch ${t.id === curTex ? 'active' : ''}" onclick="selectHomeTexture('${t.id}')">
        <span class="tex-preview" style="background:${t.preview};"></span>
        <span class="tex-name">${t.name}</span>
      </button>
    `).join("");
  }

  window.selectHomeTexture = function(texId) {
    if (!G.player.homeCustom) return;
    G.player.homeCustom.wallTexture = texId;
    renderHomeTextureSwatches();
    applyHomeEditLive();
    const meta = window.XyroxArch3D && window.XyroxArch3D.WALL_TEXTURES.find(t => t.id === texId);
    toast(`Your House Texture: ${meta ? meta.name : texId}`);
  };

  window.openHomeEditor = function() {
    const targetId = getPersonalHomeId();
    if (!targetId) return toast("Fly back to Xyrox City to customize Your House!");
    const wasInsideHome = G.inInterior && G.currentBuilding && G.currentBuilding.id === targetId;
    if (G.inInterior && !wasInsideHome) exitBuilding3D();
    if (!wasInsideHome) {
      const b = getRegion().buildings.find(x => x.id === targetId);
      if (b) { G.player.x = b.x; G.player.z = b.z + b.d / 2 + 26; G.player.camYaw = 0; }
    }
    const hc = G.player.homeCustom;
    if (!hc.wallTexture) hc.wallTexture = G.player.isVIP ? "stark_glass" : "italian_marble";
    if (!hc.glassColor) hc.glassColor = "#38bdf8";
    if (!hc.interiorMood) hc.interiorMood = G.player.isVIP ? "cyber_blue" : "daylight";

    renderHomeTextureSwatches();
    document.getElementById("heWall").value = hc.wallColor || "#f8fafc";
    document.getElementById("heRoof").value = hc.roofColor || "#0f172a";
    const gEl = document.getElementById("heGlass"); if (gEl) gEl.value = hc.glassColor || "#38bdf8";
    document.getElementById("heNeonCol").value = hc.neonColor || "#38bdf8";
    const mEl = document.getElementById("heMood"); if (mEl) mEl.value = hc.interiorMood || "daylight";
    document.getElementById("heFloors").value = hc.floors || (G.player.isVIP ? 3 : 2);
    document.getElementById("heGarage").checked = !!hc.hasGarage;
    document.getElementById("hePool").checked = !!hc.hasPool;
    document.getElementById("heHelipad").checked = !!hc.hasHelipad;
    document.getElementById("heGarden").checked = !!hc.hasGarden;
    document.getElementById("heNeon").checked = !!hc.hasNeon;
    document.getElementById("homeEditorPanel").style.display = "flex";
    toast("YOUR HOUSE Architect Studio Open — Scroll textures & paint live!");
  };

  window.closeHomeEditor = function() { document.getElementById("homeEditorPanel").style.display = "none"; };

  window.applyHomeEditLive = function() {
    const hc = G.player.homeCustom;
    const newFloors = Number(document.getElementById("heFloors").value);
    const wantPool = document.getElementById("hePool").checked;
    const wantHeli = document.getElementById("heHelipad").checked;
    let cost = 0;
    if (!G.player.isVIP) {
      if (newFloors > hc.floors) cost += (newFloors - hc.floors) * 15000;
      if (wantPool && !hc.hasPool) cost += 20000;
      if (wantHeli && !hc.hasHelipad) cost += 35000;
      if (cost > G.player.money) {
        toast(`Need $${cost.toLocaleString()} for this upgrade!`);
        document.getElementById("heFloors").value = hc.floors;
        document.getElementById("hePool").checked = hc.hasPool;
        document.getElementById("heHelipad").checked = hc.hasHelipad;
        return;
      }
      G.player.money -= cost;
    }
    hc.wallColor = document.getElementById("heWall").value;
    hc.roofColor = document.getElementById("heRoof").value;
    const gEl = document.getElementById("heGlass"); if (gEl) hc.glassColor = gEl.value;
    hc.neonColor = document.getElementById("heNeonCol").value;
    const mEl = document.getElementById("heMood"); if (mEl) hc.interiorMood = mEl.value;
    hc.floors = newFloors;
    hc.hasGarage = document.getElementById("heGarage").checked;
    hc.hasPool = wantPool;
    hc.hasHelipad = wantHeli;
    hc.hasGarden = document.getElementById("heGarden").checked;
    hc.hasNeon = document.getElementById("heNeon").checked;
    rebuildPersonalHome3D();
    // If currently standing inside Your House, refresh interior live so new lighting mood/glass/floors show instantly!
    if (G.inInterior && G.currentBuilding && G.currentBuilding.id === getPersonalHomeId()) {
      const savedX = G.player.x, savedY = G.player.y, savedZ = G.player.z;
      if (G.interiorObj) G.scene.remove(G.interiorObj.group);
      const hr = G.worldState.settings.timeOfDay;
      G.interiorObj = W3D.buildInterior3D(G.currentBuilding, hr < 6 || hr > 19, G.regionId, G.player.homeCustom);
      G.scene.add(G.interiorObj.group);
      G.player.x = savedX; G.player.y = Math.min(savedY, (newFloors - 1) * 6.4); G.player.z = savedZ;
    }
    syncPlayerToWorld(); updateHUD();
    if (cost > 0) { playSFX("cash"); toast(`Upgraded Your House for $${cost.toLocaleString()}!`); }
  };

  window.parkCarInHomeGarage = function() {
    if (!G.player.inCar) return toast("Drive a car or bike first to park it in your garage!");
    if (G.regionId !== "xyrox") return toast("Home Garage is in Xyrox City!");
    const targetId = G.player.isVIP ? "anwar_villa" : "starter_home";
    const b = getRegion().buildings.find(x => x.id === targetId);
    const gx = b.x + b.w / 2 + 8.5, gz = b.z + 2;
    G.player.x = gx; G.player.z = gz; G.player.rotY = 0;
    toggleVehicle(); // Exits & saves vehicle permanently inside the 3D garage!
    toast("Parked & Saved in your Private 3D Garage!");
  };

  // ---------------- AIRPORT SECURITY -> BOARDING -> 3D FLIGHT TO HYPER CITY ----------------
  function handleAirportCheckIn() {
    if (MP && MP.openAirportCheckIn) { MP.openAirportCheckIn(); return; }
    const reg = getRegion();
    const price = G.player.isVIP ? 0 : reg.ticketPrice;
    openModal(`CHECK-IN COUNTER — FLIGHT TO ${reg.destName}`, `
      <div class="item-card">
        <div><h4>Boarding Pass: ${reg.name} &rarr; ${reg.destName}</h4><p>International Commercial Airliner • Gate A1</p></div>
        <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="buyFlightTicket(${price})">${G.player.isVIP ? 'VIP FREE PASS' : 'BUY $' + price}</button>
      </div>`);
  }
  window.buyFlightTicket = function(price) {
    if (G.player.money < price && !G.player.isVIP) return toast("Not enough cash for flight ticket!");
    if (!G.player.isVIP) G.player.money -= price;
    G.airportState.hasTicket = true;
    playSFX("cash"); updateHUD(); closeModal();
    toast("Boarding Pass Issued! Now walk through the SECURITY CHECKPOINT!");
  };

  function handleAirportSecurity() {
    if (!G.airportState.hasTicket) { playSFX("scan_fail"); return toast("Stop! Buy a Flight Ticket at Check-In Desk #1 first!"); }
    const hasGuns = G.player.weapons.some(w => w !== "fists");
    if (G.player.wanted > 0 && !G.player.isVIP) {
      playSFX("scan_fail");
      if (G.interiorObj && G.interiorObj.securityLightMat) G.interiorObj.securityLightMat.color.setHex(0xef4444);
      toast("SECURITY ALERT! Wanted Criminal detected! Clear Wanted Stars first!");
      return;
    }
    if (hasGuns && !G.player.isVIP && !G.airportState.securityCleared) {
      playSFX("scan_fail");
      if (G.interiorObj && G.interiorObj.securityLightMat) G.interiorObj.securityLightMat.color.setHex(0xef4444);
      openModal("AIRPORT SECURITY SEARCH", `
        <div class="item-card" style="border-color:#ef4444;background:#2a1215;">
          <div><h4>METAL DETECTOR TRIGGERED</h4><p>Security Officer found weapons in your bag. Store weapons in airport locker to pass?</p></div>
          <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="passSecurityCheck(true)">STORE & PASS</button>
        </div>`);
      return;
    }
    passSecurityCheck(false);
  }
  window.passSecurityCheck = function(storeWeapons) {
    if (storeWeapons) { G.player.activeWeapon = "fists"; W3D.setCharacterWeapon(G.playerMesh, "fists"); }
    closeModal();
    // Premium 1.7s Airport Security Walk-Through Laser Scanner Animation!
    G.animSeq = {
      type: "airport_scan",
      t: 0,
      duration: 105,
      startX: G.player.x, startZ: G.player.z
    };
    if (G.interiorObj && G.interiorObj.securityScanBar) G.interiorObj.securityScanBar.visible = true;
    setCinematicCaption("AIRPORT SECURITY: WALKING THROUGH BODY & LUGGAGE SCANNER...");
    playSFX("door");
  };

  function handleAirportBoarding() {
    if (MP && MP.handleAirportGateBoard) { MP.handleAirportGateBoard(); return; }
    if (!G.airportState.hasTicket) return toast("Buy your ticket at Check-In Desk first!");
    if (!G.airportState.securityCleared) return toast("Pass through the Security Scanner Checkpoint first!");
    const dest = getRegion().destRegion;
    startFlightCutscene(dest, null);
  }

  window.toggleFlightCabinView = function() {
    if (!G.flight.active) return;
    if (G.flight.phase === "landing") return toast("Watch the Runway Landing Touchdown!");
    G.flight.viewMode = (G.flight.viewMode === "indoor") ? "outdoor" : "indoor";
    const isIn = (G.flight.viewMode === "indoor");
    if (G.flight.cabinGroup) G.flight.cabinGroup.visible = isIn;
    G.exteriorGroup.visible = !isIn;
    if (G.flight.planeMesh) G.flight.planeMesh.visible = !isIn;
    const btn = document.getElementById("flightViewToggleBtn");
    if (btn) btn.textContent = isIn ? "VIEW: INDOOR CABIN (TAP FOR OUTSIDE)" : "VIEW: OUTSIDE AIRLINER (TAP FOR CABIN)";
  };

  function startFlightCutscene(destRegion, crewList = null) {
    const destName = DATA.REGIONS[destRegion].name;
    // Exit Departure Airport Interior cleanly
    if (G.inInterior) {
      standUpPosture(true);
      if (G.interiorObj) { G.scene.remove(G.interiorObj.group); G.interiorObj = null; }
      G.inInterior = false; G.currentBuilding = null;
    }
    G.airportState = { hasTicket: false, securityCleared: false };
    G.flight.active = true; G.flight.phase = "boarding"; G.flight.progress = 0;
    G.flight.destRegion = destRegion; G.flight.viewMode = "indoor"; G.flight.landSmokeDone = false;
    G.playerMesh.visible = false; G.fpsModel.visible = false;
    G.exteriorGroup.visible = false;
    document.getElementById("hud").style.display = "none";

    // Build Destination World right now in background so Runway Landing happens on the real destination Airport!
    buildRegionWorld(destRegion);

    // 1) Build Premium 3D Airplane Cabin Interior (for Boarding Walk + Indoor Window-Seat Cruise!)
    const cabin = W3D.createAirplaneCabin3D(destName, destRegion === "hyper", G.player.outfitColor, G.player.glasses, G.player.gender, crewList);
    G.scene.add(cabin);
    G.flight.cabinGroup = cabin;

    // 2) Spawn Wide-Body Commercial Airliner (hidden until user switches to Outdoor View or Landing Approach!)
    const plane = W3D.createCommercialAirliner();
    plane.position.set(0, 75, 180); plane.rotation.y = Math.PI; plane.visible = false;
    G.scene.add(plane);
    G.flight.planeMesh = plane;

    const fhud = document.getElementById("flightHud");
    document.getElementById("flightTitle").textContent = `XYROX AIRWAYS FLIGHT 007 -> ${destName}`;
    document.getElementById("flightSub").textContent = "Boarding Airliner Cabin — Taking Window Seat 4A...";
    const btn = document.getElementById("flightViewToggleBtn");
    if (btn) { btn.style.display = "inline-flex"; btn.textContent = "VIEW: INDOOR CABIN (TAP FOR OUTSIDE)"; }
    fhud.style.display = "block";
    setCinematicCaption("BOARDING COMMERCIAL AIRLINER — WELCOME ABOARD!");
    playSFX("door");
  }

  function finishFlightCutscene() {
    if (G.flight.planeMesh) { G.scene.remove(G.flight.planeMesh); G.flight.planeMesh = null; }
    if (G.flight.cabinGroup) { G.scene.remove(G.flight.cabinGroup); G.flight.cabinGroup = null; }
    G.flight.active = false;
    G.exteriorGroup.visible = true;
    document.getElementById("flightHud").style.display = "none";
    setCinematicCaption("");
    document.getElementById("hud").style.display = "block";

    const dest = G.flight.destRegion;
    // Arrive right at the Destination International Airport Terminal Arrivals!
    const destAp = getRegion().buildings.find(b => b.type === "airport");
    const sqIdx = MP ? Math.max(0, MP.getSquad().findIndex(p => p.name === G.player.name)) : 0;
    const offX = (sqIdx % 4) * 3.0 - 3.0;
    if (dest === "hyper") { G.player.x = 45 + offX; G.player.y = 0; G.player.z = 216; }
    else { G.player.x = -55 + offX; G.player.y = 0; G.player.z = 232; }
    G.player.rotY = Math.PI; G.playerMesh.visible = true;
    syncPlayerToWorld(); refreshControlCluster(); updateHUD();
    playSFX("cash");
    toast(`TOUCHDOWN AT ${DATA.REGIONS[dest].name} INT'L AIRPORT! Welcome!`);
    if (destAp && Math.random() < 0) enterBuilding3D(destAp);
  }

  // ---------------- SEAMLESS 3D INTERIORS + SIT / BED SLEEP ----------------
  function enterBuilding3D(building) {
    if (G.inInterior) return;
    if (G.player.inCar) toggleVehicle(); // Safely parks car outside instead of deleting it!
    playSFX("door");
    G.exteriorSavedPos = { x: G.player.x, z: G.player.z };
    G.currentBuilding = building; G.inInterior = true; G.posture = "stand";
    G.airportState = { hasTicket: false, securityCleared: false };
    G.exteriorGroup.visible = false;

    const hr = G.worldState.settings.timeOfDay;
    const hCfg = (building.editableOwner === "Anwar Sath") ? ((G.worldState.players["Anwar Sath"] || {}).homeCustom || G.player.homeCustom) : G.player.homeCustom;
    G.interiorObj = W3D.buildInterior3D(building, hr < 6 || hr > 19, G.regionId, hCfg);
    G.scene.add(G.interiorObj.group);

    G.player.x = 0; G.player.y = 0; G.player.z = G.interiorObj.bounds.halfD - 3.5;
    G.player.rotY = Math.PI; G.player.camYaw = 0;
    G.scene.background.setHex(0x0b1120);
    if (G.scene.fog) { G.scene.fog.near = 60; G.scene.fog.far = 180; }

    refreshControlCluster(); updateHUD();
    toast(`Entered ${building.name}`);
  }
  window.enterBuilding3D = enterBuilding3D;

  window.exitBuilding3D = function() {
    if (!G.inInterior) return;
    standUpPosture(true); playSFX("door");
    if (G.interiorObj) { G.scene.remove(G.interiorObj.group); G.interiorObj = null; }
    const cb = G.currentBuilding;
    G.inInterior = false; G.currentBuilding = null; G.exteriorGroup.visible = true;
    if (cb && cb.d) { G.player.x = cb.x; G.player.z = cb.z + cb.d / 2 + 5.5; } else { G.player.x = G.exteriorSavedPos.x; G.player.z = G.exteriorSavedPos.z + 4; }
    G.player.y = 0;
    applyStreamingFogBounds();
    refreshControlCluster(); updateHUD(); toast("Exited to " + getRegion().name);
  };

  function sitOnFurniture(hs) {
    G.posture = "sit"; G.player.bedSlot = -1; G.player.bedRef = hs;
    const sRot = hs.rotY || 0;
    G.player.x = hs.x + Math.sin(sRot) * 0.32;
    G.player.y = (hs.y || 0) + 0.56;
    G.player.z = hs.z + Math.cos(sRot) * 0.32;
    G.player.rotY = sRot;
    G.player.stamina = 100; showPostureBar("sit"); syncPlayerToWorld(); toast("Seated comfortably!");
  }

  function findCoSleepPartner() {
    const st = window.XyroxSync.getState();
    const curId = G.currentBuilding ? G.currentBuilding.id : "";
    const now = Date.now();
    const others = Object.values(st.players || {}).filter(p =>
      p.name !== G.player.name && (p.online !== false) && (now - (p.lastSeen || 0) < 15000)
    );
    // Priority 1: Partner lying right beside you on the same double bed!
    const onSameBed = others.find(p => p.inInteriorId === curId && p.posture === "lie");
    if (onSameBed) return { partner: onSameBed, inBed: true };
    // Priority 2: Connected partner in the same house!
    const inSameHouse = others.find(p => p.inInteriorId === curId);
    if (inSameHouse) return { partner: inSameHouse, inBed: false };
    return null;
  }

  function cleanupCoSleepMoodProps() {
    stopRomanticMoodAudioLoop();
    G.coSleepMoodActive = false;
    G.player.bedMood = false;
    const vig = document.getElementById("romanticVignette");
    if (vig) vig.classList.remove("active");
    if (G.coSleepLight && G.interiorObj) {
      G.interiorObj.group.remove(G.coSleepLight);
    }
    G.coSleepLight = null;
    if (G.coSleepBlanket && G.interiorObj) {
      G.interiorObj.group.remove(G.coSleepBlanket);
    }
    G.coSleepBlanket = null;
  }

  function ensureCoSleepMoodVisuals(hs) {
    if (!G.interiorObj || !hs) return;
    const by = hs.bedY || ((hs.y || 0) + 2.04);
    if (!G.coSleepLight) {
      const rl = new THREE.PointLight(0xf43f5e, 1.85, 22);
      rl.position.set(hs.x, by + 3.2, hs.z);
      G.interiorObj.group.add(rl);
      G.coSleepLight = rl;
    }
    if (!G.coSleepBlanket) {
      // Tasteful Animated Glossy Crimson-Rose Silk Blanket draped over both partners on the Double Bed!
      const bGeo = new THREE.PlaneGeometry(4.4, 3.6, 10, 8);
      bGeo.rotateX(-Math.PI / 2);
      const bMat = new THREE.MeshStandardMaterial({
        color: 0xe11d48,
        emissive: 0x881337,
        emissiveIntensity: 0.28,
        roughness: 0.34,
        metalness: 0.14,
        transparent: true,
        opacity: 0.90,
        side: THREE.DoubleSide
      });
      const blanket = new THREE.Mesh(bGeo, bMat);
      blanket.position.set(hs.x, by + 0.44, hs.z + 0.35);
      blanket.userData.basePos = bGeo.attributes.position.array.slice();
      G.interiorObj.group.add(blanket);
      G.coSleepBlanket = blanket;
    }
    const vig = document.getElementById("romanticVignette");
    if (vig) vig.classList.add("active");
  }

  window.toggleRomanticBedMood = function(forceVal = null, fromRemote = false) {
    if (G.posture !== "lie" || !G.inInterior || !G.player.bedRef) return;
    const cp = findCoSleepPartner();
    const nextState = (forceVal !== null) ? !!forceVal : !G.coSleepMoodActive;
    if (nextState && !cp) {
      return toast("Invite a friend to lie on the Double Bed beside you for Romantic Co-Sleep Mood!");
    }
    G.coSleepMoodActive = nextState;
    G.player.bedMood = nextState;
    const curId = G.currentBuilding ? G.currentBuilding.id : "";
    if (!fromRemote && MP && MP.broadcastCoSleepMood) {
      MP.broadcastCoSleepMood(nextState, curId, false);
    }
    if (nextState) {
      ensureCoSleepMoodVisuals(G.player.bedRef);
      spawnCoSleepHeartBurst(G.player.bedRef.x, G.player.bedRef.y || G.player.y, G.player.bedRef.z, 18);
      startRomanticMoodAudioLoop(cp ? cp.partner.name : "Partner");
      setCinematicCaption(`ROMANTIC MOOD WITH ${(cp ? cp.partner.name : "PARTNER").toUpperCase()}...`);
      toast(`Romantic Mood Active with ${cp ? cp.partner.name : "Partner"}!`);
    } else {
      cleanupCoSleepMoodProps();
      setCinematicCaption("");
      toast("Romantic Mood paused.");
    }
    showPostureBar("lie");
    sendFastPlayerDelta(true);
  };

  function lieOnBed(hs) {
    G.posture = "lie"; G.player.bedRef = hs;
    const st = window.XyroxSync.getState();
    const curId = G.currentBuilding ? G.currentBuilding.id : "";
    const slot0Taken = Object.values(st.players || {}).some(p => p.name !== G.player.name && p.inInteriorId === curId && p.posture === "lie" && p.bedSlot === 0);
    G.player.bedSlot = slot0Taken ? 1 : 0;
    const offsetX = G.player.bedSlot === 0 ? -1.18 : 1.18;
    G.player.x = hs.x + offsetX;
    G.player.y = hs.bedY || ((hs.y || 0) + 2.04);
    G.player.z = hs.z;
    G.player.rotY = hs.rotY || 0;
    G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
    G.player.bedMood = false;
    syncPlayerToWorld();
    showPostureBar("lie"); updateHUD();
    const cp = findCoSleepPartner();
    if (cp && cp.inBed) {
      spawnCoSleepHeartBurst(hs.x, G.player.y, hs.z, 10);
      playBedCreakSFX(0.7);
      toast(`Lying beside ${cp.partner.name}! Tap ROMANTIC MOOD or SLEEP TOGETHER!`);
      // If partner already turned on Romantic Mood, sync right into it!
      if (cp.partner.bedMood) toggleRomanticBedMood(true, true);
    } else {
      toast("Lying on Double Bed (Slot " + (G.player.bedSlot + 1) + "/2) — A friend can lie right beside you!");
    }
  }

  function spawnCoSleepHeartBurst(bx, by, bz, count = 14) {
    if (!G.interiorObj) return;
    const cols = [0xf43f5e, 0xf472b6, 0xfacc15, 0xfb7185, 0xe879f9];
    for (let i = 0; i < count; i++) {
      const hm = W3D.createHeartParticleMesh(cols[i % cols.length]);
      const sc = 0.72 + Math.random() * 0.55;
      hm.scale.setScalar(sc);
      hm.position.set(bx + (Math.random() - 0.5) * 4.2, by + 0.65 + Math.random() * 1.4, bz + (Math.random() - 0.5) * 3.8);
      G.interiorObj.group.add(hm);
      G.coSleepHearts.push({ mesh: hm, vy: 0.028 + Math.random() * 0.025, sway: Math.random() * 6.2, life: 105 + Math.floor(Math.random() * 35) });
    }
  }

  window.sleepTillMorning = function(fromRemote = false) {
    const cp = findCoSleepPartner();
    const fade = document.getElementById("sleepFade");
    const willHaveBaby = !!(cp && cp.partner);
    const curId = G.currentBuilding ? G.currentBuilding.id : "";
    if (willHaveBaby) {
      if (!fromRemote && MP && MP.broadcastCoSleepMood) MP.broadcastCoSleepMood(true, curId, true);
      G.coSleepMoodActive = true;
      G.player.bedMood = true;
      if (G.player.bedRef) ensureCoSleepMoodVisuals(G.player.bedRef);
      spawnCoSleepHeartBurst(G.player.x, G.player.y, G.player.z, 22);
      playRomanticMoodAudio(cp.partner.name, true);
      setCinematicCaption(`ROMANTIC NIGHT WITH ${cp.partner.name.toUpperCase()}...`);
    }
    setTimeout(() => {
      if (willHaveBaby) {
        spawnCoSleepHeartBurst(G.player.x, G.player.y, G.player.z, 18);
      }
      fade.innerHTML = willHaveBaby
        ? `<div style="color:#f9a8d4;font-size:20px;">ROMANTIC NIGHT WITH ${cp.partner.name.toUpperCase()}...</div><div style="font-size:13px;color:#fef08a;margin-top:6px;">MORNING SURPRISE ARRIVING...</div>`
        : `<div>SLEEPING... RESTORING ENERGY</div>`;
      fade.style.opacity = "1";
    }, willHaveBaby ? 2350 : 60);

    setTimeout(() => {
      cleanupCoSleepMoodProps();
      window.XyroxSync.updateState(st => { st.settings.timeOfDay = 7; });
      G.worldState.settings.timeOfDay = 7; G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
      if (willHaveBaby) {
        const baseY = G.player.bedRef ? (G.player.bedRef.y || 0) : 0;
        if (!fromRemote) {
          window.XyroxSync.spawnBaby(G.player.name, cp.partner.name, G.regionId, curId, G.player.x, baseY, G.player.z + 3.6);
        }
        fade.innerHTML = `<div>GOOD MORNING — 07:00 AM</div><div style="font-size:15px;color:#f9a8d4;margin-top:6px;">A CUTE BABY ARRIVED! "I AM YOUR BABY!"</div>`;
        playBabyVoice("I am your baby! Hehe!");
      } else {
        fade.innerHTML = `<div>GOOD MORNING — 07:00 AM</div>`;
      }
      updateHUD();
    }, willHaveBaby ? 3600 : 950);

    setTimeout(() => {
      fade.style.opacity = "0";
      setCinematicCaption("");
      standUpPosture(false);
      if (willHaveBaby) {
        playSFX("cash");
        toast(`CONGRATS! A cute 3D Baby spawned behind you saying "I am your baby!"`);
      } else {
        toast("Woke up refreshed at 07:00 AM!");
      }
    }, willHaveBaby ? 4900 : 2050);
  };

  window.standUpPosture = function(silent = false) {
    if (G.posture === "stand") return;
    const wasMood = G.coSleepMoodActive;
    const curId = G.currentBuilding ? G.currentBuilding.id : "";
    cleanupCoSleepMoodProps();
    if (wasMood && MP && MP.broadcastCoSleepMood) MP.broadcastCoSleepMood(false, curId, false);
    setCinematicCaption("");
    const baseY = G.player.bedRef ? (G.player.bedRef.y || 0) : 0;
    if (G.posture === "lie" && G.player.bedRef) G.player.z = G.player.bedRef.z + 4.0;
    G.posture = "stand"; G.player.bedSlot = -1; G.player.bedRef = null;
    G.player.y = baseY;
    if (G.playerMesh) G.playerMesh.rotation.set(0, G.player.rotY, 0);
    document.getElementById("postureBar").style.display = "none";
    syncPlayerToWorld();
    if (!silent) toast("Stood up");
  };

  function showPostureBar(mode) {
    const bar = document.getElementById("postureBar");
    if (mode === "lie") {
      const cp = findCoSleepPartner();
      const moodBtn = cp
        ? `<button class="posture-btn romantic ${G.coSleepMoodActive ? 'on' : ''}" onclick="toggleRomanticBedMood()">&#10084; ${G.coSleepMoodActive ? 'STOP MOOD' : 'ROMANTIC MOOD'}</button>`
        : "";
      const sleepLbl = cp ? `SLEEP WITH ${cp.partner.name.toUpperCase()} (BABY!)` : "SLEEP TILL MORNING";
      bar.innerHTML = `${moodBtn}
         <button class="posture-btn gold" onclick="sleepTillMorning()"><span class="svg-ico">${ICO.bed}</span> ${sleepLbl}</button>
         <button class="posture-btn" onclick="standUpPosture()"><span class="svg-ico">${ICO.up}</span> GET UP</button>`;
    } else {
      bar.innerHTML = `<button class="posture-btn gold" onclick="standUpPosture()"><span class="svg-ico">${ICO.up}</span> STAND UP</button>`;
    }
    bar.style.display = "flex";
  }

  // ---------------- GLASSES & AUTO HELMET ----------------
  window.equipGlasses = function(styleId, price = 0) {
    if (price > 0 && !G.player.isVIP && G.player.glasses !== styleId) {
      if (G.player.money < price) return toast("Not enough cash!");
      G.player.money -= price;
    }
    G.player.glasses = styleId; W3D.updateCharacterGlasses(G.playerMesh, styleId);
    updateFPSGlassesOverlay(); syncPlayerToWorld(); updateHUD();
    const spec = DATA.GLASSES.find(g => g.id === styleId); toast(`Eyewear: ${spec ? spec.name : styleId}`);
  };
  window.cycleGlassesQuick = function() {
    const list = DATA.GLASSES.map(g => g.id); equipGlasses(list[(list.indexOf(G.player.glasses) + 1) % list.length], 0);
  };
  function updateFPSGlassesOverlay() {
    const ov = document.getElementById("glassesOverlay"); if (!ov) return; ov.className = "";
    if (G.player.camMode === 1 && G.player.helmetOn) { ov.classList.add("style-helmet"); ov.style.display = "block"; }
    else if (G.player.camMode === 1 && G.player.glasses && G.player.glasses !== "none") { ov.classList.add("style-" + G.player.glasses); ov.style.display = "block"; }
    else { ov.style.display = "none"; }
  }

  // ---------------- JOYSTICK & CAMERA ----------------
  function setupVirtualJoystick() {
    const zone = document.getElementById("joystickZone"), knob = document.getElementById("joystickKnob");
    if (!zone || !knob) return; let activeId = null; const maxR = 42;
    function moveKnob(clientX, clientY) {
      const rect = zone.getBoundingClientRect(), cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = clientX - cx, dy = clientY - cy, dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      const nx = dx / maxR, ny = dy / maxR;
      G.joy.x = Math.abs(nx) < 0.08 ? 0 : nx; G.joy.y = Math.abs(ny) < 0.08 ? 0 : ny; G.joy.active = true;
    }
    zone.addEventListener("pointerdown", e => { activeId = e.pointerId; zone.setPointerCapture(e.pointerId); moveKnob(e.clientX, e.clientY); });
    zone.addEventListener("pointermove", e => { if (e.pointerId === activeId) moveKnob(e.clientX, e.clientY); });
    const reset = e => { if (e.pointerId !== activeId) return; activeId = null; G.joy.active = false; G.joy.x = 0; G.joy.y = 0; knob.style.transform = "translate(-50%, -50%)"; };
    zone.addEventListener("pointerup", reset); zone.addEventListener("pointercancel", reset);
  }

  // ---------------- v41.0 DR. DRIVING TOUCH-ROTATABLE STEERING WHEEL (+ CENTER HORN!) ----------------
  function setupDrSteerWheel() {
    const zone = document.getElementById("drSteerWheelZone");
    const disc = document.getElementById("drSteerWheelDisc");
    if (!zone || !disc) return;
    let activeId = null, lastAng = 0, lastX = 0, startTime = 0, movedPx = 0, startDist = 999;
    const MAX_DEG = 260;

    function getPointerInfo(clientX, clientY) {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      const dx = clientX - cx, dy = clientY - cy;
      return { dx, dy, dist: Math.hypot(dx, dy), ang: Math.atan2(dy, dx) };
    }

    zone.addEventListener("pointerdown", e => {
      e.stopPropagation();
      activeId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      const info = getPointerInfo(e.clientX, e.clientY);
      lastAng = info.ang;
      lastX = e.clientX;
      startDist = info.dist;
      startTime = performance.now();
      movedPx = 0;
      G.steerWheel.active = true;
    });

    zone.addEventListener("pointermove", e => {
      if (e.pointerId !== activeId) return;
      e.stopPropagation();
      const info = getPointerInfo(e.clientX, e.clientY);
      const stepX = e.clientX - lastX;
      movedPx += Math.abs(stepX) + Math.abs(e.movementY || 0);
      lastX = e.clientX;

      let deltaDeg = 0;
      if (info.dist > 18) {
        let dAng = info.ang - lastAng;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        deltaDeg = (dAng * 180) / Math.PI * 1.25;
      } else {
        deltaDeg = stepX * 2.4;
      }
      lastAng = info.ang;
      G.steerWheel.deg = Math.max(-MAX_DEG, Math.min(MAX_DEG, G.steerWheel.deg + deltaDeg));
      // Positive deg = clockwise = turn RIGHT -> game turn is +1 LEFT, -1 RIGHT!
      G.steerWheel.turn = -G.steerWheel.deg / MAX_DEG;
      disc.style.transform = `rotate(${G.steerWheel.deg.toFixed(1)}deg)`;
    });

    const releaseWheel = e => {
      if (e.pointerId !== activeId) return;
      e.stopPropagation();
      // Authentic Dr. Driving touch: Tapping center hub of steering wheel honks the horn!
      if (startDist < 24 && movedPx < 10 && (performance.now() - startTime) < 280) {
        playSFX("horn");
        toast("HORN: BEEP BEEP!");
      }
      activeId = null;
      G.steerWheel.active = false;
    };
    zone.addEventListener("pointerup", releaseWheel);
    zone.addEventListener("pointercancel", releaseWheel);
  }

  function setupCameraDrag() {
    let dragId = null, lastX = 0, lastY = 0; const dom = G.renderer.domElement;
    dom.addEventListener("pointerdown", e => { if (!G.started || G.paused || G.flight.active) return; dragId = e.pointerId; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener("pointermove", e => {
      if (e.pointerId !== dragId) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
      const sens = G.prefs.camSens || 1.25;
      const aimScale = G.player.scopeActive ? 0.45 : 1.0;
      const isIndoorCockpit = !!(G.player.inCar && !G.inInterior && G.player.camMode === 1);
      if (isIndoorCockpit) {
        // Free 3D Cabin Inspection: Drag DOWN to watch your feet press Brake/Gas pedals, drag LEFT/RIGHT to check doors & mirrors!
        G.player.indoorLookYaw = Math.max(-1.42, Math.min(1.42, (G.player.indoorLookYaw || 0) - dx * 0.0058 * sens));
        G.player.indoorLookPitch = Math.max(-1.12, Math.min(0.42, (G.player.indoorLookPitch || -0.05) - dy * 0.0052 * sens));
        return;
      }
      if (G.player.ridingDriver) {
        G.player.ridingYawOff = (G.player.ridingYawOff || 0) - dx * 0.0068 * sens;
      } else {
        G.player.camYaw -= dx * 0.0068 * sens * aimScale;
      }
      // v41.0 Full Spherical Vertical Look-Up (-1.22 rad = +70° straight up at sky/giants!) & Look-Down (+1.10 rad)!
      const minPitch = G.player.scopeActive ? -0.55 : -1.22;
      const maxPitch = G.player.scopeActive ? 0.55 : 1.10;
      G.player.camPitch = Math.max(minPitch, Math.min(maxPitch, G.player.camPitch + dy * 0.0054 * sens * aimScale));
    });
    window.addEventListener("pointerup", e => { if (e.pointerId === dragId) dragId = null; });
    window.addEventListener("pointercancel", e => { if (e.pointerId === dragId) dragId = null; });
  }


  function isHoldingAimableGun() {
    if (!G.started || G.player.inCar || G.player.ridingDriver || G.inInterior || G.posture !== "stand" || G.player.isDead) return false;
    if (G.player.animalForm && G.player.animalForm !== "ant_man" && G.player.animalForm !== "kid") return false;
    return !!(G.player.activeBioGun || (G.player.activeWeapon && G.player.activeWeapon !== "fists"));
  }


  function updateDrDrivingDashUI() {
    const inCockpit = !!(G.started && G.player.inCar && !G.inInterior && G.player.camMode === 1 && !G.player.isDead);
    const isAir = !!(G.player.inCar && G.player.inCar.cat === "air");
    const isBike = !!(G.player.inCar && G.player.inCar.bike);
    const dash = document.getElementById("drDrivingDash");
    const mirrorEl = document.getElementById("rearMirrorFrame");
    const indoorBtn = document.getElementById("indoorRideBtn");
    const wheelZone = document.getElementById("drSteerWheelZone");
    const joyZone = document.getElementById("joystickZone");
    const steerZone = document.getElementById("steerButtonsZone");
    const useWheelControl = (inCockpit && !isAir);
    if (indoorBtn) indoorBtn.classList.toggle("active", inCockpit);
    if (dash) dash.style.display = useWheelControl ? "flex" : "none";
    if (mirrorEl) mirrorEl.style.display = (useWheelControl && G.player.rearMirrorOn) ? "block" : "none";
    if (wheelZone) wheelZone.style.display = useWheelControl ? "flex" : "none";
    if (useWheelControl) {
      if (joyZone) joyZone.style.display = "none";
      if (steerZone) steerZone.style.display = "none";
    } else if (G.started) {
      if (G.player.inCar && !isAir && G.prefs.controlMode === "steer_buttons") {
        if (joyZone) joyZone.style.display = "none";
        if (steerZone) steerZone.style.display = "flex";
      } else {
        if (joyZone) joyZone.style.display = "block";
        if (steerZone) steerZone.style.display = "none";
      }
    }

    if (!inCockpit || isAir) return;
    ["P", "R", "N", "D"].forEach(g => {
      const b = document.getElementById("gearBtn" + g);
      if (b) b.classList.toggle("active", (G.player.gear || "D") === g);
    });
    const gb = dash ? dash.querySelector(".dr-gearbox") : null;
    if (gb) gb.style.display = isBike ? "none" : "flex";
    const indL = document.getElementById("drIndLBtn");
    const indR = document.getElementById("drIndRBtn");
    const hazB = document.getElementById("drHazBtn");
    const lgtB = document.getElementById("drLightBtn");
    const radB = document.getElementById("drRadioBtn");
    const wipB = document.getElementById("drWiperBtn");
    const mirB = document.getElementById("drMirrorBtn");
    if (indL) indL.classList.toggle("blink", G.player.turnSignal === "left");
    if (indR) indR.classList.toggle("blink", G.player.turnSignal === "right");
    if (hazB) hazB.classList.toggle("blink", G.player.turnSignal === "hazard");
    if (lgtB) lgtB.classList.toggle("active", !!G.player.headlightsOn);
    if (radB) radB.classList.toggle("active", !!G.player.radioOn);
    if (wipB) { wipB.style.display = isBike ? "none" : "inline-block"; wipB.classList.toggle("active", !!G.player.wipersOn); }
    if (mirB) mirB.classList.toggle("active", !!G.player.rearMirrorOn);
    const rmLbl = document.getElementById("rmLabel");
    if (rmLbl) rmLbl.textContent = (G.player.gear === "R") ? "REVERSE CAM (R) • TAP TO HIDE" : "REAR MIRROR • TAP TO HIDE";
  }

  window.resetIndoorLook = function() {
    G.player.indoorLookYaw = 0;
    G.player.indoorLookPitch = -0.05;
    toast("Cockpit View Centered");
  };

  window.toggleIndoorRideMode = function() {
    if (!G.player.inCar || G.inInterior) return;
    if (G.player.camMode === 1) {
      G.player.camMode = 0;
      toast("Outside 3rd-Person Chase View (Auto Gear)");
    } else {
      G.player.camMode = 1;
      G.player.indoorLookYaw = 0;
      G.player.indoorLookPitch = -0.05;
      if (!G.player.gear) G.player.gear = "D";
      toast(`Dr. Driving Indoor Cockpit: ${G.player.inCar.name} — Spin Wheel & Drag Down to see Pedals!`);
    }
    playSFX("door");
    updateFPSGlassesOverlay();
    updateDrDrivingDashUI();
  };

  window.setVehicleGear = function(g) {
    if (!G.player.inCar) return;
    if (g === "P" && Math.abs(G.player.speed) > 0.35) {
      G.player.speed *= 0.3;
    }
    G.player.gear = g;
    if (g === "R") G.player.rearMirrorOn = true; // Auto-open Rear-View Mirror in Reverse!
    playSFX("door");
    updateDrDrivingDashUI();
    const names = { P: "PARK (Handbrake Locked)", R: "REVERSE (Press GAS to Reverse)", N: "NEUTRAL", D: "DRIVE (Forward)" };
    toast("Gear: " + (names[g] || g));
  };

  window.toggleTurnSignal = function(mode) {
    if (!G.player.inCar) return;
    G.player.turnSignal = (G.player.turnSignal === mode) ? "" : mode;
    playSFX("scan_ok");
    updateDrDrivingDashUI();
  };

  window.toggleWipers = function() {
    if (!G.player.inCar) return;
    G.player.wipersOn = !G.player.wipersOn;
    playSFX("door");
    updateDrDrivingDashUI();
    toast(G.player.wipersOn ? "Windshield Wipers: ON" : "Windshield Wipers: OFF");
  };

  window.toggleRearViewMirror = function() {
    if (!G.player.inCar) return;
    G.player.rearMirrorOn = !G.player.rearMirrorOn;
    playSFX("door");
    updateDrDrivingDashUI();
    toast(G.player.rearMirrorOn ? "Rear-View Mirror: ON" : "Rear-View Mirror: OFF (Tap MIRROR to re-open)");
  };


  // ---------------- v41.0 MYSTERIOUS MINIATURE WORLD: OZ VORTEX, ANT COMMANDS, BEE FLIGHT & SURVIVAL HUT ----------------

  function playMagicalChime(freq = 659.25, dur = 0.42) {
    try {
      ensureAudio();
      if (!G.audioCtx) return;
      const now = G.audioCtx.currentTime;
      const osc = G.audioCtx.createOscillator();
      const g = G.audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + dur);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14 * (G.prefs.sfxVol || 0.75), now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g); g.connect(G.audioCtx.destination);
      osc.start(now); osc.stop(now + dur + 0.03);
    } catch (e) {}
  }

  const MINI_SKY_MOODS = [
    { name: "Emerald Twilight",    a: 0x0a3830, b: 0x1b0f3b, aa: 0x10f2b8, ab: 0xd040fa, fog: 0x0c2c24, sun: 0x99f6e4 },
    { name: "Mystic Violet Aurora",a: 0x261046, b: 0x090624, aa: 0xe879f9, ab: 0x38bdf8, fog: 0x1e0e3a, sun: 0xe9d5ff },
    { name: "Golden Fairy Dawn",   a: 0x4a2511, b: 0x1e1b4b, aa: 0xfacc15, ab: 0xf472b6, fog: 0x3b1e14, sun: 0xfef08a },
    { name: "Starlight Neon Glow", a: 0x052e3a, b: 0x020617, aa: 0x22d3ee, ab: 0x4ade80, fog: 0x06202a, sun: 0x67e8f9 }
  ];
  const GUARDIAN_RIDDLES = [
    "Ancient Guardian Tree: 'Only the smallest traveler discovers the grandest wonders! Accept my $1,500 Forest Blessing!'",
    "Ancient Guardian Tree: 'Ride the Golden Bee to the Floating Sky-Islands above the Rainbow Bridge!'",
    "Ancient Guardian Tree: 'Flip the Golden Hourglass of Time to slow the giant titans to a dream!'",
    "Ancient Guardian Tree: 'Behind the waterfall in the Crystal Cave sleeps an ancient $5,000 Fairy Chest!'"
  ];

  function updateMiniWorldHudUI() {
    const hud = document.getElementById("miniWorldHud");
    if (!hud) return;
    const inMini = (G.started && G.regionId === "miniworld" && !!G.miniWorldObj && !G.player.isDead);
    hud.style.display = inMini ? "flex" : "none";
    const glEl = document.getElementById("miniDreamGlare");
    if (glEl) {
      glEl.classList.toggle("active", inMini);
      glEl.classList.toggle("ulta", !!(inMini && G.miniWorldObj && G.miniWorldObj.ultaShrine && G.miniWorldObj.ultaShrine.active));
    }
    if (!inMini) return;

    const cmd = G.miniWorldObj.antCommand || "follow";
    [["follow", "antCmdFollow"], ["guard", "antCmdGuard"], ["gather", "antCmdGather"], ["stay", "antCmdStay"]].forEach(([c, id]) => {
      const b = document.getElementById(id);
      if (b) b.classList.toggle("active", cmd === c);
    });
    const dBtn = document.getElementById("mwDoorBtn");
    if (dBtn && G.miniWorldObj.hut) {
      dBtn.textContent = G.miniWorldObj.hut.doorOpen ? "CLOSE HUT" : "OPEN HUT";
    }
    const disBtn = document.getElementById("mwDismountBtn");
    if (disBtn) disBtn.style.display = (G.miniMount || G.miniActivity) ? "inline-block" : "none";
    const tEl = document.getElementById("mwTitle");
    if (tEl) {
      if (G.miniActivity) {
        const aLbl = G.miniActivity.type === "ferris" ? "RIDING FAIRY FERRIS WHEEL • ENJOY THE VIEW!"
          : G.miniActivity.type === "swing" ? "SWINGING ON GIANT MAGIC SWING • PUSH JOYSTICK TO PUMP!"
          : G.miniActivity.type === "slide" ? "SLIDING DOWN RAINBOW CRYSTAL WATER-SLIDE!!"
          : "GLIDING ON GIANT DANDELION PARACHUTE!";
        tEl.textContent = aLbl;
      } else if (G.miniMount) {
        tEl.textContent = (G.miniMount.type === "bee" || G.miniMount.type === "carpet")
          ? `FLYING ${G.miniMount.name.toUpperCase()} • USE FLY UP / GLIDE`
          : `RIDING ${G.miniMount.name.toUpperCase()} • ANT COMMANDS`;
      } else {
        tEl.textContent = `MINIATURE WONDERLAND • ANTS: ${cmd.toUpperCase()}`;
      }
    }
  }


  window.openMiniWondersGuide = function() {
    if (G.regionId !== "miniworld" || !G.miniWorldObj) return toast("Enter the Mysterious Miniature World first!");
    const spots = [
      { name: "Enchanted Fairy Ferris Wheel (Ride)", x: -46, z: 77, desc: "24m Glowing Crystal Gondolas" },
      { name: "Giant Glowing Magic Swing (Ride)", x: 34, z: 58.2, desc: "Pump Joystick to Swing High!" },
      { name: "Rainbow Crystal Water-Slide", x: -4.2, z: -4.5, desc: "14.5m Spiral Slide into Dew Pond" },
      { name: "Enchanted Magic Flying Carpet", x: -5.5, z: -1.5, desc: "Fly 3D up to the Sky-Whale (68m!)" },
      { name: "Flower-Petal Sky Cannon", x: 52, z: -14.5, desc: "Blast Across the Wonderland!" },
      { name: "Magical Glow-Pond Fishing Pier", x: -9.4, z: -7.2, desc: "Catch Surreal Treasures (+$4,000)" },
      { name: "ULTA-PULTA Reality Shrine", x: 0, z: 40.5, desc: "Topsy-Turvy Low-G Rainbow Mode!" },
      { name: "Reverse-Gravity Upward Waterfall", x: -52, z: 23, desc: "Ride Water UP to Floating Island!" },
      { name: "Impossible Floating Sky Staircase", x: 48, z: -34.5, desc: "34 Floating Steps to Sky-Gazebo" },
      { name: "Giant Cosmic Rubik's Magic Cube", x: -46, z: -43.5, desc: "Scramble Reality (+$2,500)" },
      { name: "Giant Living Wizard's Chessboard", x: 64, z: 12, desc: "Command Wizard's Gambit (+$1,500)" },
      { name: "Secret Crystal Cave & $5,000 Chest", x: -23, z: -9, desc: "Behind Waterfall + Amethyst Cave" },
      { name: "Mysterious Center Crystal Spire", x: 0, z: -18, desc: "Unleash Aurora Crystal Symphony" },
      { name: "Colossal Giant Fruits Grove", x: -19, z: 16, desc: "Taste Strawberry/Apple/Watermelon" },
      { name: "Survival Hut & Return Portal", x: 3, z: 3, desc: "Closeable Door, Bed & Home Portal" }
    ];
    const html = `<p style="font-size:11.5px;color:#5eead4;margin-bottom:8px;">Swipe screen UP/DOWN/LEFT/RIGHT freely to admire the Sky-Whale, Upside-Down Forest &amp; Giants! Tap <b>CAM VIEW</b> anytime to switch views, or hop directly to any wonder:</p>` +
      spots.map(s => `<div class="item-card"><div><h4 style="color:#fef08a;">${s.name}</h4><p>${s.desc}</p></div><button class="btn-secondary" style="border-color:#2dd4bf;color:#5eead4;" onclick="warpMiniWonder(${s.x}, ${s.z}, '${s.name.replace(/'/g, "")}')">GO</button></div>`).join("");
    openModal("MYSTERIOUS WORLD • RIDES & WONDERS", html);
  };

  window.warpMiniWonder = function(wx, wz, label) {
    closeModal();
    if (G.regionId !== "miniworld") return;
    if (G.miniActivity) dismountMiniCreature(true);
    if (G.miniMount) dismountMiniCreature(true);
    G.player.x = wx; G.player.z = wz; G.player.y = getExteriorGroundY(wx, wz) + 0.1; G.player.vy = 0;
    G.player.camPitch = -0.15;
    playSFX("vortex");
    toast(`Warped to ${label}!`);
  };

  window.setMiniAntCommand = function(cmd) {
    if (G.regionId !== "miniworld" || !G.miniWorldObj) return;
    G.miniWorldObj.antCommand = cmd || "follow";
    playSFX("scan_ok");
    updateMiniWorldHudUI();
    const msgs = {
      follow: "Ant Army Command: FOLLOW ME! All ants are marching behind you!",
      guard:  "Ant Army Command: GUARD HUT! Ants are patrolling around your Survival Hut!",
      gather: "Ant Army Command: GATHER! Ants are scavenging glowing Nectar Crystals (+$250)!",
      stay:   "Ant Army Command: STAY! Ants holding position!"
    };
    toast(msgs[cmd] || "Ants commanded!");
  };

  window.toggleMiniHutDoor = function() {
    if (G.regionId !== "miniworld" || !G.miniWorldObj || !G.miniWorldObj.hut) return;
    const h = G.miniWorldObj.hut;
    h.doorOpen = !h.doorOpen;
    // Dynamically seal or unseal doorway collider so you are safe inside when closed!
    G.staticAABBs = G.miniWorldObj.colliders.slice();
    if (!h.doorOpen) G.staticAABBs.push(h.doorCollider);
    playSFX("door");
    updateMiniWorldHudUI();
    toast(h.doorOpen ? "Survival Hut Door: OPEN" : "Survival Hut Door: CLOSED & LOCKED!");
  };

  function sleepInMiniHut() {
    if (G.regionId !== "miniworld" || !G.miniWorldObj) return;
    if (G.miniMount) dismountMiniCreature(true);
    const fade = document.getElementById("sleepFade");
    if (fade) {
      fade.innerHTML = `<div style="color:#5eead4;">RESTING IN MINIATURE SURVIVAL HUT...</div><div style="font-size:12px;color:#fef08a;margin-top:6px;">Fireflies glowing outside... Restoring 100% Life &amp; Energy!</div>`;
      fade.style.opacity = "1";
    }
    playSFX("scan_ok");
    setTimeout(() => {
      G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
      if (fade) fade.style.opacity = "0";
      updateHUD();
      toast("Woke up refreshed inside your Miniature Survival Hut (100% HP & Energy)!");
    }, 1500);
  }

  function mountMiniCreature(cr) {
    if (!cr || G.regionId !== "miniworld") return;
    if (G.miniMount) dismountMiniCreature(true);
    G.miniMount = cr;
    G.player.x = cr.x; G.player.z = cr.z; G.player.y = cr.y || 0; G.player.rotY = cr.rotY || 0;
    G.player.vy = 0;
    if (G.playerMesh && G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = false;
    playSFX("jump");
    refreshControlCluster();
    updateMiniWorldHudUI();
    if (cr.type === "carpet") toast(`Hopped on the ${cr.name}! Hold FLY UP / SPACE to soar like Aladdin across the Wonderland!`);
    else if (cr.type === "bee") toast(`Mounted ${cr.name}! Hold FLY UP / SPACE to soar across the Miniature Jungle!`);
    else if (cr.type === "ant") toast(`Mounted ${cr.name}! Ride fast & command the rest of your Ant Army!`);
    else toast(`Mounted ${cr.name}! Gallop through the Mysterious Miniature Jungle!`);
  }

  window.dismountMiniCreature = function(silent = false) {
    if (G.miniActivity) {
      const act = G.miniActivity;
      G.miniActivity = null;
      if (act.type === "ferris" && G.miniWorldObj && G.miniWorldObj.ferrisWheel) {
        G.player.x = G.miniWorldObj.ferrisWheel.boardX;
        G.player.z = G.miniWorldObj.ferrisWheel.boardZ;
        G.player.y = getExteriorGroundY(G.player.x, G.player.z);
      } else if (act.type === "swing" && G.miniWorldObj && G.miniWorldObj.magicSwing) {
        G.player.vy = 0.28; // Fun little hop off the swing!
      }
      if (act.chuteMesh) G.exteriorGroup.remove(act.chuteMesh);
      if (G.playerMesh) {
        G.playerMesh.rotation.order = "XYZ"; G.playerMesh.rotation.set(0, G.player.rotY, 0);
        const dp = G.playerMesh.userData && G.playerMesh.userData.parts;
        if (dp) {
          if (dp.leftLeg) dp.leftLeg.rotation.set(0, 0, 0);
          if (dp.rightLeg) dp.rightLeg.rotation.set(0, 0, 0);
          if (dp.leftArm) dp.leftArm.rotation.set(0, 0, 0);
          if (dp.rightArm) dp.rightArm.rotation.set(0, 0, 0);
          if (dp.upperBody) dp.upperBody.rotation.set(0, 0, 0);
        }
        if (G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = true;
      }
      refreshControlCluster(); updateMiniWorldHudUI();
      if (!silent) toast("Hopped off ride!");
      return;
    }
    if (!G.miniMount) return;
    const old = G.miniMount;
    G.miniMount = null;
    G.player.x = old.x + Math.cos(old.rotY || 0) * 0.85;
    G.player.z = old.z - Math.sin(old.rotY || 0) * 0.85;
    G.player.y = getExteriorGroundY(G.player.x, G.player.z);
    G.player.vy = 0;
    if (old.type === "bee") { old.y = Math.max(0.85, Math.min(1.6, old.y)); }
    if (G.playerMesh) {
      G.playerMesh.rotation.order = "XYZ";
      G.playerMesh.rotation.set(0, G.player.rotY, 0);
      const dp = G.playerMesh.userData && G.playerMesh.userData.parts;
      if (dp) {
        if (dp.leftLeg) { dp.leftLeg.rotation.set(0, 0, 0); }
        if (dp.rightLeg) { dp.rightLeg.rotation.set(0, 0, 0); }
        if (dp.leftArm) { dp.leftArm.rotation.set(0, 0, 0); }
        if (dp.rightArm) { dp.rightArm.rotation.set(0, 0, 0); }
        if (dp.upperBody) { dp.upperBody.rotation.set(0, 0, 0); }
      }
      if (G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = true;
    }
    refreshControlCluster();
    updateMiniWorldHudUI();
    if (!silent) toast(`Dismounted ${old.name}`);
  };


  function startInnerTreeDoorSequence(treeObj) {
    if (!treeObj || G.animSeq) return;
    if (!isPlayerAntSized()) {
      playSFX("scan_fail");
      return toast("You are TOO BIG to walk inside the Mysterious Tree! Drink ANT-SIZE Chemical at HQ LABS first!");
    }
    if (G.player.inCar) toggleVehicle();
    if (G.player.scopeActive) toggleWeaponScope(true);
    document.getElementById("interactPrompt").style.display = "none";
    playSFX("door");
    setCinematicCaption("OPENING THE SECRET INNER TREE DOOR...");
    G.animSeq = {
      type: "mini_inner_door",
      t: 0,
      duration: 62,
      treeObj,
      startX: G.player.x,
      startZ: G.player.z,
      portalX: treeObj.x,
      portalZ: treeObj.z - 0.72
    };
  }

  function startMiniWorldVortexTravel(entering, treeObj = null) {
    if (G.animSeq || !MINI) return;
    if (entering && !isPlayerAntSized()) {
      playSFX("scan_fail");
      return toast("You are TOO BIG to fit in the tiny tree door! Visit HQ LABS & drink the ANT-SIZE Chemical first!");
    }
    if (G.player.inCar) toggleVehicle();
    if (G.miniMount) dismountMiniCreature(true);
    if (G.player.scopeActive) toggleWeaponScope(true);

    if (entering && treeObj) {
      G.miniReturnHome = {
        region: G.regionId === "hyper" ? "hyper" : "xyrox",
        x: treeObj.exitOutsidePos ? treeObj.exitOutsidePos.x : (treeObj.x),
        z: treeObj.exitOutsidePos ? treeObj.exitOutsidePos.z : (treeObj.z + 3.6)
      };
      if (treeObj.innerDoorPivot) treeObj.innerDoorPivot.rotation.y = 0;
    }

    const vObj = MINI.createVortexTravelTunnel3D();
    vObj.uniforms.uDir.value = entering ? 1.0 : -1.0;
    G.scene.add(vObj.group);
    G.exteriorGroup.visible = false;
    if (G.playerMesh) G.playerMesh.visible = false;
    if (G.fpsModel) G.fpsModel.visible = false;
    document.getElementById("interactPrompt").style.display = "none";

    playSFX("vortex");
    setCinematicCaption(entering
      ? "ENTERING THE MYSTERIOUS MINIATURE WORLD..."
      : "RETURNING THROUGH THE TREE VORTEX TO XYROX CITY...");

    G.animSeq = {
      type: "mini_vortex",
      t: 0,
      duration: 132,
      entering: !!entering,
      vortex: vObj
    };
  }

  function updateScopeUI() {
    const canScope = isHoldingAimableGun();
    if (!canScope && G.player.scopeActive) G.player.scopeActive = false;
    const btn = document.getElementById("scopeBtn");
    if (btn) {
      btn.style.display = canScope ? "flex" : "none";
      btn.classList.toggle("active", !!G.player.scopeActive);
    }
    const ov = document.getElementById("scopeOverlay");
    if (ov) ov.classList.toggle("open", !!G.player.scopeActive);
    const tag = document.getElementById("scopeHudTag");
    if (tag && G.player.scopeActive) {
      if (G.player.activeBioGun) {
        const nm = G.player.activeBioGun === "antidote" ? "CURE DART OPTIC" : (G.player.activeBioGun.replace("_", " ").toUpperCase() + " BIO-SCOPE");
        tag.textContent = `${nm} • 1.8X`;
      } else if (G.player.activeWeapon === "ak47") {
        tag.textContent = "AK-47 TACTICAL SCOPE • 2.4X";
      } else if (G.player.activeWeapon === "rpg") {
        tag.textContent = "RPG-7 LAUNCHER OPTIC • 2.0X";
      } else {
        tag.textContent = "PISTOL RED-DOT SCOPE • 1.6X";
      }
    }
  }

  window.toggleWeaponScope = function(forceOff = false) {
    if (forceOff || !isHoldingAimableGun()) {
      G.player.scopeActive = false;
      updateScopeUI();
      return;
    }
    G.player.scopeActive = !G.player.scopeActive;
    if (G.player.scopeActive) {
      G.player.camYaw = G.player.rotY + Math.PI;
      G.player.camPitch = Math.max(-0.32, Math.min(0.32, G.player.camPitch * 0.4));
      playSFX("door");
    }
    updateScopeUI();
  };

  function refreshControlCluster() {
    const footPad = document.getElementById("footControlPad"), carPad = document.getElementById("carControlPad"), heliPad = document.getElementById("heliControlPad");
    const gauge = document.getElementById("vehicleGauge"), wBar = document.getElementById("weaponBar");
    const joyZone = document.getElementById("joystickZone"), steerZone = document.getElementById("steerButtonsZone");
    const exitRoomBtn = document.getElementById("exitRoomHudBtn");
    const helmetBadge = document.getElementById("helmetBadge");
    const inCar = G.player.inCar, isAir = inCar && inCar.cat === "air";
    const isPass = !!G.player.ridingDriver;

    footPad.style.display = (!inCar && !isPass) ? "flex" : "none";
    carPad.style.display = (inCar && !isAir) ? "flex" : "none";
    heliPad.style.display = (isAir) ? "flex" : "none";
    gauge.style.display = inCar ? "flex" : "none";
    wBar.style.display = (!inCar && !isPass && !G.inInterior) ? "flex" : "none";
    updatePassengerRideHud();
    if (exitRoomBtn) exitRoomBtn.style.display = G.inInterior ? "inline-flex" : "none";
    if (helmetBadge) helmetBadge.style.display = G.player.helmetOn ? "inline-flex" : "none";
    const eaglePad = document.getElementById("eagleFlyPad");
    const ridingMiniBee = !!(G.miniMount && (G.miniMount.type === "bee" || G.miniMount.type === "carpet"));
    if (eaglePad) eaglePad.style.display = (ridingMiniBee || (!inCar && !G.inInterior && G.player.animalForm === "eagle") || (G.space.active && G.space.phase === "orbit" && G.space.viewMode === "eva")) ? "flex" : "none";

    if (inCar && !isAir && G.prefs.controlMode === "steer_buttons") { joyZone.style.display = "none"; steerZone.style.display = "flex"; }
    else { joyZone.style.display = "block"; steerZone.style.display = "none"; }
    refreshWeaponBar();
    updateScopeUI();
    updateDrDrivingDashUI();
  }
  function refreshDrinkPouchBtn() {
    const btn = document.getElementById("drinkPouchBtn");
    if (!btn) return;
    const total = Object.values(G.player.drinkVials || {}).reduce((a, b) => a + (Number(b) || 0), 0);
    btn.style.display = total > 0 ? "inline-flex" : "none";
    if (total > 0) btn.innerHTML = `<span class="svg-ico">${ICO.flask}</span>DRINK (${total})`;
  }

  function refreshWeaponBar() {
    refreshDrinkPouchBtn();
    const bar = document.getElementById("weaponBar"); if (!bar) return;
    const weapHtml = DATA.WEAPONS.filter(w => G.player.weapons.includes(w.id)).map(w =>
      `<div class="weap-slot ${!G.player.activeBioGun && G.player.activeWeapon === w.id ? 'active' : ''}" onclick="selectWeapon('${w.id}')">${w.name}</div>`
    ).join("");
    const ammoEntries = Object.entries(G.player.chemAmmo || {}).filter(([k, cnt]) => cnt > 0);
    const gunHtml = ammoEntries.map(([cid, cnt]) => {
      const lbl = cid === "antidote" ? "CURE GUN" : (cid.toUpperCase() + " GUN");
      const isAct = G.player.activeBioGun === cid;
      return `<div class="weap-slot chem-slot ${isAct ? 'active' : ''}" onclick="selectBioGun('${cid}')">${lbl} (${cnt})</div>`;
    }).join("");
    bar.innerHTML = weapHtml + gunHtml;
  }

  window.selectWeapon = function(id) {
    G.player.activeBioGun = "";
    G.player.activeWeapon = id;
    if (!G.player.animalForm || G.player.animalForm === "ant_man" || G.player.animalForm === "kid") {
      W3D.setCharacterWeapon(G.playerMesh, id);
      W3D.updateFPSWeapon(G.fpsModel, id);
    }
    if (id === "fists") G.player.scopeActive = false;
    refreshWeaponBar(); updateScopeUI(); toast("Equipped: " + id.toUpperCase());
  };

  window.selectBioGun = function(cid) {
    const cnt = (G.player.chemAmmo && G.player.chemAmmo[cid]) || 0;
    if (cnt <= 0) {
      G.player.activeBioGun = "";
      refreshWeaponBar();
      return toast("Out of Bio-Gun ammo! Visit HQ LABS to buy 5 more shots!");
    }
    G.player.activeBioGun = cid;
    if (!G.player.animalForm || G.player.animalForm === "ant_man" || G.player.animalForm === "kid") {
      W3D.setCharacterWeapon(G.playerMesh, "chem_" + cid);
      W3D.updateFPSWeapon(G.fpsModel, "chem_" + cid);
    }
    refreshWeaponBar(); updateScopeUI();
    const nm = cid === "antidote" ? "HUMAN CURE GUN" : (cid.toUpperCase() + " BIO-DART GUN");
    toast(`Equipped ${nm} (${cnt} shots left) — Aim & press FIRE to shoot anyone!`);
  };

  // ---------------- START GAME ----------------
  window.startXyroxGame = function(playerName, isVIP) {
    ensureAudio(); window.enterLandscapeFullscreen(false);
    G.player.name = playerName; G.player.isVIP = isVIP;

    const st = window.XyroxSync.getState();
    const p = isVIP ? st.players["Anwar Sath"] : st.players[playerName];
    if (!p) return alert("Account error! Create an account first.");

    G.player.money = p.money;
    G.player.cars = p.cars || [];
    G.player.houses = p.houses || [];
    G.player.businesses = p.businesses || [];
    G.player.homeCustom = Object.assign({ wallTexture: isVIP ? "stark_glass" : "italian_marble", wallColor: "#f8fafc", roofColor: isVIP ? "#0f172a" : "#0ea5e9", glassColor: "#38bdf8", neonColor: "#38bdf8", interiorMood: isVIP ? "cyber_blue" : "daylight", floors: isVIP ? 3 : 2, hasPool: isVIP, hasGarage: true, hasHelipad: isVIP, hasGarden: true, hasNeon: true }, p.homeCustom || {});
    G.player.parkedVehicles = p.parkedVehicles || [];
    G.player.unlockedZones = isVIP ? DATA.REGIONS.xyrox.zones.map(z => z.name) : (p.unlockedZones || ["Xyrox City Downtown", "Emerald Forest & Village"]);
    G.player.plate = p.plate || (isVIP ? "ANWAR 01" : "XYR 101");
    G.player.gender = p.gender || "male";
    G.player.outfitColor = p.outfitColor || (isVIP ? "#facc15" : G.player.gender === "female" ? "#ec4899" : "#38bdf8");
    G.player.custom = WR ? WR.normalizeCustomization(p.custom, G.player.gender, G.player.outfitColor, isVIP) : null;
    if (G.player.custom) G.player.outfitColor = G.player.custom.outfitColor;
    G.player.glasses = p.glasses || (isVIP ? "aviator" : "none");
    G.player.licenses = { driving: isVIP, flying: isVIP };
    G.player.weapons = isVIP ? ["fists", "pistol", "ak47", "rpg"] : ["fists"];
    G.player.activeWeapon = isVIP ? "pistol" : "fists";
    G.player.goldPhone = isVIP;
    G.player.x = p.x || (isVIP ? 262 : -175);
    G.player.z = p.z || (isVIP ? -42 : 185);
    G.player.inCar = null;

    if (p.region && p.region !== G.regionId) buildRegionWorld(p.region);
    else { rebuildPersonalHome3D(); rebuildParkedVehicles3D(); if (G.chunkMgr) { G.chunkMgr.warmSpawnChunks(G.player.x, G.player.z); G.streamStats = G.chunkMgr.tick(G.player.x, G.player.z, 0, -1, G.prefs, G.worldState.settings.anwarTowerUnlocked, 0); } }

    G.player.animalForm = p.animalForm || "";
    rebuildPlayerCharacterMesh();

    G.started = true; G.paused = false;
    document.getElementById("introOverlay").style.display = "none";
    document.getElementById("hud").style.display = "block";
    const pm = document.getElementById("phoneModal");
    if (isVIP) { pm.classList.add("gold-theme"); pm.classList.remove("basic-phone"); }
    else { pm.classList.remove("gold-theme"); pm.classList.add("basic-phone"); }

    window.XyroxSync.setLocalPlayerName(G.player.name);
    if (MP && MP.init) {
      MP.init({
        G, DATA, W3D, BIO, SPACE, getRegion, toast, playSFX, openModal, closeModal, updateHUD, triggerDance,
        startFlightCutscene, startSpaceLaunchSequence, triggerSpaceStageSplit, triggerFlyToMoon, launchReturnToEarth,
        rideElevatorToFloor, takeBusToStop,
        showLocalChatBubble: (txt) => attachChatBubbleToMesh(G.playerMesh, G.player.name, txt),
        showRemoteChatBubble: (sender, txt) => {
          const rp = G.remotePlayers[sender];
          if (rp && rp.group) attachChatBubbleToMesh(rp.group, sender, txt);
        },
        removeRemotePlayer: (name) => {
          const rp = G.remotePlayers[name];
          if (!rp) return;
          if (rp.group) G.remoteGroup.remove(rp.group);
          if (rp.evaTether) G.remoteGroup.remove(rp.evaTether);
          delete G.remotePlayers[name];
        },
        applyIncomingMorphHit: (form, byName) => {
          if (G.animSeq && G.animSeq.type === "biomorph_faint") return;
          if (G.player.ridingDriver) exitPassengerRide(true);
          startBioMorphFaintAnim(form || "", form ? `${byName} HIT YOU WITH ${form.toUpperCase()} CHEMICAL!` : `${byName} CURED YOU WITH HUMAN ANTIDOTE!`);
        },
        spawnRemoteBioSplash: (x, y, z, col) => {
          spawnBioMistBurst(x, y, z, col || 0x4ade80, 16, false);
        },
        handleRemoteCoSleepMood: (info) => {
          if (G.posture !== "lie") return;
          if (info.sleepNow) {
            sleepTillMorning(true);
          } else {
            toggleRomanticBedMood(!!info.active, true);
          }
        },
        applyIncomingBabyCarry: (carrierName) => {
          if (G.player.animalForm !== "baby_form" && carrierName) return;
          G.player.carriedBy = carrierName || "";
          updateFrozenAndCarryHud();
          toast(carrierName ? `${carrierName} picked you up in their arms! Tap JUMP to wiggle free.` : "You were put down gently!");
        },
        applyRemoteVehicleShrink: (info) => {
          if (!info || info.region !== G.regionId) return;
          const newSc = (info.scale < 0.5) ? 0.16 : 1.0;
          if (info.kind === "street") {
            const sc = (G.streetCars || []).find(s => s.id === info.id);
            if (sc && sc.mesh) { sc.tinyScale = newSc; sc.mesh.scale.setScalar(newSc); }
          } else if (info.kind === "bus") {
            const cb = (G.cityBuses || []).find(b => b.id === info.id);
            if (cb && cb.mesh) { cb.tinyScale = newSc; cb.mesh.scale.setScalar(newSc); }
          }
        },
        applyAdminCommand: (cmd) => handleAdminLiveCommand(cmd),
        refreshMPModalIfOpen: () => {
          const gm = document.getElementById("genericModal");
          const mt = document.getElementById("modalTitle");
          if (gm && gm.style.display === "flex" && mt && mt.textContent.includes("MULTIPLAYER")) {
            openMultiplayerModal();
          }
        },
        warpToSummonTarget: (t) => {
          if (!t) return;
          if (G.player.inCar) toggleVehicle();
          if (G.player.ridingDriver) exitPassengerRide(true);
          if (G.posture !== "stand") standUpPosture(true);
          if (t.inInteriorId === "__SPACE_CABIN__" || t.inInteriorId === "__SPACE_EVA__") {
            if (!G.space.active) {
              if (!G.player.spaceSuit) toggleAstronautSpaceSuit(true);
              setupOrbitPlayableStage();
            }
            if (t.inInteriorId === "__SPACE_EVA__" && G.space.viewMode !== "eva") toggleSpaceEVA();
            else if (t.inInteriorId === "__SPACE_CABIN__" && G.space.viewMode !== "cabin") toggleSpaceViewMode();
            return;
          }
          if (G.space.active) { cleanupSpaceSceneObjects(); G.space.active = false; G.space.phase = "idle"; updateSpaceHudButtons(); }
          if (t.region && t.region !== G.regionId) {
            if (G.inInterior) exitBuilding3D();
            buildRegionWorld(t.region);
          }
          if (t.inInteriorId) {
            const b = getRegion().buildings.find(x => x.id === t.inInteriorId);
            if (b) {
              if (G.inInterior && (!G.currentBuilding || G.currentBuilding.id !== b.id)) exitBuilding3D();
              if (!G.inInterior) enterBuilding3D(b);
              G.player.x = (t.x || 0) + (Math.random() - 0.5) * 3.0;
              G.player.y = t.y || 0;
              G.player.z = (t.z || 0) + 2.2;
            }
          } else {
            if (G.inInterior) exitBuilding3D();
            G.player.x = (t.x || 0) + (Math.random() - 0.5) * 4.5;
            G.player.y = t.y || 0;
            G.player.z = (t.z || 0) + 3.2;
          }
          sendFastPlayerDelta(); updateHUD();
        }
      });
    }
    sendFastPlayerDelta();
    updateFPSGlassesOverlay(); refreshControlCluster(); updateHUD();
    if (MP) { MP.updateSquadHud(); MP.updateLobbyBanner(); }
    applyNavStyleVisuals();
    const invRoom = window.XyroxSync.getPendingInviteRoom ? window.XyroxSync.getPendingInviteRoom() : "";
    if (invRoom) {
      toast(`Auto-joining Invite Room ${invRoom}...`);
      setTimeout(() => {
        window.XyroxSync.joinRoom(invRoom, r => {
          toast(r.msg);
          if (r.ok && MP) MP.updateSquadHud();
        });
      }, 900);
    } else {
      toast(`Welcome to Anwar's Xyrox City v41.0 — Zero-Lag Pro Multiplayer Edition, ${G.player.name}!`);
    }
  };

  function attachChatBubbleToMesh(targetGroup, senderName, text) {
    if (!targetGroup || !W3D.makeSpeechBubbleSprite) return;
    if (targetGroup.userData._chatBubble) {
      targetGroup.remove(targetGroup.userData._chatBubble);
      targetGroup.userData._chatBubble = null;
    }
    const sp = W3D.makeSpeechBubbleSprite(senderName, text);
    sp.position.y = 5.95;
    targetGroup.add(sp);
    targetGroup.userData._chatBubble = sp;
    setTimeout(() => {
      if (targetGroup.userData._chatBubble === sp) {
        targetGroup.remove(sp);
        targetGroup.userData._chatBubble = null;
      }
    }, 4500);
  }



  // ---------------- v41.0 PER-VEHICLE CUSTOM COCKPIT BUILDER ----------------
  function rebuildActiveVehicleCockpit(spec) {
    if (G.cockpitMesh && G.exteriorGroup) {
      G.exteriorGroup.remove(G.cockpitMesh);
      G.cockpitMesh = null;
    }
    if (!spec || !G.exteriorGroup) return;
    const skin = (G.player.custom && G.player.custom.skinTone) || "#f5c6a5";
    const sleeve = (G.player.custom && G.player.custom.outfitColor) || G.player.outfitColor || "#38bdf8";
    const pant = (G.player.custom && G.player.custom.pantsColor) || (G.player.isVIP ? "#0f172a" : "#1e3a8a");
    const shoe = (G.player.custom && G.player.custom.shoeColor) || "#09090b";
    G.cockpitMesh = W3D.createVehicleCockpitViewModel(spec, skin, sleeve, pant, shoe);
    G.exteriorGroup.add(G.cockpitMesh);
  }

  function syncCockpitColors() {
    if (!G.cockpitMesh || !G.cockpitMesh.userData) return;
    const skin = (G.player.custom && G.player.custom.skinTone) || "#f5c6a5";
    const sleeve = (G.player.custom && G.player.custom.outfitColor) || G.player.outfitColor || "#38bdf8";
    const pant = (G.player.custom && G.player.custom.pantsColor) || (G.player.isVIP ? "#0f172a" : "#1e3a8a");
    const shoe = (G.player.custom && G.player.custom.shoeColor) || "#09090b";
    if (G.cockpitMesh.userData.skinMat) G.cockpitMesh.userData.skinMat.color.set(skin);
    if (G.cockpitMesh.userData.sleeveMat) G.cockpitMesh.userData.sleeveMat.color.set(sleeve);
    if (G.cockpitMesh.userData.pantMat) G.cockpitMesh.userData.pantMat.color.set(pant);
    if (G.cockpitMesh.userData.shoeMat) G.cockpitMesh.userData.shoeMat.color.set(shoe);
  }

  // ---------------- v41.0 PLAYER LIFE BAR DAMAGE, WASTED DEATH & $100 HOSPITAL RESPAWN ----------------
  function damagePlayer(amount, reason = "Injury") {
    if (!G.started || G.player.isDead || G.flight.active || G.space.active || G.animSeq) return;
    if (G.damageCooldown > 0 && amount < 40) return;
    const dmg = Math.max(1, Math.round(amount));
    G.player.hp = Math.max(0, Math.round((G.player.hp || 100) - dmg));
    G.damageCooldown = 26;
    G.camShake = Math.max(G.camShake, Math.min(0.65, 0.14 + dmg * 0.012));

    const df = document.getElementById("damageFlash");
    if (df) {
      df.style.opacity = "1";
      clearTimeout(G._dmgFlashT);
      G._dmgFlashT = setTimeout(() => { df.style.opacity = "0"; }, 260);
    }
    updateHUD();
    if (G.player.hp <= 0) {
      triggerPlayerDeath(reason);
    } else if (G.player.hp <= 25) {
      toast(`LOW LIFE (${G.player.hp} HP)! Visit City Hospital or eat food before you die!`);
    }
  }

  function triggerPlayerDeath(reason = "Wasted") {
    if (G.player.isDead) return;
    G.player.isDead = true;
    G.player.hp = 0;
    if (G.carriedBaby) dropCarriedBaby();
    if (G.player.ridingDriver) exitPassengerRide(true);
    if (G.player.inCar) {
      G.player.inCar = null; G.player.stolenCar = false; G.player.speed = 0;
      if (G.vehicleMesh) { G.exteriorGroup.remove(G.vehicleMesh); G.vehicleMesh = null; }
      rebuildActiveVehicleCockpit(null);
    }
    if (G.inInterior) exitBuilding3D();
    G.player.wanted = 0; deactivatePolice();
    if (G.playerMesh) {
      G.playerMesh.visible = true;
      G.playerMesh.rotation.order = "YXZ";
      G.playerMesh.rotation.set(Math.PI / 2, G.player.rotY, 0);
      G.playerMesh.position.y = getExteriorGroundY(G.player.x, G.player.z) + 0.28;
    }
    G.player.scopeActive = false;
    updateScopeUI();
    playSFX("boom");
    speakVoiceLine("Busted!", 0.85, 0.88, 0.9);
    updateHUD(); refreshControlCluster();

    const wEl = document.getElementById("wastedOverlay");
    const rEl = document.getElementById("wastedReason");
    if (rEl) rEl.textContent = `BUSTED (${String(reason).toUpperCase()}) — RUSHING TO CITY HOSPITAL...`;
    if (wEl) wEl.classList.add("show");

    setTimeout(() => {
      const fee = Math.min(G.player.money || 0, 100);
      G.player.money = Math.max(0, (G.player.money || 0) - fee);
      G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
      G.player.jailed = false; G.player.wanted = 0;
      G.player.vy = 0; G.player.speed = 0;
      if (G.regionId === "moon") buildRegionWorld("xyrox");
      const hospPos = (G.regionId === "hyper") ? { x: 45, z: 154, name: "Hyper Cyber Medical Center" } : { x: 84, z: 185, name: "Xyrox City Medical Center" };
      G.player.x = hospPos.x;
      G.player.z = hospPos.z;
      G.player.y = getExteriorGroundY(hospPos.x, hospPos.z);
      G.player.rotY = 0;
      if (G.playerMesh) {
        G.playerMesh.rotation.order = "XYZ";
        G.playerMesh.rotation.set(0, 0, 0);
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
      }
      if (G.chunkMgr) G.chunkMgr.warmSpawnChunks(G.player.x, G.player.z);
      G.player.isDead = false;
      if (wEl) wEl.classList.remove("show");
      playSFX("scan_ok");
      syncPlayerToWorld(); updateHUD(); refreshControlCluster();
      toast(`Revived outside ${hospPos.name}! (-$${fee} Hospital Fee)`);
    }, 2800);
  }

  function rebuildPlayerCharacterMesh() {
    if (G.playerMesh) G.scene.remove(G.playerMesh);
    if (G.player.animalForm) {
      G.playerMesh = BIO.createDetailedAnimalMesh(G.player.animalForm, G.player.name, G.player.isVIP, {
        outfitColor: G.player.outfitColor, gender: G.player.gender, glasses: G.player.glasses, custom: G.player.custom
      });
      if (G.player.animalForm === "ant_man" || G.player.animalForm === "kid") {
        W3D.setCharacterWeapon(G.playerMesh, G.player.activeBioGun ? ("chem_" + G.player.activeBioGun) : G.player.activeWeapon);
      }
    } else if (G.player.spaceSuit && SPACE && SPACE.createAstronautMesh) {
      G.playerMesh = SPACE.createAstronautMesh(G.player.name, G.player.isVIP);
      W3D.setCharacterWeapon(G.playerMesh, G.player.activeWeapon);
    } else {
      G.playerMesh = W3D.createDudeCharacter(G.player.outfitColor, G.player.name, G.player.isVIP, G.player.glasses, G.player.gender, G.player.custom);
      W3D.setCharacterWeapon(G.playerMesh, G.player.activeWeapon);
      W3D.setCharacterHelmet(G.playerMesh, G.player.helmetOn);
      if (G.taxiJob && G.taxiJob.uniformOn) W3D.setCharacterTaxiUniform(G.playerMesh, true, G.player.outfitColor);
    }
    G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
    G.playerMesh.rotation.set(0, G.player.rotY, 0);
    G.scene.add(G.playerMesh);
    W3D.updateFPSWeapon(G.fpsModel, G.player.activeWeapon);
    syncCockpitColors();
    refreshControlCluster();
  }

  window.setPlayerGender = function(newGender) {
    G.player.gender = (newGender === "female") ? "female" : "male";
    if (WR) {
      G.player.custom = WR.normalizeCustomization(G.player.custom, G.player.gender, G.player.outfitColor, G.player.isVIP);
      G.player.outfitColor = G.player.custom.outfitColor;
    }
    rebuildPlayerCharacterMesh();
    syncPlayerToWorld();
    if (G.player.animalForm) toast(`Human style saved (${G.player.gender.toUpperCase()}) — Drink Human Antidote at HQ LABS to return to human!`);
    else toast(`Character Style: ${G.player.gender.toUpperCase()}`);
  };

  // ============================================================
  // v15.0 HQ LABS & BIO-MORPH CHEMICAL SYSTEM (DRINK, THROW, FAINT, CURE!)
  // ============================================================
  window.gpsToHQLabs = function() {
    const lab = getRegion().buildings.find(b => b.type === "hq_labs");
    if (!lab) return toast("HQ Labs is right in the city!");
    if (G.inInterior) exitBuilding3D();
    setGPSWaypoint(lab.x, lab.z, "HQ Labs");
    toast(`3D GPS Sky Beam set to ${lab.name}!`);
  };

  function spawnBioMistBurst(x, y, z, colorHex, count = 16, inInterior = false) {
    const parent = inInterior && G.interiorObj ? G.interiorObj.group : G.exteriorGroup;
    const geo = new THREE.SphereGeometry(0.42, 6, 6);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 }));
      m.position.set(x + (Math.random() - 0.5) * 1.4, y + 0.9 + Math.random() * 1.2, z + (Math.random() - 0.5) * 1.4);
      parent.add(m);
      G.particles.push({
        mesh: m, parent,
        vx: (Math.random() - 0.5) * 0.24,
        vy: 0.05 + Math.random() * 0.14,
        vz: (Math.random() - 0.5) * 0.24,
        life: 38, shrink: true
      });
    }
  }

  // Dramatic Fainting -> Blackout -> DNA Mutation Swap -> Waking Up Transformed Animation!
  function startBioMorphFaintAnim(targetForm, reasonTitle = "CHEMICAL EFFECT!") {
    if (G.flight.active) return;
    if (G.player.ridingDriver) exitPassengerRide(true);
    if (G.player.inCar) toggleVehicle();
    if (G.posture !== "stand") standUpPosture(true);
    closeModal();
    const sInfo = targetForm ? BIO.getSerum(targetForm) : null;
    const mistCol = sInfo ? sInfo.liquidHex : 0xfacc15;
    spawnBioMistBurst(G.player.x, G.player.y, G.player.z, mistCol, 18, G.inInterior);
    playSFX("morph");

    const titleEl = document.getElementById("biomorphFadeTitle");
    const subEl = document.getElementById("biomorphFadeSub");
    if (titleEl) {
      titleEl.textContent = targetForm ? "FEELING DIZZY... BLACKING OUT!" : "DRINKING HUMAN ANTIDOTE...";
      titleEl.style.color = targetForm ? "#4ade80" : "#facc15";
    }
    if (subEl) {
      subEl.textContent = targetForm ? `BIO-DNA MUTATING INTO ${sInfo ? sInfo.animalName : targetForm.toUpperCase()}...` : "RESTORING ORIGINAL HUMAN FORM...";
    }
    setCinematicCaption(reasonTitle);

    G.animSeq = {
      type: "biomorph_faint",
      t: 0,
      duration: 165,
      targetForm: targetForm || "",
      swapped: false,
      mistCol,
      startRotY: G.player.rotY
    };
  }


  function getPlayerMorphSpec() {
    return G.player.animalForm ? BIO.getSerum(G.player.animalForm) : null;
  }
  function isPlayerImmobile() {
    const s = getPlayerMorphSpec();
    return !!(s && s.immobile);
  }
  function isPlayerAntSized() {
    return G.player.animalForm === "ant_man";
  }

  function updateFrozenAndCarryHud() {
    const fHud = document.getElementById("frozenRescueHud");
    const s = getPlayerMorphSpec();
    if (fHud) {
      if (s && s.immobile && !G.animSeq) {
        fHud.style.display = "flex";
        const ft = document.getElementById("frozenTitle");
        const fs = document.getElementById("frozenSub");
        const fb = document.getElementById("rescueMedicBtn");
        if (ft) ft.textContent = `FROZEN AS ${s.animalName} (${s.malName})!`;
        if (fs) fs.textContent = G.rescueMedic
          ? "HQ Labs Rescue Medic is rushing to you with Human Antidote..."
          : "You cannot move — Drag screen to look 360°. Ask a friend to cure you, or call HQ Rescue Medic!";
        if (fb) {
          fb.textContent = G.rescueMedic ? "MEDIC EN ROUTE..." : "CALL RESCUE MEDIC";
          fb.disabled = !!G.rescueMedic;
        }
      } else {
        fHud.style.display = "none";
      }
    }
    const cHud = document.getElementById("carryBabyHud");
    if (cHud) {
      if (G.carriedBaby) {
        cHud.style.display = "flex";
        const ct = document.getElementById("carryBabyText");
        if (ct) ct.textContent = `CARRYING BABY: ${G.carriedBaby.label}`;
      } else if (G.player.carriedBy) {
        cHud.style.display = "flex";
        const ct = document.getElementById("carryBabyText");
        if (ct) ct.textContent = `BEING CARRIED BY ${G.player.carriedBy} (TAP JUMP TO WIGGLE FREE)`;
      } else {
        cHud.style.display = "none";
      }
    }
  }

  window.pickupBabyTarget = function(target) {
    if (!target || G.carriedBaby || G.player.inCar || isPlayerImmobile() || isPlayerAntSized() || G.player.animalForm === "baby_form") return;
    if (target.type === "npc" && target.npc) {
      target.npc.carriedByPlayer = true;
      G.carriedBaby = { type: "npc", npc: target.npc, label: target.npc.name || "Baby Citizen" };
      playSFX("jump");
      toast(`Picked up Baby ${G.carriedBaby.label}! Walk around carrying them — tap PUT DOWN anytime!`);
    } else if (target.type === "player" && target.name) {
      G.carriedBaby = { type: "player", name: target.name, label: target.name };
      if (MP && MP.broadcastBabyCarry) MP.broadcastBabyCarry(target.name, G.player.name);
      window.XyroxSync.saveLocalStateOnly(st => {
        if (st.players[target.name]) st.players[target.name].carriedBy = G.player.name;
      });
      playSFX("jump");
      toast(`Picked up Baby ${target.name}! Carrying your friend in your arms!`);
    }
    updateFrozenAndCarryHud();
  };

  window.dropCarriedBaby = function() {
    if (G.player.carriedBy) {
      G.player.carriedBy = "";
      sendFastPlayerDelta();
      updateFrozenAndCarryHud();
      toast("Wiggled free from being carried!");
      return;
    }
    if (!G.carriedBaby) return;
    const fx = G.player.x + Math.sin(G.player.rotY) * 2.0;
    const fz = G.player.z + Math.cos(G.player.rotY) * 2.0;
    if (G.carriedBaby.type === "npc" && G.carriedBaby.npc) {
      const n = G.carriedBaby.npc;
      n.carriedByPlayer = false;
      n.x = fx; n.z = fz; n.y = 0;
      if (n.mesh) n.mesh.position.set(fx, 0, fz);
    } else if (G.carriedBaby.type === "player" && G.carriedBaby.name) {
      const fname = G.carriedBaby.name;
      if (MP && MP.broadcastBabyCarry) MP.broadcastBabyCarry(fname, "");
      window.XyroxSync.saveLocalStateOnly(st => {
        if (st.players[fname]) {
          st.players[fname].carriedBy = "";
          st.players[fname].x = Number(fx.toFixed(2));
          st.players[fname].z = Number(fz.toFixed(2));
        }
      });
    }
    toast(`Gently put down Baby ${G.carriedBaby.label}!`);
    G.carriedBaby = null;
    updateFrozenAndCarryHud();
  };

  window.rescueFrozenFriend = function(friendName) {
    if (!friendName) return;
    const fp = G.worldState.players && G.worldState.players[friendName];
    if (fp) spawnBioMistBurst(fp.x || G.player.x, 1.2, fp.z || G.player.z, 0xfacc15, 22, false);
    if (MP && MP.broadcastBioMorphHit) MP.broadcastBioMorphHit(friendName, "", G.player.name);
    window.XyroxSync.saveLocalStateOnly(st => {
      if (st.players[friendName]) {
        st.players[friendName].pendingMorph = { form: "", by: G.player.name, ts: Date.now() };
      }
    });
    playSFX("cash");
    toast(`HEROIC RESCUE! Poured Human Antidote on ${friendName} to free them!`);
  };

  window.callHQLabsRescueMedic = function() {
    if (!isPlayerImmobile() || G.rescueMedic) return;
    const ang = G.player.rotY + 0.6;
    let sx = G.player.x + Math.sin(ang) * (G.inInterior ? 9.5 : 14.5);
    let sz = G.player.z + Math.cos(ang) * (G.inInterior ? 9.5 : 14.5);
    if (G.inInterior && G.interiorObj && G.interiorObj.bounds) {
      const b = G.interiorObj.bounds;
      sx = Math.max(-b.halfW + 1.5, Math.min(b.halfW - 1.5, sx));
      sz = Math.max(-b.halfD + 1.5, Math.min(b.halfD - 1.5, sz));
    }
    const medicMesh = W3D.createDudeCharacter("#f8fafc", "HQ Rescue Medic", false, "gold", "male");
    medicMesh.position.set(sx, G.player.y, sz);
    const parentGrp = G.inInterior && G.interiorObj ? G.interiorObj.group : G.exteriorGroup;
    parentGrp.add(medicMesh);
    G.rescueMedic = { mesh: medicMesh, parent: parentGrp, x: sx, z: sz, t: 0, cured: false };
    playSFX("scan_ok");
    toast("HQ Labs Rescue Medic dispatched! Running over to pour Human Antidote on you...");
    updateFrozenAndCarryHud();
  };

  function updateRescueMedic(frameNum) {
    const rm = G.rescueMedic;
    if (!rm) return;
    rm.t++;
    if (!isPlayerImmobile() && !rm.cured) {
      rm.parent.remove(rm.mesh);
      G.rescueMedic = null;
      updateFrozenAndCarryHud();
      return;
    }
    const dx = G.player.x - rm.x, dz = G.player.z - rm.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 2.4 && !rm.cured) {
      const spd = 0.24;
      rm.x += (dx / dist) * spd;
      rm.z += (dz / dist) * spd;
      rm.mesh.position.set(rm.x, G.player.y, rm.z);
      rm.mesh.rotation.y = Math.atan2(dx, dz);
      const pts = rm.mesh.userData && rm.mesh.userData.parts;
      if (pts) {
        const sw = Math.sin(frameNum * 0.26) * 0.72;
        pts.leftLeg.rotation.x = sw; pts.rightLeg.rotation.x = -sw;
        pts.leftArm.rotation.x = -sw; pts.rightArm.rotation.x = sw;
      }
    } else if (!rm.cured) {
      rm.cured = true;
      spawnBioMistBurst(G.player.x, G.player.y + 1.0, G.player.z, 0xfacc15, 24, G.inInterior);
      playSFX("splash");
      startBioMorphFaintAnim("", "HQ LABS RESCUE MEDIC POURED HUMAN ANTIDOTE ON YOU!");
      setTimeout(() => {
        if (G.rescueMedic && G.rescueMedic.mesh) G.rescueMedic.parent.remove(G.rescueMedic.mesh);
        G.rescueMedic = null;
        updateFrozenAndCarryHud();
      }, 1800);
    }
  }

  function openLabChemicalModal(serumId) {
    const s = BIO.getSerum(serumId);
    if (!s) return;
    const vialPrice = G.player.isVIP ? 0 : s.price;
    const gunPrice = G.player.isVIP ? 0 : Math.round(s.price * 1.4);
    const vialCnt = (G.player.drinkVials && G.player.drinkVials[s.id]) || 0;
    const ammoCnt = (G.player.chemAmmo && G.player.chemAmmo[s.id]) || 0;
    openModal(`HQ LABS — ${s.name.toUpperCase()}`, `
      <div class="item-card" style="border-color:#4ade80;background:rgba(5,46,22,0.45);">
        <div>
          <h4 style="color:#4ade80;">${s.animalName} CHEMICAL (${s.malName})</h4>
          <p>${s.desc}</p>
          <p style="color:#fef08a;margin-top:4px;font-weight:700;">Buy &amp; carry! Drink outside whenever you want, OR buy 5 Bio-Gun shots to transform citizens/friends!</p>
        </div>
      </div>
      <div class="item-card">
        <div>
          <h4>1. BUY DRINKABLE VIAL (CARRY &amp; DRINK ANYTIME)</h4>
          <p>In Your Drink Pouch: <b>${vialCnt}</b> &bull; Tap <b>DRINK</b> button outside whenever you want!</p>
        </div>
        <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="buyDrinkVial('${s.id}', ${vialPrice})">${vialPrice === 0 ? 'TAKE FREE' : 'BUY $' + vialPrice}</button>
      </div>
      <div class="item-card">
        <div>
          <h4>2. BUY ${s.animalName} BIO-GUN AMMO (5 SHOTS)</h4>
          <p>Current Ammo: <b>${ammoCnt}</b> &bull; Shoot citizens or friends with FIRE! Runs out after 5 shots.</p>
        </div>
        <button class="btn-primary cyan" style="width:auto;padding:8px 14px;" onclick="buyBioGunAmmo('${s.id}', ${gunPrice})">${gunPrice === 0 ? 'LOAD +5 FREE' : 'BUY 5 ($' + gunPrice + ')'}</button>
      </div>`);
  }

  function openLabAntidoteModal() {
    const curForm = G.player.animalForm;
    const curInfo = curForm ? BIO.getSerum(curForm) : null;
    const curePrice = G.player.isVIP ? 0 : 500;
    const gunPrice = G.player.isVIP ? 0 : 650;
    const antVials = (G.player.drinkVials && G.player.drinkVials.antidote) || 0;
    const antAmmo = (G.player.chemAmmo && G.player.chemAmmo.antidote) || 0;

    const cureCard = curForm
      ? `<div class="item-card" style="border-color:#facc15;background:rgba(113,63,18,0.45);">
           <div>
             <h4 style="color:#fef08a;">HUMAN ANTIDOTE CURE (മറുമരുന്ന്)</h4>
             <p>You are currently a <b>${curInfo ? curInfo.malName : curForm.toUpperCase()}</b>! Drink now to restore Human body.</p>
           </div>
           <button class="btn-primary" style="width:auto;padding:9px 14px;" onclick="drinkHumanAntidote(${curePrice})">${curePrice === 0 ? 'DRINK FREE' : 'DRINK $' + curePrice}</button>
         </div>`
      : `<div class="item-card" style="border-color:#4ade80;background:rgba(5,46,22,0.35);">
           <div><h4 style="color:#4ade80;">YOU ARE CURRENTLY HUMAN</h4><p>Buy Drink Vials (drink anytime outside) or 5-Shot Bio-Guns to shoot citizens!</p></div>
         </div>`;

    const allSerumsHtml = BIO.SERUMS.map(s => {
      const vp = G.player.isVIP ? 0 : s.price;
      const gp = G.player.isVIP ? 0 : Math.round(s.price * 1.4);
      return `<div class="item-card">
        <div><h4>${s.animalName} — ${s.malName}</h4><p>${s.desc}</p></div>
        <div style="display:flex;gap:5px;flex-shrink:0;">
          <button class="btn-primary" style="width:auto;padding:5px 9px;font-size:10px;" onclick="buyDrinkVial('${s.id}', ${vp})">+VIAL</button>
          <button class="btn-secondary" style="padding:5px 9px;font-size:10px;" onclick="buyBioGunAmmo('${s.id}', ${gp})">+5 GUN</button>
        </div>
      </div>`;
    }).join("");

    openModal("HQ LABS — ANTIDOTE, DRINK VIALS & 5-SHOT BIO-GUNS", `
      ${cureCard}
      <div class="item-card">
        <div><h4>CARRY HUMAN ANTIDOTE VIAL (In Pouch: ${antVials})</h4><p>Buy now &amp; drink anytime later from your HUD DRINK button!</p></div>
        <button class="btn-primary" style="width:auto;padding:7px 12px;font-size:11px;" onclick="buyDrinkVial('antidote', ${curePrice})">${curePrice === 0 ? '+1 FREE' : 'BUY $' + curePrice}</button>
      </div>
      <div class="item-card">
        <div><h4>HUMAN CURE BIO-GUN AMMO (5 SHOTS • Owned: ${antAmmo})</h4><p>Shoot transformed animal citizens or friends to turn them back to Human!</p></div>
        <button class="btn-primary cyan" style="width:auto;padding:7px 12px;font-size:11px;" onclick="buyBioGunAmmo('antidote', ${gunPrice})">${gunPrice === 0 ? '+5 FREE' : 'BUY 5 ($' + gunPrice + ')'}</button>
      </div>
      <h4 style="color:#4ade80;font-size:11px;margin:10px 0 6px;">ALL 16 HQ LABS CHEMICALS (ANIMALS, ANT-SIZE, KID, BABY, ROCK, TREES, BANANA &amp; POOP):</h4>
      ${allSerumsHtml}`);
  }

  // Open Carry Drink Pouch Modal ANYWHERE (outside on street, home, etc.) to drink bought vials whenever you want!
  window.openDrinkPouchModal = function() {
    const entries = Object.entries(G.player.drinkVials || {}).filter(([k, cnt]) => cnt > 0);
    if (!entries.length) {
      return openModal("CHEMICAL DRINK POUCH (EMPTY)", `<p style="color:#94a3b8;font-size:12.5px;margin-bottom:10px;">You have no chemical vials! Visit <b>HQ LABS</b> to buy Drinkable Animal Vials or Antidote.</p><button class="btn-primary" onclick="closeModal();gpsToHQLabs();">SET GPS TO HQ LABS</button>`);
    }
    const html = entries.map(([cid, cnt]) => {
      if (cid === "antidote") {
        return `<div class="item-card" style="border-color:#facc15;">
          <div><h4 style="color:#fef08a;">Human Antidote Cure Vial (x${cnt})</h4><p>Drink to return to your original Human form!</p></div>
          <button class="btn-primary" style="width:auto;padding:7px 14px;" onclick="drinkCarriedVial('antidote')">DRINK NOW</button>
        </div>`;
      }
      const s = BIO.getSerum(cid);
      return `<div class="item-card" style="border-color:#4ade80;">
        <div><h4 style="color:#4ade80;">${s ? s.name : cid.toUpperCase()} — ${s ? s.malName : ''} (x${cnt})</h4><p>${s ? s.desc : ''}</p></div>
        <button class="btn-primary" style="width:auto;padding:7px 14px;" onclick="drinkCarriedVial('${cid}')">DRINK NOW</button>
      </div>`;
    }).join("");
    openModal("YOUR CHEMICAL DRINK POUCH — DRINK ANYTIME!", html);
  };

  window.buyDrinkVial = function(cid, price = 0) {
    if (price > 0 && G.player.money < price && !G.player.isVIP) return toast("Not enough cash!");
    if (price > 0 && !G.player.isVIP) G.player.money -= price;
    G.player.drinkVials[cid] = ((G.player.drinkVials && G.player.drinkVials[cid]) || 0) + 1;
    playSFX("cash");
    refreshWeaponBar(); updateHUD(); closeModal();
    const nm = cid === "antidote" ? "HUMAN ANTIDOTE VIAL" : (cid.toUpperCase() + " DRINK VIAL");
    toast(`Bought ${nm}! Go outside & tap DRINK button whenever you want to drink it!`);
  };

  window.drinkCarriedVial = function(cid) {
    if (isPlayerImmobile()) { closeModal(); return toast("You are frozen solid! You cannot move — ask a friend to cure you or tap CALL RESCUE MEDIC!"); }
    const cnt = (G.player.drinkVials && G.player.drinkVials[cid]) || 0;
    if (cnt <= 0) return toast("No vials left! Buy more at HQ LABS.");
    if (cid === "antidote" && !G.player.animalForm) { closeModal(); return toast("You are already Human!"); }
    G.player.drinkVials[cid] = cnt - 1;
    refreshWeaponBar(); updateHUD();
    if (cid === "antidote") {
      startBioMorphFaintAnim("", "DRANK HUMAN ANTIDOTE VIAL — RESTORING HUMAN BODY...");
    } else {
      const s = BIO.getSerum(cid);
      startBioMorphFaintAnim(cid, `DRANK ${s ? s.animalName : cid.toUpperCase()} VIAL — VISION SPINNING...`);
    }
  };

  window.drinkHumanAntidote = function(price = 0) {
    if (!G.player.animalForm) return toast("You are already Human!");
    if (price > 0 && G.player.money < price && !G.player.isVIP) return toast("Not enough cash for Antidote!");
    if (price > 0 && !G.player.isVIP) G.player.money -= price;
    updateHUD();
    startBioMorphFaintAnim("", "DRANK HQ LABS HUMAN ANTIDOTE — RESTORING HUMAN BODY...");
  };

  window.buyBioGunAmmo = function(cid, price = 0) {
    if (price > 0 && G.player.money < price && !G.player.isVIP) return toast("Not enough cash!");
    if (price > 0 && !G.player.isVIP) G.player.money -= price;
    G.player.chemAmmo[cid] = ((G.player.chemAmmo && G.player.chemAmmo[cid]) || 0) + 5;
    playSFX("cash");
    selectBioGun(cid);
    updateHUD(); closeModal();
    const nm = cid === "antidote" ? "CURE GUN" : (cid.toUpperCase() + " BIO-GUN");
    toast(`Loaded +5 shots into ${nm} (Total: ${G.player.chemAmmo[cid]})! Go outside & shoot anyone with FIRE!`);
  };

  // ---------------- 5-SHOT BIO-DART GUN SHOOTING WITH SMART AIM ASSIST (CITIZENS, FRIENDS & VEHICLES!) ----------------
  function gatherShootableVehicles() {
    const list = [];
    (G.parkedMeshes || []).forEach(pm => {
      if (pm && pm.mesh && pm.mesh.visible) list.push({ kind: "parked", ref: pm, x: pm.data.x, z: pm.data.z, tiny: (pm.tinyScale || pm.data.tinyScale || 1) < 0.5, name: pm.data.name });
    });
    (G.streetCars || []).forEach(sc => {
      if (sc && !sc.stolen && sc.mesh && sc.mesh.visible) list.push({ kind: "street", ref: sc, x: sc.x, z: sc.z, tiny: (sc.tinyScale || 1) < 0.5, name: sc.spec.name });
    });
    (G.traffic || []).forEach(t => {
      if (t && t.mesh && t.mesh.visible) list.push({ kind: "traffic", ref: t, x: t.x, z: t.z, tiny: (t.tinyScale || 1) < 0.5, name: t.spec.name || "Street Car" });
    });
    (G.cityBuses || []).forEach(cb => {
      if (cb && cb.mesh && cb.mesh.visible) list.push({ kind: "bus", ref: cb, x: cb.x, z: cb.z, tiny: (cb.tinyScale || 1) < 0.5, name: cb.spec.name || "City Bus" });
    });
    return list;
  }

  function applyScaleToWorldVehicle(vObj, newScale) {
    const isShrink = (newScale < 0.5);
    if (vObj.kind === "parked") {
      vObj.ref.tinyScale = newScale;
      vObj.ref.targetScale = newScale;
      vObj.ref.data.tinyScale = newScale;
      const pvEntry = (G.player.parkedVehicles || []).find(p => p.id === vObj.ref.data.id);
      if (pvEntry) pvEntry.tinyScale = newScale;
      if (vObj.ref.mesh) vObj.ref.mesh.scale.setScalar(newScale);
      rebuildParkedVehicles3D();
      syncPlayerToWorld();
    } else {
      vObj.ref.tinyScale = newScale;
      vObj.ref.targetScale = newScale;
      if (vObj.ref.mesh) vObj.ref.mesh.scale.setScalar(newScale);
      if (MP && MP.broadcastVehicleShrink && (vObj.kind === "street" || vObj.kind === "bus")) {
        MP.broadcastVehicleShrink(G.regionId, vObj.kind, vObj.ref.id, newScale);
      }
    }
    spawnBioMistBurst(vObj.x, isShrink ? 0.5 : 1.4, vObj.z, isShrink ? 0x06b6d4 : 0xfacc15, 22, false);
  }

  function getOnlineRemoteFriendPos(name) {
    const rp = G.remotePlayers && G.remotePlayers[name];
    if (rp && rp.group && rp.group.visible) {
      return { x: rp.group.position.x, y: rp.group.position.y, z: rp.group.position.z, live: true };
    }
    const st = window.XyroxSync.getState();
    const fp = st.players && st.players[name];
    if (fp) return { x: fp.x || 0, y: fp.y || 0, z: fp.z || 0, live: false };
    return null;
  }

  function shootBioDart(cid) {
    const cnt = (G.player.chemAmmo && G.player.chemAmmo[cid]) || 0;
    if (cnt <= 0) {
      G.player.activeBioGun = "";
      refreshWeaponBar();
      return toast("Out of Bio-Gun shots! Visit HQ LABS to buy 5 more!");
    }
    G.player.chemAmmo[cid] = cnt - 1;
    const left = G.player.chemAmmo[cid];
    if (left <= 0) {
      G.player.activeBioGun = "";
      if (!G.player.animalForm || G.player.animalForm === "ant_man" || G.player.animalForm === "kid") {
        W3D.setCharacterWeapon(G.playerMesh, G.player.activeWeapon);
        W3D.updateFPSWeapon(G.fpsModel, G.player.activeWeapon);
      }
    }
    refreshWeaponBar();

    const s = cid === "antidote" ? null : BIO.getSerum(cid);
    const col = cid === "antidote" ? 0xfacc15 : (s ? s.liquidHex : 0x4ade80);
    const bodyYaw = G.player.rotY + Math.PI;
    const camDirX = -Math.sin(G.player.camYaw), camDirZ = -Math.cos(G.player.camYaw);
    const bioUseCam = (G.player.scopeActive || G.player.camMode === 1);
    let dirX = bioUseCam ? camDirX : -Math.sin(bodyYaw);
    let dirZ = bioUseCam ? camDirZ : -Math.cos(bodyYaw);
    if (bioUseCam && !G.player.inCar) G.player.rotY = G.player.camYaw + Math.PI;
    const isAntShooter = isPlayerAntSized();
    const minDist = isAntShooter ? 0.35 : 0.9;

    let bestTarget = null, bestScore = 9999, lockFriendName = "";
    const isVehicleChem = (cid === "ant_man" || cid === "antidote");
    const st = window.XyroxSync.getState();
    const now = Date.now();
    const myRoom = window.XyroxSync.roomCode || "";

    Object.values(st.players || {}).forEach(fp => {
      if (!fp || !fp.name || fp.name === G.player.name || fp.name === "__MASTER_ADMIN__") return;
      if ((fp.region || "xyrox") !== G.regionId || fp.inInteriorId) return;
      if (fp.online === false || (now - (fp.lastSeen || 0) > 18000)) return;
      if (myRoom && fp.roomCode && fp.roomCode !== myRoom) return;
      if (cid === "antidote" && !fp.animalForm) return;

      const fpos = getOnlineRemoteFriendPos(fp.name);
      if (!fpos) return;
      const dx = fpos.x - G.player.x, dz = fpos.z - G.player.z, dist = Math.hypot(dx, dz);
      if (dist < 0.15 || dist > 65) return;
      const dotBody = (dx * dirX + dz * dirZ) / dist;
      const dotCam  = (dx * camDirX + dz * camDirZ) / dist;
      const bestDot = Math.max(dotBody, dotCam);
      if (bestDot > 0.42 || dist < 4.5) {
        const score = dist * (1.15 - Math.max(0, bestDot)) * 0.55;
        if (score < bestScore) {
          bestScore = score;
          lockFriendName = fp.name;
          bestTarget = { x: fpos.x, y: fpos.y + (fp.animalForm === "ant_man" ? 0.35 : 1.45), z: fpos.z };
        }
      }
    });

    if (!lockFriendName) {
      G.npcs.forEach(n => {
        if (!n.mesh || !n.mesh.visible || n.morphFaint > 0) return;
        if (cid === "antidote" && !n.animalForm) return;
        const dx = n.x - G.player.x, dz = n.z - G.player.z, dist = Math.hypot(dx, dz);
        if (dist < minDist || dist > 60) return;
        const dot = Math.max((dx * dirX + dz * dirZ) / dist, (dx * camDirX + dz * camDirZ) / dist);
        if (dot > 0.68) {
          const score = dist * (1.25 - dot);
          if (score < bestScore) { bestScore = score; bestTarget = { x: n.x, y: (n.y || 0) + (n.animalForm === "ant_man" ? 0.35 : 1.45), z: n.z }; }
        }
      });
    }

    if (isVehicleChem && !lockFriendName) {
      gatherShootableVehicles().forEach(v => {
        if (cid === "ant_man" && v.tiny) return;
        if (cid === "antidote" && !v.tiny) return;
        const dx = v.x - G.player.x, dz = v.z - G.player.z, dist = Math.hypot(dx, dz);
        if (dist < minDist || dist > 58) return;
        const dot = Math.max((dx * dirX + dz * dirZ) / dist, (dx * camDirX + dz * camDirZ) / dist);
        if (dot > 0.68) {
          const score = dist * (1.20 - dot);
          if (score < bestScore) { bestScore = score; bestTarget = { x: v.x, y: v.tiny ? 0.32 : 1.35, z: v.z }; }
        }
      });
    }

    const muzzleFwd = isAntShooter ? 0.25 : 1.1;
    const muzzleY = isAntShooter ? 0.32 : (G.player.animalForm === "kid" ? 1.38 : 2.15);
    const sx = G.player.x + dirX * muzzleFwd, sy = G.player.y + muzzleY, sz = G.player.z + dirZ * muzzleFwd;
    let vx = dirX * 3.1, vy = -0.02, vz = dirZ * 3.1;
    if (bestTarget) {
      const tdx = bestTarget.x - sx, tdy = bestTarget.y - sy, tdz = bestTarget.z - sz;
      const tlen = Math.max(0.3, Math.hypot(tdx, tdy, tdz));
      vx = (tdx / tlen) * 3.2; vy = (tdy / tlen) * 3.2; vz = (tdz / tlen) * 3.2;
      dirX = tdx / tlen; dirZ = tdz / tlen;
      if (lockFriendName && !G.player.inCar) G.player.rotY = Math.atan2(dirX, dirZ);
    }

    const bolt = BIO.createBioDartBoltMesh(col);
    if (isAntShooter) bolt.scale.setScalar(0.38);
    bolt.position.set(sx, sy, sz);
    bolt.rotation.y = Math.atan2(dirX, dirZ);
    G.exteriorGroup.add(bolt);
    G.chemProjectiles.push({
      mesh: bolt, chemId: cid, color: col,
      x: sx, y: sy, z: sz,
      vx, vy, vz,
      lockFriend: lockFriendName,
      life: 32
    });
    G.player.recoilKick = 0.55;
    playSFX("shoot");
    if (G.fpsModel && G.fpsModel.userData.flash) {
      G.fpsModel.userData.flash.visible = true;
      setTimeout(() => { if (G.fpsModel) G.fpsModel.userData.flash.visible = false; }, 65);
    }
    if (left === 0) toast(`${cid.toUpperCase()} BIO-GUN EMPTY (0/5)! Go back to HQ LABS to buy 5 more shots!`);
  }

  function applyBioDartImpact(x, y, z, chemId, col, directNpc = null, directVehicle = null, directFriend = "") {
    playSFX("splash");
    spawnBioMistBurst(x, y, z, col, 18, false);
    if (MP && MP.broadcastBioSplash) MP.broadcastBioSplash(G.regionId, x, y, z, col);
    const isCure = (chemId === "antidote");
    let hitCount = 0;

    const st = window.XyroxSync.getState();
    const now = Date.now();
    const myRoom = window.XyroxSync.roomCode || "";
    const hitFriends = [];
    if (directFriend && directFriend !== G.player.name) {
      hitFriends.push(directFriend);
    } else {
      Object.values(st.players || {}).forEach(fp => {
        if (!fp || !fp.name || fp.name === G.player.name || fp.name === "__MASTER_ADMIN__") return;
        if ((fp.region || "xyrox") !== G.regionId || fp.inInteriorId) return;
        if (fp.online === false || (now - (fp.lastSeen || 0) > 18000)) return;
        if (myRoom && fp.roomCode && fp.roomCode !== myRoom) return;
        if (isCure && !fp.animalForm) return;
        const fpos = getOnlineRemoteFriendPos(fp.name);
        if (fpos && Math.hypot(fpos.x - x, fpos.z - z) < 7.2) {
          hitFriends.push(fp.name);
        }
      });
    }

    if (hitFriends.length > 0) {
      hitFriends.forEach(fn => {
        hitCount++;
        if (MP && MP.broadcastBioMorphHit) MP.broadcastBioMorphHit(fn, isCure ? "" : chemId, G.player.name);
        window.XyroxSync.saveLocalStateOnly(s => {
          if (s.players[fn]) {
            s.players[fn].pendingMorph = { form: isCure ? "" : chemId, by: G.player.name, ts: Date.now() };
          }
        });
      });
      const formLabel = isCure ? "HUMAN CURE ANTIDOTE" : (chemId.replace("_", " ").toUpperCase() + " CHEMICAL");
      toast(`DIRECT HIT ON ${hitFriends.join(", ")}! Turning them with ${formLabel}!`);
      return;
    }

    if (chemId === "ant_man" || isCure) {
      const vehicles = gatherShootableVehicles();
      let hitVehName = "", vehChanged = 0;
      vehicles.forEach(v => {
        const isDirect = (directVehicle && directVehicle.ref === v.ref);
        const blastR = v.tiny ? 4.2 : 6.4;
        if (isDirect || Math.hypot(v.x - x, v.z - z) < blastR) {
          if (chemId === "ant_man" && !v.tiny) {
            applyScaleToWorldVehicle(v, 0.16);
            vehChanged++; hitVehName = v.name;
          } else if (isCure && v.tiny) {
            applyScaleToWorldVehicle(v, 1.0);
            vehChanged++; hitVehName = v.name;
          }
        }
      });
      if (vehChanged > 0) {
        if (isCure) toast(`RESTORED ${hitVehName} back to FULL NORMAL SIZE!`);
        else toast(`SHRUNK ${hitVehName} TO ANT-SIZE! Shrink yourself to Ant-Size & tap CAR to drive it!`);
        return;
      }
    }

    G.npcs.forEach(n => {
      if (n.morphFaint > 0) return;
      if (isCure && !n.animalForm) return;
      if (n === directNpc || Math.hypot(n.x - x, n.z - z) < 5.2) {
        if (n.carriedByPlayer) dropCarriedBaby();
        hitCount++;
        n.morphFaint = 75;
        n.pendingMorph = isCure ? "" : chemId;
        n.morphColor = col;
      }
    });

    if (hitCount > 0) {
      toast(isCure ? `CURED! ${hitCount} citizen(s) restored back to their exact original Human form!` : `DIRECT HIT! ${hitCount} citizen(s) fainted & turning into ${chemId.toUpperCase()}!`);
    }
  }

  window.XyroxSync.onDisconnect((reason) => {
    if (!G.started) return;
    if (G.player.ridingDriver) exitPassengerRide(true);
    const hadBaby = window.XyroxSync.removeBabiesForPlayer(G.player.name);
    if (hadBaby) toast("Multiplayer disconnected — Baby automatically disappeared!");
    else if (reason !== "manual") toast("Multiplayer connection ended.");
    updateHUD();
  });

  window.addEventListener("beforeunload", () => {
    if (!G.started || G.player.name === "Guest") return;
    window.XyroxSync.sendMPEvent("PLAYER_LEAVE", { name: G.player.name });
    window.XyroxSync.saveLocalStateOnly(st => {
      if (st.players[G.player.name]) { st.players[G.player.name].online = false; st.players[G.player.name].ridingDriver = ""; st.players[G.player.name].carriedBy = ""; }
      st.mpBabies = (st.mpBabies || []).filter(b => !b.parents.includes(G.player.name));
    });
  });

  // ---------------- SPAWN NEAR CONNECTED FRIEND (WORKS FOR BOTH CITIZENS & VIP!) ----------------
  window.spawnNearFriend = function(friendName) {
    const st = window.XyroxSync.getState();
    const fp = st.players[friendName];
    if (!fp) return toast("Friend not found!");
    if (G.player.inCar) toggleVehicle();
    if (G.player.ridingDriver) exitPassengerRide(true);
    if (G.posture !== "stand") standUpPosture(true);

    // Match friend's country/region automatically (Xyrox <-> Hyper City)
    const targetReg = fp.region || "xyrox";
    if (targetReg !== G.regionId) {
      if (G.inInterior) exitBuilding3D();
      buildRegionWorld(targetReg);
    }

    if (fp.inInteriorId) {
      // Friend is inside a house/building -> enter the exact same building!
      const b = getRegion().buildings.find(x => x.id === fp.inInteriorId)
        || (st.customCitizens || []).map(c => ({ id: c.id, name: c.houseName, type: "home_starter", interior: "starter_home", x: c.x, z: c.z, w: 18, d: 14 })).find(x => x.id === fp.inInteriorId);
      if (b) {
        if (G.inInterior && (!G.currentBuilding || G.currentBuilding.id !== b.id)) exitBuilding3D();
        if (!G.inInterior) enterBuilding3D(b);
        G.player.x = (fp.intX || 0) + 1.8;
        G.player.y = fp.intY || 0;
        G.player.z = (fp.intZ || 0) + 1.8;
      }
    } else {
      if (G.inInterior) exitBuilding3D();
      G.player.x = (fp.x || 0) + 3.5;
      G.player.y = fp.y || 0;
      G.player.z = (fp.z || 0) + 3.5;
    }
    closeModal(); syncPlayerToWorld(); updateHUD();
    toast(`Spawned right next to ${friendName}!`);
  };

  // ---------------- v41.0 MULTI-SEAT CO-OP PASSENGER RIDES (2-BIKE, 4-CAR, 8-BUS + DRIVER VIEW!) ----------------
  function getVehicleMaxSeats(carName) {
    const spec = DATA.VEHICLES.find(v => v.name === carName);
    if (!spec) return 4;
    if (spec.bus) return 8;
    if (spec.bike) return 2;
    return 4;
  }

  function getSeatLocalOffset(spec, seatIdx) {
    if (spec && spec.bike) {
      return seatIdx === 0 ? { x: 0, y: 0.55, z: -0.35 } : { x: 0, y: 0.72, z: -1.12 };
    }
    if (spec && spec.bus) {
      const busSeats = [
        { x: -0.95, y: 1.75, z:  3.6 },
        { x:  0.95, y: 1.68, z:  2.5 },
        { x: -0.95, y: 1.68, z:  1.4 },
        { x:  0.95, y: 1.68, z:  0.4 },
        { x: -0.95, y: 1.68, z: -0.7 },
        { x:  0.95, y: 1.68, z: -1.7 },
        { x: -0.95, y: 1.68, z: -2.8 },
        { x:  0.95, y: 1.68, z: -3.6 }
      ];
      return busSeats[seatIdx % 8];
    }
    const carSeats = [
      { x: -0.62, y: 0.58, z:  0.35 },
      { x:  0.62, y: 0.58, z:  0.35 },
      { x: -0.62, y: 0.58, z: -0.78 },
      { x:  0.62, y: 0.58, z: -0.78 }
    ];
    return carSeats[seatIdx % 4];
  }

  function getSeatLabelName(spec, seatIdx) {
    if (spec && spec.bike) return seatIdx === 0 ? "Driver" : "Pillion Seat";
    if (spec && spec.bus) return seatIdx === 0 ? "Driver" : `Bus Seat #${seatIdx + 1}`;
    return ["Driver", "Front Passenger", "Rear Left", "Rear Right"][seatIdx % 4];
  }

  function updatePassengerRideHud() {
    const hud = document.getElementById("passengerRideHud");
    if (!hud) return;
    if (!G.player.ridingDriver || G.inInterior) {
      hud.style.display = "none";
      return;
    }
    const drv = (G.worldState.players || {})[G.player.ridingDriver];
    const carName = (drv && drv.inCarName) ? drv.inCarName : "Vehicle";
    const spec = DATA.VEHICLES.find(v => v.name === carName);
    const maxS = getVehicleMaxSeats(carName);
    const seatName = getSeatLabelName(spec, G.player.ridingSeat || 1);
    const viewNames = ["Driver Chase View", "Windshield Seat View", "Cinematic Aerial View"];
    const vName = viewNames[G.player.ridingCamMode % 3];
    const tEl = document.getElementById("prTitle");
    const sEl = document.getElementById("prSub");
    if (tEl) tEl.textContent = `RIDING WITH ${G.player.ridingDriver.toUpperCase()} • ${carName.toUpperCase()}`;
    if (sEl) sEl.textContent = `${seatName} (${(G.player.ridingSeat || 1) + 1}/${maxS}) • ${vName}`;
    hud.style.display = "flex";
  }

  window.cyclePassengerCam = function() {
    if (!G.player.ridingDriver) return;
    G.player.ridingCamMode = ((G.player.ridingCamMode || 0) + 1) % 3;
    G.player.ridingYawOff = 0;
    const names = ["Driver Chase View (Behind Vehicle)", "Passenger Windshield Seat View (1st Person)", "Cinematic Aerial View"];
    toast("Ride Camera: " + names[G.player.ridingCamMode]);
    updatePassengerRideHud();
  };

  window.switchPassengerSeat = function() {
    if (!G.player.ridingDriver) return;
    const st = window.XyroxSync.getState();
    const drv = st.players && st.players[G.player.ridingDriver];
    if (!drv || !drv.inCarName) return;
    const maxSeats = getVehicleMaxSeats(drv.inCarName);
    if (maxSeats <= 2) return toast("Only 1 passenger seat on a 2-seater bike!");
    const taken = new Set([0]);
    Object.values(st.players || {}).forEach(p => {
      if (p && p.name !== G.player.name && p.ridingDriver === G.player.ridingDriver && p.ridingSeat > 0) taken.add(p.ridingSeat);
    });
    for (let step = 1; step < maxSeats; step++) {
      const cand = ((G.player.ridingSeat - 1 + step) % (maxSeats - 1)) + 1;
      if (!taken.has(cand)) {
        G.player.ridingSeat = cand;
        const spec = DATA.VEHICLES.find(v => v.name === drv.inCarName);
        toast(`Moved to ${getSeatLabelName(spec, cand)} (${cand + 1}/${maxSeats})!`);
        sendFastPlayerDelta(true);
        updatePassengerRideHud();
        return;
      }
    }
    toast("No other free seats available!");
  };

  window.boardFriendVehicle = function(driverName) {
    const st = window.XyroxSync.getState();
    const dp = st.players[driverName];
    if (!dp || !dp.inCarName) return toast(`${driverName} is not driving a vehicle right now!`);
    if (dp.tinyCar) return toast(`${driverName}'s vehicle is Ant-Sized!`);
    if (isPlayerImmobile()) return toast("You are frozen solid and cannot board a vehicle!");
    if (G.inInterior) exitBuilding3D();
    if (G.player.inCar) toggleVehicle();
    if (dp.region && dp.region !== G.regionId) buildRegionWorld(dp.region);

    const maxSeats = getVehicleMaxSeats(dp.inCarName);
    const takenSeats = new Set([0]);
    Object.values(st.players || {}).forEach(p => {
      if (p.name !== G.player.name && p.ridingDriver === driverName && p.ridingSeat > 0) takenSeats.add(p.ridingSeat);
    });
    let freeSeat = -1;
    for (let s = 1; s < maxSeats; s++) { if (!takenSeats.has(s)) { freeSeat = s; break; } }
    if (freeSeat === -1) return toast(`Vehicle is full (${maxSeats}/${maxSeats} seats taken)!`);

    G.player.ridingDriver = driverName;
    G.player.ridingSeat = freeSeat;
    G.player.ridingCamMode = 0;
    G.player.ridingYawOff = 0;
    G.player.ridingGrace = 120;
    const spec = DATA.VEHICLES.find(v => v.name === dp.inCarName);
    if (spec && spec.bike) {
      G.player.helmetOn = true;
      if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, true);
      toast(`Riding Pillion with ${driverName} on ${dp.inCarName} (2/2) — Tap VIEW or EXIT RIDE anytime!`);
    } else {
      G.player.helmetOn = false;
      if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, false);
      toast(`Boarded ${driverName}'s ${dp.inCarName} (${getSeatLabelName(spec, freeSeat)} ${freeSeat + 1}/${maxSeats}) — Tap VIEW or EXIT RIDE anytime!`);
    }
    closeModal(); updateFPSGlassesOverlay(); refreshControlCluster(); updatePassengerRideHud(); sendFastPlayerDelta(true); updateHUD();
  };

  window.exitPassengerRide = function(silent = false) {
    if (!G.player.ridingDriver) return;
    const dName = G.player.ridingDriver;
    const drvRp = G.remotePlayers && G.remotePlayers[dName];
    const baseRy = (drvRp && typeof drvRp.smoothRotY === "number") ? drvRp.smoothRotY : G.player.rotY;
    G.player.ridingDriver = ""; G.player.ridingSeat = 0; G.player.ridingCamMode = 0; G.player.ridingYawOff = 0;
    G.player.helmetOn = false; if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, false);
    G.player.x += Math.cos(baseRy) * 3.4;
    G.player.z -= Math.sin(baseRy) * 3.4;
    G.player.y = getExteriorGroundY(G.player.x, G.player.z);
    G.player.vy = 0;
    if (G.playerMesh) { G.playerMesh.visible = true; G.playerMesh.rotation.set(0, G.player.rotY, 0); }
    updateFPSGlassesOverlay(); refreshControlCluster(); updatePassengerRideHud(); sendFastPlayerDelta(true); updateHUD();
    if (!silent) toast(`Exited ${dName}'s vehicle safely!`);
  };

  window.switchMyBabyParent = function() {
    const st = window.XyroxSync.getState();
    const myBaby = (st.mpBabies || []).find(b => b.parents.includes(G.player.name));
    if (!myBaby) return;
    const other = myBaby.parents.find(n => n !== myBaby.followParent) || myBaby.parents[0];
    window.XyroxSync.switchBabyFollowParent(myBaby.id, other);
    playBabyVoice("Coming! I am your baby!"); toast(`Baby is now following ${other}! ("I am your baby!")`);
  };

  function mountVehicle3D(spec, vehicleTinyScale = 1.0) {
    if (G.regionId === "moon") { toast("Earth vehicles cannot be driven on the Moon — enjoy 1/6th Moonwalking!"); return false; }
    if (G.regionId === "miniworld") { toast("No city cars inside the Miniature World — ride Ants, Bees & Mini Horses!"); return false; }
    const mSpec = getPlayerMorphSpec();
    if (mSpec && mSpec.immobile) { toast(`You are frozen as a ${mSpec.animalName}! You cannot move or drive!`); return false; }
    if (mSpec && mSpec.canDrive === false && !mSpec.tinyOwnVehicles) {
      if (G.player.animalForm === "kid") toast("Kids can't drive vehicles! Walk, run & play around the city!");
      else if (G.player.animalForm === "baby_form") toast("Crawling Babies can't drive! Ask someone to pick you up & carry you!");
      else toast(`Cannot drive vehicles while transformed into ${mSpec.animalName}!`);
      return false;
    }

    const isVehTiny = (vehicleTinyScale < 0.5);
    if (isPlayerAntSized() && !isVehTiny) {
      toast("Too huge! Shoot the ANT-SIZE Bio-Gun onto this vehicle to shrink it first, then tap CAR to drive it!");
      return false;
    }
    if (!isPlayerAntSized() && isVehTiny) {
      toast("This vehicle is ANT-SIZED! Drink Ant-Size Serum to drive it, or shoot Cure Antidote to restore full size!");
      return false;
    }

    if (G.carriedBaby) dropCarriedBaby();
    if (G.inInterior) exitBuilding3D();
    if (G.vehicleMesh) G.exteriorGroup.remove(G.vehicleMesh);
    const tinyScale = isVehTiny ? 0.16 : 1.0;
    G.player.inCar = { ...spec, fuel: 100, hp: 100, fireTimer: 0, tinyScale };
    G.player.gear = "D"; G.player.turnSignal = ""; G.player.scopeActive = false; updateScopeUI(); updateDrDrivingDashUI();
    G.vehicleMesh = W3D.create3DVehicle(G.player.inCar, false);
    G.vehicleMesh.scale.setScalar(tinyScale);
    G.vehicleMesh.position.set(G.player.x, G.player.y, G.player.z);
    G.vehicleMesh.rotation.y = G.player.rotY;
    G.exteriorGroup.add(G.vehicleMesh);
    rebuildActiveVehicleCockpit(G.player.inCar);
    if (isVehTiny) toast(`Driving your ANT-SIZED ${spec.name}!`);

    // AUTOMATIC 3D HELMET WHEN RIDING TWO-WHEELERS!
    if (spec.bike) {
      G.player.helmetOn = true;
      if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, true);
      if (!isVehTiny) toast(`Riding ${spec.name} — 3D Safety Helmet Equipped Automatically!`);
    } else {
      G.player.helmetOn = false;
      if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, false);
    }
    updateFPSGlassesOverlay();
    refreshControlCluster();
    return true;
  }


  // ---------------- v41.0 GTA 2-SIDED CARJACKING ANIMATION (DRIVER PULL-OUT & PASSENGER SEAT-HOP!) ----------------
  function startCarjackAnim(vehObj, kind = "traffic") {
    if (!vehObj || G.animSeq || G.player.inCar || G.inInterior) return;
    const vScale = vehObj.tinyScale || 1.0;
    const isBus = (kind === "bus" || !!(vehObj.spec && vehObj.spec.bus));
    const carRotY = (vehObj.mesh && typeof vehObj.mesh.rotation.y === "number")
      ? vehObj.mesh.rotation.y
      : Math.atan2(vehObj.vx || 0, vehObj.vz || 1);
    const carX = vehObj.x, carZ = vehObj.z;
    const carY = getExteriorGroundY(carX, carZ);

    // For tiny Ant-Size traffic cars, take over immediately without duplicate!
    if (vScale < 0.5) {
      vehObj.respawnCooldown = 360;
      vehObj.beingHijacked = false;
      if (vehObj.mesh) vehObj.mesh.visible = false;
      G.player.x = carX; G.player.y = carY; G.player.z = carZ; G.player.rotY = carRotY;
      G.player.stolenCar = (kind === "traffic");
      mountVehicle3D(vehObj.spec, vScale);
      addWanted(1, "Carjacking");
      updateHUD();
      return;
    }

    // Freeze this exact traffic car / bus in place (NEVER duplicate!)
    vehObj.beingHijacked = true;
    vehObj.curSpdF = 0;
    vehObj.kTimer = 0;
    if (vehObj.mesh) {
      vehObj.mesh.visible = true;
      vehObj.mesh.position.set(carX, carY, carZ);
      vehObj.mesh.rotation.set(0, carRotY, 0);
    }

    // Determine which side player is approaching from in car's local coordinates!
    // Driver seat = -X (doorL), Passenger seat = +X (doorR)!
    const dx = G.player.x - carX, dz = G.player.z - carZ;
    const locX = dx * Math.cos(carRotY) - dz * Math.sin(carRotY);
    const side = (locX <= 0) ? "driver" : "passenger";

    // Spawn the 3D Citizen Driver currently seated inside this exact car!
    const driverColors = ["#0ea5e9", "#f97316", "#22c55e", "#a855f7", "#ec4899", "#eab308", "#ef4444"];
    const driverNames  = ["Arjun", "Karthik", "Neha", "Riya", "Farhan", "Suresh", "Ananya", "Deepak"];
    const dIdx = Math.floor(Math.random() * driverNames.length);
    const dGender = (driverNames[dIdx] === "Neha" || driverNames[dIdx] === "Riya" || driverNames[dIdx] === "Ananya") ? "female" : "male";
    const dColor = driverColors[dIdx % driverColors.length];
    const dName = driverNames[dIdx];
    const dCustom = WR ? WR.getRandomNpcCustomization(dIdx + 33, dGender, dColor) : null;
    const driverMesh = W3D.createDudeCharacter(dColor, "", false, "none", dGender, dCustom);
    const drvOff = getSeatLocalOffset(vehObj.spec, 0);
    const dSeatWX = carX + Math.cos(carRotY) * drvOff.x + Math.sin(carRotY) * drvOff.z;
    const dSeatWZ = carZ - Math.sin(carRotY) * drvOff.x + Math.cos(carRotY) * drvOff.z;
    driverMesh.position.set(dSeatWX, carY + (isBus ? 1.55 : 0.45), dSeatWZ);
    driverMesh.rotation.set(0, carRotY, 0);
    const dp = driverMesh.userData && driverMesh.userData.parts;
    if (dp) {
      dp.leftLeg.rotation.x = -1.35; dp.rightLeg.rotation.x = -1.35;
      dp.leftArm.rotation.x = -1.1; dp.rightArm.rotation.x = -1.1;
    }
    G.exteriorGroup.add(driverMesh);

    if (G.player.scopeActive) toggleWeaponScope(true);
    document.getElementById("interactPrompt").style.display = "none";

    G.animSeq = {
      type: "carjack",
      t: 0,
      duration: side === "driver" ? 118 : 132,
      side,
      kind,
      isBus,
      vehObj,
      carX, carY, carZ, carRotY,
      startPX: G.player.x, startPZ: G.player.z,
      driverMesh, dColor, dGender, dName, dCustom,
      doorOpened: false, oppDoorOpened: false, driverThrownSFX: false, doorClosedSFX: false
    };
    setCinematicCaption(side === "driver" ? "PULLING DRIVER OUT OF VEHICLE..." : "CLIMBING IN PASSENGER SIDE -> HOPPING TO DRIVER SEAT!");
  }

  // ---------------- ENTER / EXIT / PERSISTENT PARKING ----------------
  window.toggleVehicle = function() {
    if (G.player.jailed) return toast("In Jail!");
    if (G.regionId === "moon" && !G.player.inCar) return toast("No Earth cars on the Moon — explore in 1/6th Low Gravity or board your Spaceship!");
    if (G.regionId === "miniworld") {
      if (G.miniMount) { dismountMiniCreature(false); return; }
      if (G.nearMiniCreature) { mountMiniCreature(G.nearMiniCreature); return; }
      return toast("No city cars here — walk near an Ant, Flying Bee, or Mini Horse and tap CAR to ride!");
    }
    if (G.inInterior) return toast("Exit building first to use vehicles!");
    if (G.player.ridingDriver) { exitPassengerRide(false); return; }
    if (!G.player.inCar && G.nearFriendVehicle) { boardFriendVehicle(G.nearFriendVehicle.name); return; }

    if (G.player.inCar) {
      // EXIT VEHICLE -> KEEP IT PARKED IN THE 3D WORLD (PRESERVING ANT-SIZE IF IT WAS SHRUNK!)
      const v = G.player.inCar;
      const wasTiny = !!(v.tinyScale && v.tinyScale < 0.5);
      const wasOnFire = (v.hp !== undefined && v.hp <= 14);
      if (wasOnFire && G.vehicleMesh) {
        G.burningWrecks.push({
          mesh: G.vehicleMesh, x: G.player.x, y: G.player.y, z: G.player.z, rotY: G.player.rotY,
          timer: Math.max(45, Math.min(130, 150 - (v.fireTimer || 0))), exploded: false
        });
        G.vehicleMesh = null;
      } else if (!G.player.stolenCar || wasTiny) {
        G.player.parkedVehicles = (G.player.parkedVehicles || []).filter(pv => pv.name !== v.name || pv.region !== G.regionId);
        G.player.parkedVehicles.push({
          id: "pv_" + Date.now(), name: v.name, color: v.color, plate: G.player.plate,
          region: G.regionId,
          x: Number(G.player.x.toFixed(2)), z: Number(G.player.z.toFixed(2)),
          rotY: Number(G.player.rotY.toFixed(2)),
          tinyScale: wasTiny ? 0.16 : 1.0
        });
        if (G.player.parkedVehicles.length > 8) G.player.parkedVehicles.shift();
      }
      G.player.inCar = null; G.player.stolenCar = false; G.player.y = 0; G.player.speed = 0;
      G.player.helmetOn = false; if (!G.player.animalForm) W3D.setCharacterHelmet(G.playerMesh, false);
      if (G.vehicleMesh) { G.exteriorGroup.remove(G.vehicleMesh); G.vehicleMesh = null; }
      rebuildActiveVehicleCockpit(null);
      updateDrDrivingDashUI();
      const stepOut = wasTiny ? 0.72 : 3.2;
      G.player.x += Math.cos(G.player.rotY) * stepOut;
      G.player.z -= Math.sin(G.player.rotY) * stepOut;
      rebuildParkedVehicles3D();
      updateFPSGlassesOverlay(); refreshControlCluster(); syncPlayerToWorld(); updateHUD();
      toast(wasTiny ? `Parked your ANT-SIZED ${v.name} right here!` : `Parked ${v.name} — It will stay right here!`);
      return;
    }

    const mSpecV = getPlayerMorphSpec();
    if (mSpecV && mSpecV.immobile) return toast(`You are frozen as a ${mSpecV.animalName}! Cannot move or drive!`);
    if (mSpecV && mSpecV.canDrive === false && !mSpecV.tinyOwnVehicles) {
      return toast(G.player.animalForm === "kid" ? "Kids can't drive vehicles! Walk & play like a kid!" : G.player.animalForm === "baby_form" ? "Crawling Babies can't drive! Ask someone to carry you!" : `Cannot drive as ${mSpecV.animalName}!`);
    }

    // 1) Re-enter nearby persistent parked vehicle (checks matching normal vs Ant-Size!)
    if (G.nearParkedCar) {
      const pv = G.nearParkedCar;
      const pvScale = (pv.tinyScale || pv.data.tinyScale || 1.0);
      if (isPlayerAntSized() && pvScale >= 0.5) return toast(`Your ${pv.data.name} is still full-size! Shoot ANT-SIZE Bio-Gun on it to shrink it first!`);
      if (!isPlayerAntSized() && pvScale < 0.5) return toast(`Your ${pv.data.name} is ANT-SIZED! Shrink yourself to Ant-Size to drive it, or shoot Cure Antidote to restore it!`);
      G.player.x = pv.data.x; G.player.z = pv.data.z; G.player.rotY = pv.data.rotY || 0;
      G.player.parkedVehicles = G.player.parkedVehicles.filter(x => x.id !== pv.data.id);
      G.player.stolenCar = false;
      rebuildParkedVehicles3D();
      mountVehicle3D(pv.spec, pvScale);
      updateHUD(); return;
    }
    // 1B) GTA-Style Steal / Enter Parked Showcase Vehicle (supports shrunk street cars!)
    if (G.nearStreetCar) {
      const sc = G.nearStreetCar;
      const scScale = sc.tinyScale || 1.0;
      if (isPlayerAntSized() && scScale >= 0.5) return toast(`${sc.spec.name} is too huge! Shoot ANT-SIZE Bio-Gun on it to shrink it first!`);
      if (!isPlayerAntSized() && scScale < 0.5) return toast(`${sc.spec.name} is ANT-SIZED! Shrink yourself to Ant-Size to drive it, or shoot Cure Antidote!`);
      sc.stolen = true; sc.mesh.visible = false;
      G.player.x = sc.x; G.player.z = sc.z; G.player.rotY = sc.rotY || 0;
      G.player.stolenCar = !G.player.isVIP;
      mountVehicle3D(sc.spec, scScale);
      if (!G.player.isVIP) { addWanted(1, `Stole ${sc.spec.name}`); toast(`GTA STEAL: Took ${sc.spec.name}!`); }
      else { toast(`VIP TEST DRIVE: ${sc.spec.name}!`); }
      updateHUD(); return;
    }
    // 1C) Hijack Live City Transit Bus (Real Takeover + Carjack Animation, ZERO duplicate!)
    if (G.nearCityBus) {
      const cb = G.nearCityBus;
      const cbScale = cb.tinyScale || 1.0;
      if (isPlayerAntSized() && cbScale >= 0.5) return toast("Bus is too huge! Shoot ANT-SIZE Bio-Gun on it to shrink it first!");
      if (!isPlayerAntSized() && cbScale < 0.5) return toast("Bus is ANT-SIZED! Shrink yourself to drive it, or shoot Cure Antidote!");
      startCarjackAnim(cb, "bus");
      return;
    }
    // 2) Real GTA 2-Sided Carjacking on Street Traffic (Pull Driver Out / Seat-Hop, ZERO duplicate!)
    if (G.nearTrafficCar) {
      const tc = G.nearTrafficCar;
      const tcScale = tc.tinyScale || 1.0;
      if (isPlayerAntSized() && tcScale >= 0.5) return toast("Street car is too huge! Shoot ANT-SIZE Bio-Gun on it to shrink it first!");
      if (!isPlayerAntSized() && tcScale < 0.5) return toast("Street car is ANT-SIZED! Shrink yourself to drive it, or shoot Cure Antidote!");
      startCarjackAnim(tc, "traffic");
      return;
    }
    // 3) If Ant-Sized and NO shrunk vehicle is nearby -> Park their own car nearby (FULL SIZE) so they can shoot Ant-Size serum on it!
    if (isPlayerAntSized()) {
      if (G.player.cars.length > 0) {
        const spec = DATA.VEHICLES.find(v => v.name === G.player.cars[0]) || DATA.VEHICLES[0];
        const px = Number((G.player.x + Math.sin(G.player.rotY) * 6.0).toFixed(2));
        const pz = Number((G.player.z + Math.cos(G.player.rotY) * 6.0).toFixed(2));
        G.player.parkedVehicles = (G.player.parkedVehicles || []).filter(pv => pv.name !== spec.name || pv.region !== G.regionId);
        G.player.parkedVehicles.push({ id: "pv_" + Date.now(), name: spec.name, color: spec.color, plate: G.player.plate, region: G.regionId, x: px, z: pz, rotY: G.player.rotY, tinyScale: 1.0 });
        rebuildParkedVehicles3D();
        syncPlayerToWorld();
        toast(`Spawned ${spec.name} right ahead! Shoot ANT-SIZE Bio-Gun on it to shrink it, then tap CAR to drive!`);
        return;
      }
      return toast("You are Ant-Sized! Shoot ANT-SIZE Bio-Gun on a vehicle to shrink it first, then tap CAR to drive!");
    }
    // 4) Normal Human: Call primary owned vehicle
    if (G.player.cars.length > 0) {
      const spec = DATA.VEHICLES.find(v => v.name === G.player.cars[0]) || DATA.VEHICLES[0];
      G.player.stolenCar = false;
      mountVehicle3D(spec, 1.0);
      updateHUD();
    } else {
      toast("No vehicle nearby! Visit Supercar/Bike Showroom or steal street traffic.");
    }
  };

  // ---------------- WEAPONS, RAGDOLL & FX ----------------
  window.fireWeaponAction = function() {
    if (isPlayerImmobile()) return toast("You are frozen solid! Cannot attack or move!");
    if (G.player.activeBioGun && !G.player.jailed && !G.player.inCar && !G.inInterior && G.posture === "stand" && G.player.shootCooldown === 0) {
      G.player.shootCooldown = 14;
      shootBioDart(G.player.activeBioGun);
      return;
    }
    if (G.soccerBall && !G.inInterior && !G.player.inCar) {
      const bdx = G.soccerBall.x - G.player.x, bdz = G.soccerBall.z - G.player.z;
      const bdist = Math.hypot(bdx, bdz);
      if (bdist < 4.8) {
        const len = Math.max(0.2, bdist);
        G.soccerBall.vx = (bdx / len) * 1.45; G.soccerBall.vz = (bdz / len) * 1.45; G.soccerBall.vy = 0.42;
        if (MP) MP.broadcastTurfBall(G.soccerBall, G.turfScore);
        playSFX("jump"); toast("POWER SHOT!"); return;
      }
    }
    if (G.player.jailed || G.player.inCar || G.inInterior || G.posture !== "stand" || G.player.shootCooldown > 0) return;
    const w = DATA.WEAPONS.find(x => x.id === G.player.activeWeapon) || DATA.WEAPONS[0];
    G.player.shootCooldown = w.cooldown;
    if (w.id === "fists") {
      G.player.punchTimer = 16;
      G.player.punchSide = 1 - (G.player.punchSide || 0);
      playSFX("jump");
      let punched = false;
      G.npcs.forEach(n => {
        if (n.koTimer > 0) return;
        const dist = Math.hypot(n.x - G.player.x, n.z - G.player.z);
        if (dist < Math.max(3.6, w.range)) {
          damageNpcGrounded(n, 38, "punch", G.player.x, G.player.z, 0.26);
          punched = true;
        }
      });
      if (punched) playSFX("crash");
      return;
    }
    G.player.recoilKick = w.explosive ? 1.0 : 0.62;
    // Scare ALL nearby citizens within 34m into immediate panic sprint away from gunfire!
    alertCitizensToGunshot(G.player.x, G.player.z, 34);
    playSFX(w.explosive ? "boom" : "shoot");
    if (G.fpsModel && G.fpsModel.userData.flash) { G.fpsModel.userData.flash.visible = true; setTimeout(() => { if (G.fpsModel) G.fpsModel.userData.flash.visible = false; }, 65); }
    if (G.playerMesh && G.playerMesh.userData.weaponMuzzleFlash) {
      const mf = G.playerMesh.userData.weaponMuzzleFlash;
      mf.visible = true; mf.rotation.z = Math.random() * 6;
      setTimeout(() => { mf.visible = false; }, 65);
    }
    if (G.player.scopeActive) {
      const sr = document.querySelector("#scopeOverlay .scope-ring");
      if (sr) { sr.classList.add("kick"); setTimeout(() => sr.classList.remove("kick"), 85); }
      G.camShake = Math.max(G.camShake, w.explosive ? 0.35 : 0.10);
    }
    const useCamAim = (G.player.scopeActive || G.player.camMode === 1);
    let yaw = useCamAim ? G.player.camYaw : (G.player.rotY + Math.PI);
    let dirX, dirY, dirZ, mx, my, mz;

    if (useCamAim) {
      // Exact Screen-Center Camera Ray (100% pixel-accurate to Scope Crosshair & FPS Aim!)
      const pitchAng = G.player.scopeActive ? (-G.player.camPitch * 0.58) : Math.atan2(-G.player.camPitch * 12, 20);
      const cosP = Math.cos(pitchAng);
      dirX = -Math.sin(yaw) * cosP;
      dirY = Math.sin(pitchAng);
      dirZ = -Math.cos(yaw) * cosP;
      if (!G.player.inCar) G.player.rotY = yaw + Math.PI;
      mx = G.camera.position.x + dirX * 0.85;
      my = G.camera.position.y + dirY * 0.85;
      mz = G.camera.position.z + dirZ * 0.85;
    } else {
      // 3rd-Person Tactical Aiming with Smart Forward Aim-Assist onto nearby Citizens & Cars!
      const camDirX = -Math.sin(G.player.camYaw), camDirZ = -Math.cos(G.player.camYaw);
      let bDirX = -Math.sin(yaw), bDirZ = -Math.cos(yaw);
      let aimTarget = null, bestSc = 9999;

      G.npcs.forEach(n => {
        if (!n.mesh || !n.mesh.visible || (n.koTimer || 0) > 0) return;
        const dx = n.x - G.player.x, dz = n.z - G.player.z, d = Math.hypot(dx, dz);
        if (d < 0.8 || d > 70) return;
        const dot = Math.max((dx * bDirX + dz * bDirZ) / d, (dx * camDirX + dz * camDirZ) / d);
        if (dot > 0.70) {
          const sc = d * (1.22 - dot);
          if (sc < bestSc) { bestSc = sc; aimTarget = { x: n.x, y: (n.y || 0) + 2.05, z: n.z }; }
        }
      });
      if (!aimTarget) {
        const vehPools = [...(G.traffic || []), ...(G.streetCars || []).filter(s => !s.stolen), ...(G.cityBuses || [])];
        vehPools.forEach(v => {
          if (!v.mesh || !v.mesh.visible || v.destroyed) return;
          const dx = v.x - G.player.x, dz = v.z - G.player.z, d = Math.hypot(dx, dz);
          if (d < 1.2 || d > 72) return;
          const dot = Math.max((dx * bDirX + dz * bDirZ) / d, (dx * camDirX + dz * camDirZ) / d);
          if (dot > 0.72) {
            const sc = d * (1.25 - dot);
            if (sc < bestSc) { bestSc = sc; aimTarget = { x: v.x, y: (v.y || 0.2) + 1.25, z: v.z }; }
          }
        });
      }

      const rX = Math.cos(yaw), rZ = -Math.sin(yaw);
      mx = G.player.x + bDirX * 1.35 + rX * 0.56;
      my = G.player.y + 2.38;
      mz = G.player.z + bDirZ * 1.35 + rZ * 0.56;
      if (aimTarget) {
        const tdx = aimTarget.x - mx, tdy = aimTarget.y - my, tdz = aimTarget.z - mz;
        const tlen = Math.max(0.3, Math.hypot(tdx, tdy, tdz));
        dirX = tdx / tlen; dirY = tdy / tlen; dirZ = tdz / tlen;
        G.player.rotY = Math.atan2(dirX, dirZ);
      } else {
        dirX = bDirX; dirY = -0.01; dirZ = bDirZ;
      }
    }

    const tMesh = new THREE.Mesh(
      new THREE.BoxGeometry(w.explosive ? 0.38 : 0.13, w.explosive ? 0.38 : 0.13, w.explosive ? 1.45 : 2.3),
      new THREE.MeshBasicMaterial({ color: w.explosive ? 0xef4444 : 0xfde047 })
    );
    tMesh.position.set(mx, my, mz); tMesh.rotation.y = Math.atan2(dirX, dirZ);
    G.exteriorGroup.add(tMesh);
    G.tracers.push({ mesh: tMesh, x: mx, y: my, z: mz, vx: dirX * 4.2, vy: dirY * 4.2, vz: dirZ * 4.2, life: 32, weapon: w });
  };

  function alertCitizensToGunshot(gx, gz, radius = 34) {
    G.npcs.forEach(n => {
      if (!n || (n.koTimer || 0) > 0 || n.carriedByPlayer) return;
      const ns = n.animalForm ? BIO.getSerum(n.animalForm) : null;
      if (ns && ns.immobile) return;
      const dist = Math.hypot(n.x - gx, n.z - gz);
      if (dist < radius) {
        n.static = false;
        n.hostile = false;
        n.handsUp = false;
        n.fleeTimer = 300 + Math.floor(Math.random() * 120);
        n.fleeFromX = gx;
        n.fleeFromZ = gz;
      }
    });
  }

  function spawnHitDustBurst(x, y, z, crimson = true) {
    const geo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: (crimson && i < 4) ? 0xdc2626 : 0xcbd5e1 }));
      m.position.set(x, y + 0.65, z); G.exteriorGroup.add(m);
      G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.24, vy: 0.06 + Math.random() * 0.14, vz: (Math.random() - 0.5) * 0.24, life: 16, shrink: true });
    }
  }


  function spawnHeadshotShatterBurst(x, y, z) {
    // Dramatic Head-Pop / Shatter Visual Effect (crimson mist + dark fragments + bright impact spark!)
    const g1 = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    const g2 = new THREE.DodecahedronGeometry(0.18, 0);
    for (let i = 0; i < 16; i++) {
      const col = i < 10 ? 0xdc2626 : (i < 13 ? 0x7f1d1d : 0xfde047);
      const m = new THREE.Mesh(i % 2 === 0 ? g1 : g2, new THREE.MeshBasicMaterial({ color: col }));
      m.position.set(x, y, z); G.exteriorGroup.add(m);
      G.particles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 0.48,
        vy: 0.14 + Math.random() * 0.34,
        vz: (Math.random() - 0.5) * 0.48,
        life: 24 + Math.floor(Math.random() * 12),
        shrink: true
      });
    }
  }

  function triggerNpcHeadshotKill(npc, srcX, srcZ) {
    if (!npc || (npc.koTimer || 0) > 0) return;
    const dx = npc.x - srcX, dz = npc.z - srcZ, len = Math.max(0.35, Math.hypot(dx, dz));
    const nx = dx / len, nz = dz / len;
    const gy = getExteriorGroundY(npc.x, npc.z);

    // Pop / shatter the NPC's 3D head mesh cleanly!
    const headGrp = npc.mesh && npc.mesh.userData && npc.mesh.userData.parts && npc.mesh.userData.parts.headGroup;
    if (headGrp) { headGrp.visible = false; npc.headPopped = true; }
    spawnHeadshotShatterBurst(npc.x, gy + 2.95, npc.z);

    npc.hp = 0;
    npc.hostile = false;
    npc.staggerTimer = 0;
    npc.slideVx = nx * 0.22;
    npc.slideVz = nz * 0.22;
    npc.fallYaw = Math.atan2(nx, nz);
    npc.twitchTimer = 26; // Quick dramatic head-shatter twitch/convulsion collapse!
    npc.koFallProgress = 0;
    npc.koTimer = 380;
    npc.y = gy + 0.20;

    playSFX("crash");
    setTimeout(() => playSFX("splash"), 45);
    spawnCashFountain(npc.x, npc.z, 4);
    addWanted(1, "Headshot");
    toast("HEADSHOT!! Instant Kill!");
  }

  function getGunVehicleDamage(weapon) {
    if (!weapon) return 10;
    if (weapon.explosive || weapon.id === "rpg") return 140; // RPG-7: 1-shot instant explosion!
    if (weapon.id === "ak47") return 22;                    // AK-47: ~5 shots to blow up a car!
    if (weapon.id === "pistol") return 12;                  // Pistol: ~8-9 shots to blow up a car!
    return Math.max(10, Math.round((weapon.force || 1.2) * 10));
  }

  function damageWorldVehicle(v, kind, dmg, hitX, hitY, hitZ, weapon) {
    if (!v || v.destroyed) return;
    const isBus = !!(v.spec && v.spec.bus);
    const isHeavy = !!(v.spec && (v.spec.monster || v.spec.shape === "cybertruck" || v.spec.shape === "gwagon"));
    if (typeof v.hp !== "number") v.hp = isBus ? 180 : isHeavy ? 150 : 100;

    v.hp = Math.max(0, v.hp - dmg);
    spawnImpactSparks(hitX, hitY, hitZ);
    playSFX("crash");
    // Subtle realistic bullet impact jolt on the car!
    if (v.mesh) {
      v.mesh.rotation.z = (Math.random() - 0.5) * 0.09;
      setTimeout(() => { if (v.mesh && !(v.kTimer > 0)) v.mesh.rotation.z = 0; }, 90);
    }

    if (v.hp <= 0 || (weapon && weapon.explosive)) {
      v.destroyed = true;
      v.hp = 0;
      v.fireTimer = 0;
      const vx = v.x !== undefined ? v.x : (v.data ? v.data.x : hitX);
      const vz = v.z !== undefined ? v.z : (v.data ? v.data.z : hitZ);
      const vy = getExteriorGroundY(vx, vz);
      triggerCarExplosion(vx, vy, vz, false);
      addWanted(1, "Vehicle Destroyed");
      if (kind === "traffic") {
        v.kTimer = 0; v.hp = 100; v.destroyed = false; v.fireTimer = 0;
        v.x = -500 + Math.random() * 100;
        if (v.mesh) v.mesh.position.set(v.x, 0.17, v.z);
      } else if (kind === "street") {
        v.stolen = true;
        if (v.mesh) v.mesh.visible = false;
      } else if (kind === "parked" && v.data) {
        G.player.parkedVehicles = (G.player.parkedVehicles || []).filter(p => p.id !== v.data.id);
        rebuildParkedVehicles3D();
      } else if (kind === "bus") {
        v.hp = 180; v.destroyed = false; v.fireTimer = 0; v.x = -410;
      }
    } else if (v.hp <= 18 && !v.fireTimer) {
      v.fireTimer = 115; // Burns fiercely for ~2 seconds then EXPLODES!
      playSFX("boom");
    }
  }

  function damageNpcGrounded(npc, dmg, mode, srcX, srcZ, pushSpd = 0.25) {
    if (!npc || npc.koTimer > 0) return;
    if (typeof npc.hp !== "number") npc.hp = 100;
    const dx = npc.x - srcX, dz = npc.z - srcZ, len = Math.max(0.35, Math.hypot(dx, dz));
    const nx = dx / len, nz = dz / len;
    const gy = getExteriorGroundY(npc.x, npc.z);
    npc.hp = Math.max(0, npc.hp - dmg);
    spawnHitDustBurst(npc.x, gy, npc.z, true);

    if (mode === "car") {
      npc.hp = 0;
      const carDirX = Math.sin(G.player.rotY), carDirZ = Math.cos(G.player.rotY);
      const sideSign = ((nx * (-carDirZ) + nz * carDirX) >= 0) ? 1 : -1;
      const slideSpd = Math.min(0.42, Math.abs(G.player.speed) * 0.36);
      npc.slideVx = carDirX * slideSpd + (-carDirZ) * sideSign * 0.18;
      npc.slideVz = carDirZ * slideSpd + (carDirX) * sideSign * 0.18;
      npc.fallYaw = Math.atan2(carDirX, carDirZ);
      npc.koFallProgress = 0;
      npc.koTimer = 360;
      npc.staggerTimer = 0;
      npc.y = gy + 0.22;
      playSFX("crash");
      spawnCashFountain(npc.x, npc.z, 3);
      addWanted(1, "Hit & Run");
      return;
    }

    if (npc.hp <= 0) {
      npc.slideVx = nx * Math.min(0.35, pushSpd);
      npc.slideVz = nz * Math.min(0.35, pushSpd);
      npc.fallYaw = Math.atan2(nx, nz);
      npc.koFallProgress = 0;
      npc.koTimer = 340;
      npc.staggerTimer = 0;
      npc.y = gy + 0.22;
      spawnCashFountain(npc.x, npc.z, 3);
      addWanted(1, mode === "explosion" ? "RPG Blast" : "Street Combat");
    } else {
      npc.staggerTimer = 20;
      npc.slideVx = nx * Math.min(0.24, pushSpd);
      npc.slideVz = nz * Math.min(0.24, pushSpd);
      npc.fallYaw = Math.atan2(-nx, -nz);
      const ns = npc.animalForm ? BIO.getSerum(npc.animalForm) : null;
      if (!ns || !ns.immobile) {
        npc.static = false;
        if (mode === "punch") {
          // Bare-fist punch -> Citizen gets angry and fights back with fists!
          npc.hostile = true;
          npc.fleeTimer = 0;
          npc.handsUp = false;
          npc.attackCooldown = 28;
          npc.punchAnim = 0;
        } else {
          // Shot by a gun and survived -> Citizen panics & immediately runs away!
          npc.hostile = false;
          npc.handsUp = false;
          npc.fleeTimer = 360;
          npc.fleeFromX = srcX;
          npc.fleeFromZ = srcZ;
        }
      }
    }
  }

  function launchRagdoll(npc, force) {
    damageNpcGrounded(npc, force >= 2.5 ? 100 : 52, force >= 2.5 ? "explosion" : "gun", G.player.x, G.player.z, Math.min(0.36, force * 0.15));
  }
  function spawnCashFountain(x, z, count = 4) {
    const geo = new THREE.BoxGeometry(0.9, 0.25, 0.5), mat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    for (let i = 0; i < count; i++) { const m = new THREE.Mesh(geo, mat); m.position.set(x, 1.8, z); G.exteriorGroup.add(m); G.cashDrops.push({ mesh: m, x, y: 1.8, z, vx: (Math.random() - 0.5) * 0.35, vy: 0.3 + Math.random() * 0.2, vz: (Math.random() - 0.5) * 0.35, val: 250 }); }
  }
  function spawnExplosion(x, y, z) {
    playSFX("boom"); const geo = new THREE.DodecahedronGeometry(1.4, 0);
    for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf97316 : 0xfde047 })); m.position.set(x, y + 1, z); G.exteriorGroup.add(m); G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.9, vy: Math.random() * 0.7, vz: (Math.random() - 0.5) * 0.9, life: 36, shrink: true }); }
    G.npcs.forEach(n => { if (Math.hypot(n.x - x, n.z - z) < 20) damageNpcGrounded(n, 100, "explosion", x, z, 0.34); });
    const pBlastD = Math.hypot(G.player.x - x, G.player.z - z);
    if (pBlastD < 14) damagePlayer(Math.round(48 * (1 - pBlastD / 15)), "Caught in Explosion");
    addWanted(2, "RPG Explosion");
  }
  function spawnImpactSparks(x, y, z) {
    const geo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfef08a : 0xf97316 }));
      m.position.set(x, y + 1.1, z); G.exteriorGroup.add(m);
      G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.55, vy: 0.18 + Math.random() * 0.32, vz: (Math.random() - 0.5) * 0.55, life: 18, shrink: true });
    }
  }

  function gatherDynamicCircles(passUnderFullVeh = false) {
    const out = G.staticCircles.slice();
    if (G.attractionCircles && G.attractionCircles.length) {
      for (let i = 0; i < G.attractionCircles.length; i++) out.push(G.attractionCircles[i]);
    }
    if (G.chunkMgr && G.chunkMgr.getActiveColliders) {
      const cc = G.chunkMgr.getActiveColliders();
      for (let i = 0; i < cc.length; i++) out.push(cc[i]);
    }
    // Block normal-sized players from walking into the tiny Ant-Size Mysterious Tree Hollow!
    if (!passUnderFullVeh && G.regionId !== "miniworld" && G.regionId !== "moon") {
      const allHT = (G.mysteriousTrees || []).concat(G.regionId === "xyrox" ? (G.customMysteriousTrees || []) : []);
      for (let i = 0; i < allHT.length; i++) {
        out.push({ x: allHT[i].x, z: allHT[i].z + 0.35, r: 1.85, topY: 10 });
      }
    }
    // v41.0 Ant-Size Players & Tiny Ant-Sized Cars can glide/drive smoothly RIGHT UNDERNEATH full-sized cars, traffic & buses!
    for (let i = 0; i < G.parkedMeshes.length; i++) {
      const pm = G.parkedMeshes[i];
      const isTinyObj = ((pm.tinyScale || pm.data.tinyScale || 1) < 0.5);
      if (passUnderFullVeh && !isTinyObj) continue;
      const scF = isTinyObj ? 0.22 : 1.0;
      out.push({ x: pm.data.x, z: pm.data.z, r: (pm.spec.bike ? 1.05 : 2.1) * scF, topY: 2.6 * scF });
    }
    for (let i = 0; i < G.streetCars.length; i++) {
      const sc = G.streetCars[i];
      const isTinyObj = ((sc.tinyScale || 1) < 0.5);
      if (passUnderFullVeh && !isTinyObj) continue;
      const scF = isTinyObj ? 0.22 : 1.0;
      if (!sc.stolen) out.push({ x: sc.x, z: sc.z, r: (sc.spec.bike ? 1.05 : sc.spec.bus ? 3.0 : 2.1) * scF, topY: 3.2 * scF });
    }
    for (let i = 0; i < G.cityBuses.length; i++) {
      const cb = G.cityBuses[i];
      if (cb.beingHijacked || (cb.respawnCooldown || 0) > 0) continue;
      const isTinyObj = ((cb.tinyScale || 1) < 0.5);
      if (passUnderFullVeh && !isTinyObj) continue;
      const scF = isTinyObj ? 0.22 : 1.0;
      out.push({ x: cb.x, z: cb.z, r: 3.1 * scF, topY: 3.6 * scF });
    }
    for (let i = 0; i < G.traffic.length; i++) {
      const t = G.traffic[i];
      if (t.kTimer > 0 || t.beingHijacked || (t.respawnCooldown || 0) > 0) continue;
      const isTinyObj = ((t.tinyScale || 1) < 0.5);
      if (passUnderFullVeh && !isTinyObj) continue;
      const scF = isTinyObj ? 0.22 : 1.0;
      out.push({ x: t.x, z: t.z, r: 2.15 * scF, topY: 2.6 * scF, isTraffic: true });
    }
    if (!passUnderFullVeh) {
      for (let i = 0; i < G.policeCars.length; i++) {
        const pc = G.policeCars[i];
        if (pc.active) out.push({ x: pc.x, z: pc.z, r: 2.15, topY: 2.6 });
      }
    }
    return out;
  }

  function spawnDriftSmoke(x, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.52 }));
    m.position.set(x, 0.5, z); G.exteriorGroup.add(m); G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.08, vy: 0.06, vz: (Math.random() - 0.5) * 0.08, life: 22, shrink: true });
  }

  // ---------------- v41.0 FUTURISTIC MENU, WARDROBE STUDIO, PRO NAVIGATION & SETTINGS ----------------
  let activeWardrobeCat = "outfit";

  function getActiveNavTheme() {
    return WR ? WR.getNavStyle(G.prefs.navStyle || "cyber") : {
      id: "cyber", name: "CYBER HOLOGRAM", routeHex: 0x00e5ff, edgeHex: 0xbae6fd, routeCss: "#00e5ff",
      glowCss: "rgba(0,229,255,0.55)", beaconHex: 0x38bdf8, radarBg: "#061022",
      radarRoad: "rgba(56,189,248,0.42)", radarBorder: "#38bdf8", playerFill: "#facc15",
      badgeBg: "linear-gradient(135deg, rgba(6,18,38,0.92), rgba(12,42,74,0.88))", accentCss: "#38bdf8"
    };
  }

  function applyNavStyleVisuals() {
    const nav = getActiveNavTheme();
    const mw = document.querySelector(".minimap-wrap");
    if (mw) {
      mw.style.borderColor = nav.radarBorder;
      mw.style.boxShadow = `0 8px 26px rgba(0,0,0,0.55), 0 0 18px ${nav.glowCss}`;
    }
    const mt = document.getElementById("minimapTag");
    if (mt) {
      mt.textContent = (G.prefs.minimapRotate !== false) ? "3D RADAR" : "NORTH MAP";
      mt.style.color = nav.accentCss;
    }
    const nb = document.getElementById("navBannerHud");
    if (nb) {
      nb.style.background = nav.badgeBg;
      nb.style.borderColor = nav.radarBorder;
      nb.style.boxShadow = `0 8px 28px rgba(0,0,0,0.52), 0 0 18px ${nav.glowCss}`;
    }
    const na = document.getElementById("navBannerArrow");
    if (na) {
      na.style.borderColor = nav.accentCss;
      na.style.color = nav.accentCss;
    }
    document.querySelectorAll(".nav-style-pill[data-navstyle]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.navstyle === nav.id);
    });
    const rmBtn = document.getElementById("radarModeBtn");
    if (rmBtn) rmBtn.textContent = (G.prefs.minimapRotate !== false) ? "RADAR: ROTATE" : "RADAR: NORTH-UP";
  }

  window.setNavigationStyle = function(styleId) {
    G.prefs.navStyle = styleId || "cyber";
    window.XyroxSync.saveLocalPrefs(G.prefs);
    applyNavStyleVisuals();
    if (G.waypoint) {
      const wx = G.waypoint.x, wz = G.waypoint.z, wLbl = G.waypoint.label || "GPS Target";
      setGPSWaypoint(wx, wz, wLbl);
    }
    drawBigInteractiveMap();
    const nav = getActiveNavTheme();
    toast(`Navigation Style: ${nav.name}`);
  };

  window.toggleMinimapRotate = function() {
    G.prefs.minimapRotate = (G.prefs.minimapRotate === false);
    window.XyroxSync.saveLocalPrefs(G.prefs);
    applyNavStyleVisuals();
    toast(G.prefs.minimapRotate ? "Minimap: Heading-Up Rotating Radar" : "Minimap: Classic North-Up");
  };

  window.quickGpsPOI = function(key) {
    const reg = getRegion();
    let tx = null, tz = null, label = "Destination";
    if (key === "home") {
      const hs = G.player.isVIP ? reg.vipHomeSpot : reg.publicHomeSpot;
      if (hs) { tx = hs.x; tz = hs.z + 18; label = "Your House"; }
    } else if (key === "space") {
      const b = reg.buildings.find(x => x.type === "space_center");
      if (b) { tx = b.x; tz = b.z + 32; label = b.name; }
    } else if (key === "airport") {
      const b = reg.buildings.find(x => x.type === "airport");
      if (b) { tx = b.x; tz = b.z + 24; label = b.name; }
    } else if (key === "labs") {
      const b = reg.buildings.find(x => x.type === "hq_labs");
      if (b) { tx = b.x; tz = b.z + 18; label = b.name; }
    } else if (key === "zoo") {
      if (reg.attractions && reg.attractions.zoo) { tx = reg.attractions.zoo.x; tz = reg.attractions.zoo.z + 36; label = reg.attractions.zoo.name; }
    } else if (key === "showroom") {
      const b = reg.buildings.find(x => x.type === "car_shop");
      if (b) { tx = b.x; tz = b.z + 22; label = b.name; }
    } else if (key === "turf") {
      if (reg.attractions && reg.attractions.turf) { tx = reg.attractions.turf.x; tz = reg.attractions.turf.z + 28; label = reg.attractions.turf.name; }
    }
    if (tx === null) { toast("Not available in this region!"); return; }
    setGPSWaypoint(tx, tz, label);
    drawBigInteractiveMap();
    toast(`GPS Route Set: ${label}`);
  };

  window.toggleGTAMenu = function(defaultTab = "map") {
    const modal = document.getElementById("gtaMenuModal");
    if (modal.style.display === "flex") {
      modal.style.display = "none";
      G.paused = false;
      if (WR) WR.stopPreviewLoop();
      return;
    }
    G.paused = true;
    modal.style.display = "flex";
    switchGTATab(defaultTab);
  };

  window.switchGTATab = function(tabName) {
    document.querySelectorAll(".gta-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".gta-pane").forEach(p => p.classList.toggle("active", p.id === "pane_" + tabName));
    if (tabName === "character") {
      renderWardrobeUI();
      if (WR) {
        WR.updatePreviewCharacter(G.player.gender, G.player.custom, G.player.glasses, G.player.isVIP);
        WR.startPreviewLoop();
      }
    } else {
      if (WR) WR.stopPreviewLoop();
    }
    if (tabName === "map") { applyNavStyleVisuals(); drawBigInteractiveMap(); }
    if (tabName === "settings") populateSettingsUI();
    if (tabName === "garage") populateGarageUI();
    if (tabName === "stats") populateStatsUI();
  };

  // ---------------- MENU BAR CHARACTER WARDROBE CONTROLLER ----------------
  function ensurePlayerCustom() {
    if (!WR) return null;
    G.player.custom = WR.normalizeCustomization(G.player.custom, G.player.gender, G.player.outfitColor, G.player.isVIP);
    return G.player.custom;
  }

  window.setWardrobeGender = function(g) {
    G.player.gender = (g === "female") ? "female" : "male";
    if (WR) {
      G.player.custom = WR.normalizeCustomization(G.player.custom, G.player.gender, G.player.outfitColor, G.player.isVIP);
      G.player.outfitColor = G.player.custom.outfitColor;
    }
    rebuildPlayerCharacterMesh();
    renderWardrobeUI();
    if (WR) WR.updatePreviewCharacter(G.player.gender, G.player.custom, G.player.glasses, G.player.isVIP);
    syncPlayerToWorld();
    toast(`Collection: ${G.player.gender.toUpperCase()}`);
  };

  window.switchWardrobeCat = function(cat) {
    activeWardrobeCat = cat || "outfit";
    if (WR) {
      if (cat === "hair" || cat === "glasses") setWardrobeCam("face");
      else if (cat === "shoes") setWardrobeCam("shoes");
      else if (cat === "watch") setWardrobeCam("watch");
      else setWardrobeCam("full");
    }
    renderWardrobeUI();
  };

  window.setWardrobeCam = function(preset) {
    document.querySelectorAll(".w-cam-btn").forEach(b => b.classList.toggle("active", b.dataset.wcam === preset));
    if (WR) WR.setPreviewCamera(preset);
  };

  window.selectWardrobeItem = function(field, id) {
    const c = ensurePlayerCustom(); if (!c) return;
    if (field === "glasses") {
      G.player.glasses = id;
      updateFPSGlassesOverlay();
    } else {
      c[field] = id;
    }
    rebuildPlayerCharacterMesh();
    renderWardrobeUI();
    if (WR) WR.updatePreviewCharacter(G.player.gender, G.player.custom, G.player.glasses, G.player.isVIP);
    syncPlayerToWorld();
  };

  window.selectWardrobeColor = function(field, hex) {
    const c = ensurePlayerCustom(); if (!c) return;
    c[field] = hex;
    if (field === "outfitColor") G.player.outfitColor = hex;
    rebuildPlayerCharacterMesh();
    renderWardrobeUI();
    if (WR) WR.updatePreviewCharacter(G.player.gender, G.player.custom, G.player.glasses, G.player.isVIP);
    syncPlayerToWorld();
  };

  window.randomizeWardrobeLook = function() {
    if (!WR) return;
    const g = G.player.gender || "male";
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    G.player.custom = {
      outfit: pick(WR.OUTFITS[g]).id,
      hair: pick(WR.HAIRS[g]).id,
      shoes: pick(WR.SHOES[g]).id,
      watch: pick(WR.WATCHES[g]).id,
      outfitColor: pick(WR.PALETTES.outfit),
      pantsColor: pick(WR.PALETTES.pants),
      hairColor: pick(WR.PALETTES.hair),
      shoeColor: pick(WR.PALETTES.shoe),
      skinTone: pick(WR.PALETTES.skin)
    };
    G.player.outfitColor = G.player.custom.outfitColor;
    rebuildPlayerCharacterMesh();
    renderWardrobeUI();
    WR.updatePreviewCharacter(G.player.gender, G.player.custom, G.player.glasses, G.player.isVIP);
    syncPlayerToWorld();
    toast("New Stylized Look Applied!");
  };

  window.saveAndCloseWardrobe = function() {
    syncPlayerToWorld();
    toggleGTAMenu();
    toast("Character Style Saved & Synced Live!");
  };

  function renderWardrobeUI() {
    if (!WR) return;
    const g = G.player.gender || "male";
    const c = ensurePlayerCustom();
    const mBtn = document.getElementById("wGenMale");
    const fBtn = document.getElementById("wGenFemale");
    if (mBtn) mBtn.classList.toggle("active", g === "male");
    if (fBtn) fBtn.classList.toggle("active", g === "female");
    document.querySelectorAll(".w-subtab").forEach(b => b.classList.toggle("active", b.dataset.wcat === activeWardrobeCat));

    const grid = document.getElementById("wardrobeGrid");
    if (!grid) return;

    let html = "";
    if (activeWardrobeCat === "outfit") {
      html += WR.OUTFITS[g].map(o => `
        <div class="wardrobe-card ${c.outfit === o.id ? 'active' : ''}" onclick="selectWardrobeItem('outfit','${o.id}')">
          <span class="w-tag">${o.tag}</span>
          <h4>${o.name}</h4>
          <p>${o.desc}</p>
        </div>`).join("");
      html += `<div class="wardrobe-color-section"><h5>Outfit / Hoodie / Dress Color</h5><div class="swatch-row">${
        WR.PALETTES.outfit.map(hex => `<div class="swatch-dot ${c.outfitColor === hex ? 'active' : ''}" style="background:${hex};" onclick="selectWardrobeColor('outfitColor','${hex}')"></div>`).join("")
      }</div></div>`;
    } else if (activeWardrobeCat === "hair") {
      html += WR.HAIRS[g].map(h => `
        <div class="wardrobe-card ${c.hair === h.id ? 'active' : ''}" onclick="selectWardrobeItem('hair','${h.id}')">
          <span class="w-tag">${h.tag}</span>
          <h4>${h.name}</h4>
        </div>`).join("");
      html += `<div class="wardrobe-color-section"><h5>Hair Color</h5><div class="swatch-row">${
        WR.PALETTES.hair.map(hex => `<div class="swatch-dot ${c.hairColor === hex ? 'active' : ''}" style="background:${hex};" onclick="selectWardrobeColor('hairColor','${hex}')"></div>`).join("")
      }</div></div>`;
    } else if (activeWardrobeCat === "shoes") {
      html += WR.SHOES[g].map(s => `
        <div class="wardrobe-card ${c.shoes === s.id ? 'active' : ''}" onclick="selectWardrobeItem('shoes','${s.id}')">
          <span class="w-tag">${s.tag}</span>
          <h4>${s.name}</h4>
        </div>`).join("");
      html += `<div class="wardrobe-color-section"><h5>Shoe Color</h5><div class="swatch-row">${
        WR.PALETTES.shoe.map(hex => `<div class="swatch-dot ${c.shoeColor === hex ? 'active' : ''}" style="background:${hex};" onclick="selectWardrobeColor('shoeColor','${hex}')"></div>`).join("")
      }</div></div>`;
    } else if (activeWardrobeCat === "watch") {
      html += WR.WATCHES[g].map(w => `
        <div class="wardrobe-card ${c.watch === w.id ? 'active' : ''}" onclick="selectWardrobeItem('watch','${w.id}')">
          <span class="w-tag">${w.tag}</span>
          <h4>${w.name}</h4>
        </div>`).join("");
    } else if (activeWardrobeCat === "glasses") {
      html += (DATA.GLASSES || []).map(gl => `
        <div class="wardrobe-card ${G.player.glasses === gl.id ? 'active' : ''}" onclick="selectWardrobeItem('glasses','${gl.id}')">
          <span class="w-tag">EYEWEAR</span>
          <h4>${gl.name}</h4>
          <p>${gl.desc}</p>
        </div>`).join("");
    } else if (activeWardrobeCat === "colors") {
      const blocks = [
        { title: "Skin Tone", field: "skinTone", list: WR.PALETTES.skin },
        { title: "Outfit / Hoodie / Dress Color", field: "outfitColor", list: WR.PALETTES.outfit },
        { title: "Pants / Skirt Color", field: "pantsColor", list: WR.PALETTES.pants },
        { title: "Hair Color", field: "hairColor", list: WR.PALETTES.hair },
        { title: "Shoe Color", field: "shoeColor", list: WR.PALETTES.shoe }
      ];
      html = blocks.map(b => `
        <div class="wardrobe-color-section">
          <h5>${b.title}</h5>
          <div class="swatch-row">${b.list.map(hex => `<div class="swatch-dot ${c[b.field] === hex ? 'active' : ''}" style="background:${hex};" onclick="selectWardrobeColor('${b.field}','${hex}')"></div>`).join("")}</div>
        </div>`).join("");
    }
    grid.innerHTML = html;

    const sum = document.getElementById("wardrobeSummary");
    if (sum) {
      const oObj = WR.OUTFITS[g].find(x => x.id === c.outfit);
      const hObj = WR.HAIRS[g].find(x => x.id === c.hair);
      const sObj = WR.SHOES[g].find(x => x.id === c.shoes);
      sum.textContent = `${g.toUpperCase()} • ${oObj ? oObj.name : c.outfit} • ${hObj ? hObj.name : c.hair} • ${sObj ? sObj.name : c.shoes}`;
    }
  }

  // ---------------- UNIVERSAL 3D ROAD-SNAPPED GPS NAVIGATION ENGINE ----------------
  function clearNavRoadPath() {
    if (G.navRouteGroup) {
      while (G.navRouteGroup.children.length) G.navRouteGroup.remove(G.navRouteGroup.children[0]);
    }
    G.navRoutePts = [];
    G.navRouteChevrons = [];
  }

  function computeManhattanRoadPath(fromX, fromZ, toX, toZ) {
    const roads = getRegion().roadLines || [0];
    const nearestRoad = (v) => roads.reduce((best, r) => Math.abs(r - v) < Math.abs(best - v) ? r : best, roads[0]);
    const rStartX = nearestRoad(fromX), rStartZ = nearestRoad(fromZ);
    const rEndX = nearestRoad(toX), rEndZ = nearestRoad(toZ);
    const d1 = Math.abs(fromX - rStartX) + Math.abs(rEndZ - fromZ) + Math.abs(toX - rStartX) + Math.abs(toZ - rEndZ);
    const d2 = Math.abs(fromZ - rStartZ) + Math.abs(rEndX - fromX) + Math.abs(toZ - rStartZ) + Math.abs(toX - rEndX);
    const rawPts = (Math.hypot(toX - fromX, toZ - fromZ) < 28)
      ? [{ x: fromX, z: fromZ }, { x: toX, z: toZ }]
      : (d1 <= d2)
        ? [{ x: fromX, z: fromZ }, { x: rStartX, z: fromZ }, { x: rStartX, z: rEndZ }, { x: toX, z: rEndZ }, { x: toX, z: toZ }]
        : [{ x: fromX, z: fromZ }, { x: fromX, z: rStartZ }, { x: rEndX, z: rStartZ }, { x: rEndX, z: toZ }, { x: toX, z: toZ }];
    const pts = [rawPts[0]];
    for (let i = 1; i < rawPts.length; i++) {
      const prev = pts[pts.length - 1];
      if (Math.hypot(rawPts[i].x - prev.x, rawPts[i].z - prev.z) > 2.5) pts.push(rawPts[i]);
    }
    return pts;
  }

  function rebuildNavRoadPath(fromX, fromZ, toX, toZ) {
    clearNavRoadPath();
    if (!G.navRouteGroup) return;
    const nav = getActiveNavTheme();
    const pts = computeManhattanRoadPath(fromX, fromZ, toX, toZ);
    G.navRoutePts = pts;

    const coreMat = new THREE.MeshBasicMaterial({
      color: nav.routeHex, transparent: true, opacity: 0.68,
      polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5
    });
    const edgeMat = new THREE.MeshBasicMaterial({
      color: nav.edgeHex, transparent: true, opacity: 0.94,
      polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6
    });
    const arrowGeo = new THREE.ConeGeometry(1.15, 2.3, 3);
    arrowGeo.rotateX(Math.PI / 2);

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 1.5) continue;
      const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
      const ang = Math.atan2(dx, dz);

      const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.0, len + 2.0), coreMat);
      strip.rotation.x = -Math.PI / 2; strip.rotation.z = -ang;
      strip.position.set(mx, 0.27, mz);
      G.navRouteGroup.add(strip);

      const numArr = Math.max(1, Math.floor(len / 24));
      for (let k = 0; k < numArr; k++) {
        const frac = (k + 0.5) / numArr;
        const ch = new THREE.Mesh(arrowGeo, edgeMat);
        ch.position.set(a.x + dx * frac, 0.68, a.z + dz * frac);
        ch.rotation.y = ang;
        G.navRouteGroup.add(ch);
        G.navRouteChevrons.push({ mesh: ch, baseY: 0.68, phase: i * 1.2 + k * 0.75 });
      }
    }
  }

  function updateNavGPS(frameNum) {
    const nb = document.getElementById("navBannerHud");
    if (!G.waypoint || G.inInterior || G.taxiJob.active || G.space.active) {
      if (nb) nb.style.display = "none";
      if (G.navRouteGroup) G.navRouteGroup.visible = false;
      return;
    }
    if (G.navRouteGroup) G.navRouteGroup.visible = true;
    if (nb) nb.style.display = "flex";

    if (frameNum % 24 === 0 || G.navRoutePts.length === 0) {
      rebuildNavRoadPath(G.player.x, G.player.z, G.waypoint.x, G.waypoint.z);
    }
    for (let i = 0; i < G.navRouteChevrons.length; i++) {
      const ch = G.navRouteChevrons[i];
      ch.mesh.position.y = ch.baseY + Math.sin(frameNum * 0.16 + ch.phase) * 0.24;
    }
    if (G.waypoint.ring) {
      G.waypoint.ring.rotation.z += 0.045;
      const sc = 1.0 + Math.sin(frameNum * 0.10) * 0.14;
      G.waypoint.ring.scale.set(sc, sc, 1);
    }

    // Turn-by-turn vector toward next road turn (or direct destination)
    const nextPt = (G.navRoutePts.length >= 2 && Math.hypot(G.navRoutePts[1].x - G.player.x, G.navRoutePts[1].z - G.player.z) > 9)
      ? G.navRoutePts[1]
      : G.waypoint;
    const dx = nextPt.x - G.player.x, dz = nextPt.z - G.player.z;
    const totalDist = Math.round(Math.hypot(G.waypoint.x - G.player.x, G.waypoint.z - G.player.z));
    const targetAng = Math.atan2(dx, dz);
    const myHeading = G.player.inCar ? G.player.rotY : (G.player.camYaw + Math.PI);
    let diff = targetAng - myHeading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    const arrowEl = document.getElementById("navBannerArrow");
    const titleEl = document.getElementById("navBannerTitle");
    const subEl = document.getElementById("navBannerSub");
    if (arrowEl && titleEl && subEl) {
      arrowEl.style.transform = `rotate(${(-diff * 180 / Math.PI).toFixed(0)}deg)`;
      const dirTxt = Math.abs(diff) < 0.40 ? "GO STRAIGHT" : Math.abs(diff) > 2.5 ? "MAKE U-TURN" : (diff > 0 ? "TURN LEFT" : "TURN RIGHT");
      titleEl.textContent = `${(G.waypoint.label || "GPS WAYPOINT").toUpperCase()} • ${totalDist}m`;
      subEl.textContent = `${dirTxt} • ${getActiveNavTheme().name}`;
    }
  }

  function drawBigInteractiveMap() {
    const c = document.getElementById("bigMapCanvas"); if (!c) return;
    c.width = c.clientWidth || 720; c.height = c.clientHeight || 420;
    const x = c.getContext("2d"), W = c.width, H = c.height, reg = getRegion();
    const nav = getActiveNavTheme();
    const toX = wx => ((wx + WORLD_LIMIT) / (WORLD_LIMIT * 2)) * W;
    const toY = wz => ((wz + WORLD_LIMIT) / (WORLD_LIMIT * 2)) * H;

    // Deep atmospheric water/grid backdrop
    x.fillStyle = G.regionId === "hyper" ? "#07041c" : nav.radarBg;
    x.fillRect(0, 0, W, H);

    // Subtle holographic coordinate grid
    x.strokeStyle = "rgba(148,163,184,0.08)"; x.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 36) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke(); }
    for (let gy = 0; gy < H; gy += 36) { x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke(); }

    // Zones with sleek frosted outlines
    reg.zones.forEach(z => {
      const unlocked = G.player.isVIP || G.regionId === "hyper" || G.player.unlockedZones.includes(z.name);
      x.fillStyle = unlocked ? z.hex : "#1e293b"; x.globalAlpha = unlocked ? 0.34 : 0.72;
      const zx = toX(z.x - z.w / 2), zy = toY(z.z - z.d / 2), zw = (z.w / (WORLD_LIMIT * 2)) * W, zh = (z.d / (WORLD_LIMIT * 2)) * H;
      x.fillRect(zx, zy, zw, zh); x.globalAlpha = 1;
      x.strokeStyle = "rgba(255,255,255,0.22)"; x.lineWidth = 1; x.strokeRect(zx, zy, zw, zh);
      x.fillStyle = unlocked ? "#e2e8f0" : "#94a3b8"; x.font = "bold 9.5px sans-serif";
      x.fillText(unlocked ? z.name.toUpperCase() : `LOCKED ($${z.mapPrice})`, zx + 5, zy + 13);
    });

    // Crisp Dual-Tone City Road Network
    x.strokeStyle = "rgba(15, 23, 42, 0.92)"; x.lineWidth = 6;
    reg.roadLines.forEach(r => {
      x.beginPath(); x.moveTo(0, toY(r)); x.lineTo(W, toY(r)); x.stroke();
      x.beginPath(); x.moveTo(toX(r), 0); x.lineTo(toX(r), H); x.stroke();
    });
    x.strokeStyle = nav.radarRoad; x.lineWidth = 2;
    reg.roadLines.forEach(r => {
      x.beginPath(); x.moveTo(0, toY(r)); x.lineTo(W, toY(r)); x.stroke();
      x.beginPath(); x.moveTo(toX(r), 0); x.lineTo(toX(r), H); x.stroke();
    });

    if (reg.attractions) {
      Object.entries(reg.attractions).forEach(([k, a]) => {
        x.fillStyle = k === "turf" ? "#22c55e" : k === "zoo" ? "#84cc16" : "#ec4899";
        x.globalAlpha = 0.55;
        const ax = toX(a.x - a.w/2), ay = toY(a.z - a.d/2), aw = (a.w/(WORLD_LIMIT*2))*W, ah = (a.d/(WORLD_LIMIT*2))*H;
        x.fillRect(ax, ay, aw, ah); x.globalAlpha = 1;
        x.strokeStyle = "#fff"; x.lineWidth = 1; x.strokeRect(ax, ay, aw, ah);
        x.fillStyle = "#fef08a"; x.font = "bold 9px sans-serif"; x.fillText(k.toUpperCase(), ax + 3, ay + 10);
      });
    }
    (reg.busStops || []).forEach(bs => { x.fillStyle = "#38bdf8"; x.fillRect(toX(bs.x)-2.5, toY(bs.z)-2.5, 5, 5); });

    // Color-coded Landmark & Building POIs
    reg.buildings.forEach(b => {
      const bx = toX(b.x), by = toY(b.z);
      const isSpecial = (b.type === "airport" || b.type === "space_center" || b.type === "hq_labs" || b.type === "car_shop");
      x.fillStyle = b.type === "airport" ? "#38bdf8" : b.type === "space_center" ? "#f97316" : b.type === "hq_labs" ? "#22c55e" : b.type === "car_shop" ? "#ef4444" : "#0f172a";
      x.beginPath(); x.arc(bx, by, isSpecial ? 6.5 : 4, 0, Math.PI * 2); x.fill();
      x.strokeStyle = isSpecial ? "#fff" : "#facc15"; x.lineWidth = 1.5; x.stroke();
      if (isSpecial) {
        x.fillStyle = "#f8fafc"; x.font = "bold 9px sans-serif";
        const tag = b.type === "airport" ? "AIRPORT" : b.type === "space_center" ? "SPACE" : b.type === "hq_labs" ? "HQ LABS" : "SHOWROOM";
        x.fillText(tag, bx + 8, by + 3);
      }
    });

    (G.player.parkedVehicles || []).forEach(pv => {
      if ((pv.region || "xyrox") !== G.regionId) return;
      x.fillStyle = "#38bdf8"; x.fillRect(toX(pv.x) - 3.5, toY(pv.z) - 3.5, 7, 7);
    });

    // Glowing Universal GPS Road Route on Big Map!
    if (G.waypoint) {
      const px0 = G.inInterior ? G.exteriorSavedPos.x : G.player.x;
      const pz0 = G.inInterior ? G.exteriorSavedPos.z : G.player.z;
      const pts = (G.navRoutePts && G.navRoutePts.length > 1) ? G.navRoutePts : computeManhattanRoadPath(px0, pz0, G.waypoint.x, G.waypoint.z);
      if (pts.length > 1) {
        x.save();
        x.strokeStyle = nav.routeCss; x.shadowColor = nav.routeCss; x.shadowBlur = 12;
        x.lineWidth = 4.5; x.lineCap = "round"; x.lineJoin = "round";
        x.beginPath(); x.moveTo(toX(pts[0].x), toY(pts[0].z));
        for (let i = 1; i < pts.length; i++) x.lineTo(toX(pts[i].x), toY(pts[i].z));
        x.stroke();
        x.restore();
      }
      const wx = toX(G.waypoint.x), wy = toY(G.waypoint.z);
      x.strokeStyle = nav.routeCss; x.lineWidth = 3;
      x.beginPath(); x.arc(wx, wy, 10, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.arc(wx, wy, 4.5, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill();
      if (G.waypoint.label) {
        x.fillStyle = nav.routeCss; x.font = "bold 10.5px sans-serif";
        x.fillText(G.waypoint.label.toUpperCase(), wx + 13, wy + 4);
      }
    }

    if (G.taxiJob.active && G.taxiRoutePts.length > 1) {
      x.strokeStyle = "#22c55e"; x.lineWidth = 4.5; x.lineCap = "round"; x.lineJoin = "round";
      x.beginPath(); x.moveTo(toX(G.taxiRoutePts[0].x), toY(G.taxiRoutePts[0].z));
      for (let i = 1; i < G.taxiRoutePts.length; i++) x.lineTo(toX(G.taxiRoutePts[i].x), toY(G.taxiRoutePts[i].z));
      x.stroke();
    }
    if (G.taxiJob.active && (G.taxiJob.pickup || G.taxiJob.dropoff)) {
      const tt = G.taxiJob.stage === "pickup" ? G.taxiJob.pickup : G.taxiJob.dropoff;
      if (tt) {
        x.strokeStyle = G.taxiJob.stage === "pickup" ? "#facc15" : "#22c55e"; x.lineWidth = 3.5;
        x.beginPath(); x.arc(toX(tt.x), toY(tt.z), 11, 0, Math.PI * 2); x.stroke();
        x.fillStyle = "#facc15"; x.font = "bold 11px sans-serif";
        x.fillText(G.taxiJob.stage === "pickup" ? "WAITING: " + G.taxiJob.passengerName : "TAXI DROP-OFF", toX(tt.x) + 12, toY(tt.z) + 4);
      }
    }

    // Players (Directional Arrow for Local Player + Neon Dots for Friends!)
    Object.values(G.worldState.players || {}).forEach(p => {
      if ((p.region || "xyrox") !== G.regionId) return;
      const px = toX(p.x || 0), py = toY(p.z || 0);
      if (p.name === G.player.name) {
        const heading = G.player.inCar ? G.player.rotY : (G.player.camYaw + Math.PI);
        x.save(); x.translate(px, py); x.rotate(-heading + Math.PI);
        x.fillStyle = nav.playerFill; x.strokeStyle = "#020617"; x.lineWidth = 2;
        x.beginPath(); x.moveTo(0, -9); x.lineTo(6.5, 7); x.lineTo(0, 3.5); x.lineTo(-6.5, 7); x.closePath();
        x.fill(); x.stroke(); x.restore();
      } else {
        x.fillStyle = "#4ade80"; x.beginPath(); x.arc(px, py, 5.5, 0, Math.PI * 2); x.fill();
        x.strokeStyle = "#000"; x.lineWidth = 1.8; x.stroke();
      }
      x.fillStyle = "#fff"; x.font = "bold 10.5px sans-serif"; x.textAlign = "center";
      x.fillText(p.name, px, py - 11);
    });
    x.textAlign = "left";
  }

  let mapTeleportMode = false;
  window.toggleMapClickMode = function() {
    if (!G.player.isVIP) { toast("Teleport is VIP only! Public citizens set GPS Waypoints."); return; }
    mapTeleportMode = !mapTeleportMode;
    document.getElementById("mapModeBtn").textContent = mapTeleportMode ? "CLICK MAP: FAST TELEPORT" : "CLICK MAP: SET GPS WAYPOINT";
  };
  window.handleBigMapClick = function(ev) {
    const c = document.getElementById("bigMapCanvas"), rect = c.getBoundingClientRect();
    const wx = ((ev.clientX - rect.left) / rect.width) * WORLD_LIMIT * 2 - WORLD_LIMIT;
    const wz = ((ev.clientY - rect.top) / rect.height) * WORLD_LIMIT * 2 - WORLD_LIMIT;
    if (mapTeleportMode && G.player.isVIP) {
      if (G.inInterior) exitBuilding3D(); G.player.x = wx; G.player.y = 0; G.player.z = wz;
      toast("Fast Traveled!"); toggleGTAMenu();
    } else { setGPSWaypoint(wx, wz, "Map Pin"); drawBigInteractiveMap(); toast("3D Road GPS & Beacon Set!"); }
  };
  function setGPSWaypoint(x, z, label = "GPS Target") {
    if (G.waypoint && G.waypoint.mesh) G.exteriorGroup.remove(G.waypoint.mesh);
    const nav = getActiveNavTheme();
    const grp = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 2.2, 165, 14, 1, true),
      new THREE.MeshBasicMaterial({ color: nav.beaconHex, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
    );
    beam.position.y = 82.5;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.8, 4.1, 24),
      new THREE.MeshBasicMaterial({ color: nav.routeHex, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.34;
    const innerDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.8, 20),
      new THREE.MeshBasicMaterial({ color: nav.edgeHex, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    innerDisc.rotation.x = -Math.PI / 2; innerDisc.position.y = 0.32;
    grp.add(beam, ring, innerDisc);
    grp.position.set(x, 0, z);
    G.exteriorGroup.add(grp);
    G.waypoint = { x, z, label, mesh: grp, ring };
    rebuildNavRoadPath(G.inInterior ? G.exteriorSavedPos.x : G.player.x, G.inInterior ? G.exteriorSavedPos.z : G.player.z, x, z);
    applyNavStyleVisuals();
  }
  window.clearGPSWaypoint = function() {
    if (G.waypoint && G.waypoint.mesh) G.exteriorGroup.remove(G.waypoint.mesh);
    G.waypoint = null;
    clearNavRoadPath();
    const nb = document.getElementById("navBannerHud"); if (nb) nb.style.display = "none";
    drawBigInteractiveMap();
    toast("GPS Waypoint Cleared");
  };

  function populateSettingsUI() {
    document.getElementById("setGraphics").value = G.prefs.graphics;
    const sp = document.getElementById("setStreamPreset"); if (sp) sp.value = G.prefs.streamPreset || "balanced";
    document.getElementById("setChunkRadius").value = G.prefs.chunkRadius || 2;
    const le = document.getElementById("setLodEnabled"); if (le) le.checked = (G.prefs.lodEnabled !== false);
    const eb = document.getElementById("setEntityBubble"); if (eb) eb.checked = (G.prefs.entityBubble !== false);
    const ns = document.getElementById("setNavStyle"); if (ns) ns.value = G.prefs.navStyle || "cyber";
    const mr = document.getElementById("setMinimapRotate"); if (mr) mr.checked = (G.prefs.minimapRotate !== false);
    document.getElementById("setExposure").value = G.prefs.exposure || 1.16;
    document.getElementById("setWaterWaves").checked = G.prefs.waterWaves !== false;
    const cg = document.getElementById("setCinGlow"); if (cg) cg.checked = (G.prefs.cinGlow !== false);
    const df = document.getElementById("setDynamicFov"); if (df) df.checked = (G.prefs.dynamicFov !== false);
    document.getElementById("setControlMode").value = G.prefs.controlMode;
    document.getElementById("setCamSens").value = G.prefs.camSens;
    document.getElementById("setFov").value = G.prefs.fov;
    document.getElementById("setSfx").value = G.prefs.sfxVol;
    document.getElementById("setFps").checked = !!G.prefs.showFps;
    document.getElementById("setAutoTime").checked = !!G.prefs.autoDayNight;
  }
  window.saveSettingsUI = function() {
    G.prefs.graphics = document.getElementById("setGraphics").value;
    const sp = document.getElementById("setStreamPreset"); if (sp) G.prefs.streamPreset = sp.value;
    G.prefs.chunkRadius = Number(document.getElementById("setChunkRadius").value);
    const le = document.getElementById("setLodEnabled"); if (le) G.prefs.lodEnabled = le.checked;
    const eb = document.getElementById("setEntityBubble"); if (eb) G.prefs.entityBubble = eb.checked;
    const ns = document.getElementById("setNavStyle"); if (ns) G.prefs.navStyle = ns.value;
    const mr = document.getElementById("setMinimapRotate"); if (mr) G.prefs.minimapRotate = mr.checked;
    G.prefs.exposure = Number(document.getElementById("setExposure").value);
    G.prefs.waterWaves = document.getElementById("setWaterWaves").checked;
    const cg = document.getElementById("setCinGlow"); if (cg) G.prefs.cinGlow = cg.checked;
    const df = document.getElementById("setDynamicFov"); if (df) G.prefs.dynamicFov = df.checked;
    G.prefs.controlMode = document.getElementById("setControlMode").value;
    G.prefs.camSens = Number(document.getElementById("setCamSens").value);
    G.prefs.fov = Number(document.getElementById("setFov").value);
    G.prefs.sfxVol = Number(document.getElementById("setSfx").value);
    G.prefs.showFps = document.getElementById("setFps").checked;
    G.prefs.autoDayNight = document.getElementById("setAutoTime").checked;
    window.XyroxSync.saveLocalPrefs(G.prefs);
    applyGraphicsPrefs(); applyNavStyleVisuals(); refreshControlCluster(); toast("Advanced Settings Applied!");
  };

  function applyStreamingFogBounds() {
    if (!G.scene || !G.scene.fog || G.inInterior) return;
    if (!G.chunkMgr || !G.chunkMgr.getDistances) return;
    const d = G.chunkMgr.getDistances(G.prefs.streamPreset || "balanced", G.prefs.chunkRadius || 2);
    G.scene.fog.near = Math.round(d.nearDetail * 0.86);
    G.scene.fog.far = Math.round(d.farHorizon + 55);
  }

  function getAdaptiveBaseFov() {
    const userFov = Number(G.prefs.fov) || 65;
    const asp = (G.camera && G.camera.aspect) ? G.camera.aspect : (window.innerWidth / Math.max(1, window.innerHeight));
    if (asp > 1.20) {
      const factor = Math.max(0.72, 1.0 - (asp - 1.08) * 0.22);
      return Math.max(45, Math.min(58, Math.round(userFov * factor)));
    }
    return userFov;
  }

  function applyGraphicsPrefs() {
    if (!G.renderer || !G.camera) return;
    const g = G.prefs.graphics;
    const isMobile = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    const isLand = window.innerWidth > window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    const highCap = isMobile ? 1.22 : 1.75;
    const ultraCap = isMobile ? 1.48 : 2.0;
    const autoDprCap = G._autoDprCap || 2.0;
    const rawPr = g === "low" ? 0.82
                : g === "medium" ? Math.min(dpr, 1.0)
                : g === "high" ? Math.min(dpr, highCap)
                : Math.min(dpr, ultraCap);
    const pr = Math.min(rawPr, autoDprCap);
    window._xyroxUseClearcoat = (g === "ultra" || (!isMobile && g === "high"));
    G.renderer.setPixelRatio(pr);
    G.renderer.shadowMap.enabled = (g !== "low");
    if (G.renderer.shadowMap.enabled && isMobile) G.renderer.shadowMap.needsUpdate = true;
    if (THREE.ACESFilmicToneMapping) G.renderer.toneMappingExposure = G.prefs.exposure || 1.16;
    const cl = document.getElementById("cinematicLens"); if (cl) cl.style.display = (G.prefs.cinGlow !== false) ? "block" : "none";
    if (G.oceanMat) G.oceanMat.uniforms.uWaveScale.value = G.prefs.waterWaves ? 0.44 : 0.0;
    G.camera.fov = getAdaptiveBaseFov(); G.camera.updateProjectionMatrix();
    applyStreamingFogBounds();
    const fpsEl = document.getElementById("fpsBadge"); if (fpsEl) fpsEl.style.display = G.prefs.showFps ? "inline" : "none";
  }

  function populateGarageUI() {
    const carsHtml = (G.player.cars || []).map(c => `<div class="item-card"><h4>${c}</h4><button class="btn-primary" style="width:auto;padding:6px 12px;font-size:11px;" onclick="spawnOwnedCar('${c}')">SUMMON &amp; DRIVE</button></div>`).join("") || `<p style="color:#94a3b8;font-size:12.5px;">No vehicles owned.</p>`;
    const parkedHtml = (G.player.parkedVehicles || []).map(pv => `<div class="item-card"><div><h4>${pv.name} [${pv.region.toUpperCase()}]</h4><p>Parked at X:${pv.x}, Z:${pv.z}</p></div><span style="color:#38bdf8;font-size:11px;font-weight:800;">PARKED LIVE</span></div>`).join("");
    document.getElementById("garageListBox").innerHTML = `<h3 style="color:#38bdf8;margin-bottom:8px;">MY OWNED VEHICLES (${G.player.cars.length})</h3>${carsHtml}<h3 style="color:#facc15;margin:14px 0 8px;">CURRENTLY PARKED IN 3D WORLD</h3>${parkedHtml || '<p style="color:#94a3b8;font-size:12px;">Exit any vehicle to leave it parked in the world or in your garage!</p>'}`;
  }
  window.spawnOwnedCar = function(name) {
    const spec = DATA.VEHICLES.find(v => v.name === name) || DATA.VEHICLES[0];
    if (isPlayerAntSized()) {
      if (G.inInterior) exitBuilding3D();
      const px = Number((G.player.x + Math.sin(G.player.rotY) * 6.0).toFixed(2));
      const pz = Number((G.player.z + Math.cos(G.player.rotY) * 6.0).toFixed(2));
      G.player.parkedVehicles = (G.player.parkedVehicles || []).filter(pv => pv.name !== spec.name || pv.region !== G.regionId);
      G.player.parkedVehicles.push({ id: "pv_" + Date.now(), name: spec.name, color: spec.color, plate: G.player.plate, region: G.regionId, x: px, z: pz, rotY: G.player.rotY, tinyScale: 1.0 });
      rebuildParkedVehicles3D(); syncPlayerToWorld(); toggleGTAMenu();
      toast(`Parked ${spec.name} ahead! Shoot ANT-SIZE Bio-Gun on it to shrink it, then tap CAR to drive!`);
      return;
    }
    G.player.stolenCar = false; mountVehicle3D(spec, 1.0); toggleGTAMenu();
  };
  function populateStatsUI() {
    document.getElementById("statsGridBox").innerHTML = `
      <div class="set-card"><h3>CITIZEN PROFILE</h3>
        <div class="set-row"><span>Name</span><b>${G.player.name}</b></div>
        <div class="set-row"><span>Current Country</span><b style="color:#38bdf8">${getRegion().name}</b></div>
        <div class="set-row"><span>Net Worth</span><b style="color:#4ade80">$${G.player.money.toLocaleString()}</b></div>
        <div class="set-row"><span>Number Plate</span><b>${G.player.plate}</b></div>
      </div>
      <div class="set-card"><h3>ASSETS &amp; STREAMING</h3>
        <div class="set-row"><span>Owned Vehicles</span><b>${G.player.cars.length}</b></div>
        <div class="set-row"><span>Home Floors</span><b>${G.player.homeCustom ? G.player.homeCustom.floors : 1} Stories</b></div>
        <div class="set-row"><span>Active Loaded Chunks</span><b>${G.activeChunks} Chunks</b></div>
        <div class="set-row"><span>Crimes / Heists</span><b>${G.player.crimesCommitted}</b></div>
      </div>`;
  }

  // ---------------- LIVE SYNC, CRIME & POLICE ----------------

  let lastAdminCmdTs = 0;
  function handleAdminLiveCommand(cmd) {
    if (!cmd || !cmd.action || !G.started) return;
    if (cmd.ts && cmd.ts === lastAdminCmdTs) return;
    if (cmd.ts) lastAdminCmdTs = cmd.ts;

    const act = cmd.action;
    if (act === "morph") {
      if (!G.animSeq) {
        const f = cmd.form || "";
        startBioMorphFaintAnim(f, f ? `ADMIN TRANSFORMED YOU INTO ${f.toUpperCase()}!` : "ADMIN CURED YOU BACK TO HUMAN!");
      }
    } else if (act === "give_chemicals") {
      const cid = cmd.chemId || "ant_man";
      G.player.drinkVials[cid] = ((G.player.drinkVials && G.player.drinkVials[cid]) || 0) + (cmd.vials || 2);
      G.player.chemAmmo[cid] = ((G.player.chemAmmo && G.player.chemAmmo[cid]) || 0) + (cmd.shots || 10);
      refreshWeaponBar(); updateHUD(); playSFX("cash");
      toast(`ADMIN GIFT: +${cmd.vials || 2} ${cid.toUpperCase()} Vials & +${cmd.shots || 10} Bio-Gun Shots!`);
    } else if (act === "give_all_chemicals") {
      (BIO.SERUMS || []).forEach(s => {
        G.player.drinkVials[s.id] = Math.max(2, (G.player.drinkVials[s.id] || 0) + 2);
        G.player.chemAmmo[s.id] = Math.max(10, (G.player.chemAmmo[s.id] || 0) + 10);
      });
      G.player.drinkVials.antidote = (G.player.drinkVials.antidote || 0) + 5;
      G.player.chemAmmo.antidote = (G.player.chemAmmo.antidote || 0) + 15;
      refreshWeaponBar(); updateHUD(); playSFX("cash");
      toast("ADMIN GIFT: Unlocked ALL 16 HQ Labs Chemicals + Antidote Pack!");
    } else if (act === "teleport") {
      if (G.player.inCar) toggleVehicle();
      if (G.inInterior) exitBuilding3D();
      if (G.space.active) { cleanupSpaceSceneObjects(); G.space.active = false; G.space.phase = "idle"; updateSpaceHudButtons(); }
      const targetReg = cmd.region || "xyrox";
      if (targetReg !== G.regionId) buildRegionWorld(targetReg);
      G.player.x = Number(cmd.x) || 0;
      G.player.z = Number(cmd.z) || 0;
      G.player.y = getExteriorGroundY(G.player.x, G.player.z);
      G.player.vy = 0;
      if (targetReg === "moon" && !G.player.spaceSuit) { G.player.spaceSuit = true; rebuildPlayerCharacterMesh(); }
      if (targetReg === "miniworld" && G.player.animalForm !== "ant_man") { G.player.animalForm = "ant_man"; G.player.spaceSuit = false; rebuildPlayerCharacterMesh(); }
      if (G.chunkMgr) { G.chunkMgr.warmSpawnChunks(G.player.x, G.player.z); }
      sendFastPlayerDelta(true); updateHUD();
      toast(`ADMIN TELEPORT: Warped to ${cmd.label || targetReg.toUpperCase()}!`);
    } else if (act === "wardrobe") {
      if (cmd.gender) G.player.gender = (cmd.gender === "female") ? "female" : "male";
      if (WR) {
        G.player.custom = WR.normalizeCustomization(Object.assign({}, G.player.custom || {}, cmd.custom || {}), G.player.gender, cmd.outfitColor || G.player.outfitColor, G.player.isVIP);
        G.player.outfitColor = G.player.custom.outfitColor;
      } else if (cmd.outfitColor) {
        G.player.outfitColor = cmd.outfitColor;
      }
      if (cmd.glasses) { G.player.glasses = cmd.glasses; updateFPSGlassesOverlay(); }
      rebuildPlayerCharacterMesh(); sendFastPlayerDelta(true); updateHUD();
      toast("ADMIN STYLE UPDATE: Your Wardrobe Look was updated live!");
    } else if (act === "spacesuit") {
      G.player.spaceSuit = (cmd.on !== undefined) ? !!cmd.on : !G.player.spaceSuit;
      if (G.player.spaceSuit && G.player.animalForm) G.player.animalForm = "";
      rebuildPlayerCharacterMesh(); sendFastPlayerDelta(true); updateHUD();
      toast(`ADMIN: 3D Astronaut Space Suit ${G.player.spaceSuit ? "EQUIPPED" : "REMOVED"}!`);
    } else if (act === "vip_toggle") {
      G.player.isVIP = !!cmd.isVIP;
      G.player.goldPhone = G.player.isVIP;
      const pm = document.getElementById("phoneModal");
      if (pm) { pm.classList.toggle("gold-theme", G.player.isVIP); pm.classList.toggle("basic-phone", !G.player.isVIP); }
      if (G.player.isVIP) { G.player.licenses = { driving: true, flying: true }; G.player.unlockedZones = DATA.REGIONS.xyrox.zones.map(z => z.name); }
      rebuildPlayerCharacterMesh(); updateHUD();
      toast(G.player.isVIP ? "ADMIN GRANTED YOU VIP FOUNDER STATUS!" : "Admin removed VIP status.");
    } else if (act === "heal_refuel") {
      G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
      if (G.player.inCar) G.player.inCar.fuel = 100;
      G.player.wanted = 0; deactivatePolice();
      if (G.player.jailed) releaseFromJail();
      updateHUD(); playSFX("cash");
      toast("ADMIN BLESSING: 100% Health, Stamina, Fuel & Zero Wanted!");
    } else if (act === "broadcast_alert") {
      if (cmd.text) {
        toast("ADMIN ALERT: " + cmd.text);
        if (G.playerMesh) attachChatBubbleToMesh(G.playerMesh, "ADMIN", cmd.text);
      }
    }
  }

  window.XyroxSync.onSync((newState) => {
    G.worldState = newState;
    const chHash = JSON.stringify(newState.customCitizens || []); if (G.scene && G.regionId === "xyrox" && chHash !== G.lastCustomHash) { G.lastCustomHash = chHash; rebuildCustomHouses(); }
    const me = newState.players[G.player.name];
    if (me && G.started) {
      G.player.money = me.money;
      if (me.cars && me.cars.length > G.player.cars.length) { G.player.cars = me.cars; toast("New 3D Vehicle received!"); }
      if (me.jailed && !G.player.jailed) sendPlayerToJail("Arrested by Admin!");
      if (!me.jailed && G.player.jailed) releaseFromJail();
      if (typeof me.wanted === "number" && me.wanted === 0 && G.player.wanted > 0) { G.player.wanted = 0; deactivatePolice(); }
      if (G.player.animalForm === "baby_form" && typeof me.carriedBy === "string" && me.carriedBy !== G.player.carriedBy) {
        G.player.carriedBy = me.carriedBy;
        updateFrozenAndCarryHud();
      }
      if (typeof me.isVIP === "boolean" && me.isVIP !== G.player.isVIP) {
        handleAdminLiveCommand({ action: "vip_toggle", isVIP: me.isVIP });
      }
      if (me.adminCmd && me.adminCmd.ts && me.adminCmd.ts !== lastAdminCmdTs) {
        const ac = me.adminCmd;
        window.XyroxSync.saveLocalStateOnly(st => { if (st.players[G.player.name]) st.players[G.player.name].adminCmd = null; });
        handleAdminLiveCommand(ac);
      }
      if (me.pendingMorph && me.pendingMorph.ts && me.pendingMorph.ts !== G.lastPendingMorphTs && !G.animSeq) {
        G.lastPendingMorphTs = me.pendingMorph.ts;
        const pm = me.pendingMorph;
        window.XyroxSync.saveLocalStateOnly(st => { if (st.players[G.player.name]) st.players[G.player.name].pendingMorph = null; });
        startBioMorphFaintAnim(pm.form || "", pm.form ? `${pm.by} SPLASHED YOU WITH ${pm.form.toUpperCase()} CHEMICAL!` : `${pm.by} SPLASHED YOU WITH HUMAN ANTIDOTE!`);
      }
      updateHUD();
    }
    const b = document.getElementById("broadcastBanner");
    if (b) { if (newState.settings.broadcastMessage) { b.textContent = "WORLD ANNOUNCEMENT: " + newState.settings.broadcastMessage; b.style.display = "block"; } else { b.style.display = "none"; } }
  });

  function buildLivePlayerPayload() {
    const intTag = (G.space.active && G.space.phase === "orbit")
      ? (G.space.viewMode === "eva" ? "__SPACE_EVA__" : "__SPACE_CABIN__")
      : ((G.inInterior && G.currentBuilding) ? G.currentBuilding.id : "");
    const isSpaceOrInt = !!intTag;
    const curX = G.inInterior ? G.exteriorSavedPos.x : G.player.x;
    const curZ = G.inInterior ? G.exteriorSavedPos.z : G.player.z;
    return {
      name: G.player.name,
      isVIP: !!G.player.isVIP,
      gender: G.player.gender || "male",
      outfitColor: G.player.outfitColor,
      custom: G.player.custom || null,
      glasses: G.player.glasses,
      plate: G.player.plate,
      region: G.regionId,
      inInteriorId: intTag,
      intX: isSpaceOrInt ? Number(G.player.x.toFixed(2)) : 0,
      intY: isSpaceOrInt ? Number(G.player.y.toFixed(2)) : 0,
      intZ: isSpaceOrInt ? Number(G.player.z.toFixed(2)) : 0,
      intRotY: isSpaceOrInt ? Number(G.player.rotY.toFixed(2)) : 0,
      evaX: (G.space.active && G.space.evaPos) ? Number(G.space.evaPos.x.toFixed(2)) : 0,
      evaY: (G.space.active && G.space.evaPos) ? Number(G.space.evaPos.y.toFixed(2)) : 12.5,
      evaZ: (G.space.active && G.space.evaPos) ? Number(G.space.evaPos.z.toFixed(2)) : -16.5,
      posture: G.posture || "stand",
      animalForm: G.player.animalForm || "",
      carriedBy: G.player.carriedBy || "",
      tinyCar: !!(G.player.inCar && G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5),
      spaceSuit: !!G.player.spaceSuit,
      bedSlot: G.player.bedSlot,
      bedMood: !!G.player.bedMood,
      ridingDriver: G.player.ridingDriver || "",
      ridingSeat: G.player.ridingSeat || 0,
      x: Number(curX.toFixed(2)),
      y: Number((G.inInterior ? 0 : G.player.y).toFixed(2)),
      z: Number(curZ.toFixed(2)),
      vx: Number((G._mpVx || 0).toFixed(2)),
      vz: Number((G._mpVz || 0).toFixed(2)),
      rotY: Number(G.player.rotY.toFixed(2)),
      inCarName: (!isSpaceOrInt && G.player.inCar) ? G.player.inCar.name : "",
      carColor: (!isSpaceOrInt && G.player.inCar) ? G.player.inCar.color : 0x1d4ed8
    };
  }

  let _mpLastStateSig = "";
  function sendFastPlayerDelta(forceNow = false) {
    if (!G.started || G.player.name === "Guest") return;
    const nowMs = performance.now();
    const rate = (G.prefs && G.prefs.mpRate) || "smooth";
    const activeInterval = rate === "saver" ? 160 : rate === "balanced" ? 95 : 62;
    const idleInterval = 550;

    const px = G.player.x, pz = G.player.z;
    const dtSec = Math.max(0.03, (nowMs - (G._mpLastSendMs || nowMs - 62)) / 1000);
    const dx = px - G._mpPrevX, dz = pz - G._mpPrevZ;
    const movedDist = Math.hypot(dx, dz);
    const sig = `${G.regionId}|${G.inInterior ? 1 : 0}|${G.player.inCar ? G.player.inCar.name : ""}|${G.player.animalForm}|${G.player.spaceSuit ? 1 : 0}|${G.posture}|${G.player.ridingDriver}|${G.player.carriedBy}|${G.player.rotY.toFixed(2)}`;
    const isMoving = movedDist > 0.03 || sig !== _mpLastStateSig || Math.abs(G.player.vy || 0) > 0.02;

    const minWait = isMoving ? activeInterval : idleInterval;
    if (!forceNow && (nowMs - G._mpLastSendMs) < minWait) return;

    G._mpVx = Math.max(-45, Math.min(45, dx / dtSec));
    G._mpVz = Math.max(-45, Math.min(45, dz / dtSec));
    G._mpPrevX = px; G._mpPrevZ = pz;
    G._mpLastSendMs = nowMs;
    _mpLastStateSig = sig;

    window.XyroxSync.sendPlayerDelta(G.player.name, buildLivePlayerPayload(), forceNow);
  }

  function syncPlayerToWorld(broadcastFull = false) {
    if (!G.started || G.player.name === "Guest") return;
    const live = buildLivePlayerPayload();
    const mut = (st) => {
      if (!st.players[G.player.name]) st.players[G.player.name] = { name: G.player.name };
      const p = st.players[G.player.name];
      Object.assign(p, live);
      p.money = G.player.money; p.houses = G.player.houses; p.cars = G.player.cars; p.businesses = G.player.businesses;
      p.homeCustom = G.player.homeCustom; p.parkedVehicles = G.player.parkedVehicles;
      p.unlockedZones = G.player.unlockedZones; p.wanted = G.player.wanted; p.jailed = G.player.jailed;
      p.roomCode = window.XyroxSync.roomCode || "";
      p.online = true;
      p.lastSeen = Date.now();
    };
    if (broadcastFull) {
      window.XyroxSync.updateState(mut);
    } else {
      window.XyroxSync.saveLocalStateOnly(mut);
      window.XyroxSync.sendPlayerDelta(G.player.name, live, true);
    }
  }
  setInterval(() => sendFastPlayerDelta(false), 55);
  setInterval(() => {
    if (!G.started || G.player.name === "Guest") return;
    const live = buildLivePlayerPayload();
    window.XyroxSync.saveLocalStateOnly(st => {
      if (!st.players[G.player.name]) st.players[G.player.name] = { name: G.player.name };
      const p = st.players[G.player.name];
      Object.assign(p, live);
      p.money = G.player.money; p.houses = G.player.houses; p.cars = G.player.cars; p.businesses = G.player.businesses;
      p.homeCustom = G.player.homeCustom; p.parkedVehicles = G.player.parkedVehicles;
      p.unlockedZones = G.player.unlockedZones; p.wanted = G.player.wanted; p.jailed = G.player.jailed;
      p.roomCode = window.XyroxSync.roomCode || "";
      p.online = true; p.lastSeen = Date.now();
    });
  }, 8500);

  function addWanted(stars, reason) {
    if (!G.worldState.settings.policeEnabled) return;
    G.player.crimesCommitted++; G.player.wanted = Math.min(5, Math.max(G.player.wanted, stars));
    window.XyroxSync.pushNews(`CRIME ALERT (${getRegion().name}): ${G.player.name} — ${reason}!`);
    toast(`WANTED ${"★".repeat(G.player.wanted)} — 3D Police chasing you!`);
    const count = Math.min(4, G.player.wanted);
    G.policeCars.forEach((pc, idx) => {
      if (idx < count && !pc.active) {
        const ang = (idx / count) * Math.PI * 2;
        const px = G.inInterior ? G.exteriorSavedPos.x : G.player.x, pz = G.inInterior ? G.exteriorSavedPos.z : G.player.z;
        pc.x = px + Math.cos(ang) * 70; pc.z = pz + Math.sin(ang) * 70;
        pc.mesh.position.set(pc.x, 0, pc.z); pc.mesh.visible = true; pc.active = true;
      }
    });
    updateHUD();
  }
  function deactivatePolice() { G.policeCars.forEach(pc => { pc.active = false; pc.mesh.visible = false; }); }
  function sendPlayerToJail(reason) {
    if (G.inInterior) exitBuilding3D();
    G.player.jailed = true; G.player.jailTimer = 15; G.player.wanted = 0;
    if (G.player.inCar) toggleVehicle();
    G.player.x = 46; G.player.y = 0; G.player.z = 182;
    deactivatePolice(); toast(`BUSTED: ${reason}`); document.getElementById("jailBanner").style.display = "block";
    syncPlayerToWorld(); updateHUD();
  }
  function releaseFromJail() { G.player.jailed = false; G.player.jailTimer = 0; document.getElementById("jailBanner").style.display = "none"; toast("Released from Jail!"); syncPlayerToWorld(); }
  window.payBail = function() { if (G.player.money < 5000 && !G.player.isVIP) return toast("Need $5,000!"); if (!G.player.isVIP) G.player.money -= 5000; releaseFromJail(); updateHUD(); };
  window.commitHeist = function(targetName, payout, stars) {
    G.player.money += payout; playSFX("cash");
    if (!G.inInterior) spawnCashFountain(G.player.x, G.player.z, 8);
    addWanted(stars, `Robbed ${targetName} ($${payout.toLocaleString()})`);
    toast(`HEIST SUCCESS! +$${payout.toLocaleString()}!`); syncPlayerToWorld(); updateHUD(); closeModal();
  };

  // ---------------- INPUTS & INTERACTIONS ----------------
  window.addEventListener("keydown", e => {
    const k = e.key.toLowerCase();
    if (k === "escape") { if (G.started && !G.flight.active) toggleGTAMenu("game"); return; }
    G.keys[k] = true;
    if (k === "v" && G.flight.active) { toggleFlightCabinView(); return; }
    if (!G.started || G.paused || G.flight.active || G.animSeq) return;
    if (k === "e") interactNearby();
    if (k === "p") togglePhone();
    if (k === "f") toggleVehicle();
    if (k === "m") openMultiplayerModal();
    if (k === "v") { if (G.flight.active) toggleFlightCabinView(); else toggleCameraView(); }
    if (k === "g") cycleGlassesQuick();
    if (k === "b") openHomeEditor();
    if (k === "h") { playSFX("horn"); toast("HORN: BEEP BEEP!"); }
    if (k === "l") toggleHeadlights();
    if (k === " ") triggerJump();
  });
  window.addEventListener("keyup", e => { G.keys[e.key.toLowerCase()] = false; });
  window.setTouchCar = function(prop, val) { G.touchCar[prop] = val; };
  window.triggerJump = function() {
    if (G.player.carriedBy) { dropCarriedBaby(); return; }
    if (isPlayerImmobile()) { toast("You are frozen solid and cannot jump!"); return; }
    if (G.posture !== "stand") { standUpPosture(); return; }
    if (G.miniActivity && (G.miniActivity.type === "ferris" || G.miniActivity.type === "swing")) { dismountMiniCreature(false); return; }
    if (G.miniMount && (G.miniMount.type === "bee" || G.miniMount.type === "carpet")) { G.player.vy = 0.36; playSFX("jump"); return; }
    if (!G.player.inCar) {
      if (G.player.animalForm === "eagle" && !G.inInterior) { G.player.vy = 0.48; playSFX("jump"); return; }
      if (Math.abs(G.player.vy) < 0.06) {
        const as = G.player.animalForm ? BIO.getSerum(G.player.animalForm) : null;
        const moonG = isInMoonGravity();
        const inMini = (G.regionId === "miniworld");
        const jBuff = (G.miniBuffs && Date.now() < G.miniBuffs.jumpUntil) ? 1.85 : 1.0;
        const baseVy = moonG ? 0.38 : inMini ? 0.44 : (0.46 * (as ? as.jumpMult : 1.0));
        G.player.vy = baseVy * jBuff;
        playSFX("jump");
      }
    }
  };
  window.toggleHeadlights = function() { G.player.headlightsOn = !G.player.headlightsOn; updateDrDrivingDashUI(); toast(G.player.headlightsOn ? "Headlights: ON" : "Headlights: OFF"); };
  window.toggleSprintLock = function() { G.player.sprintLock = !G.player.sprintLock; toast(G.player.sprintLock ? "Sprint Lock: ON" : "Walk Mode"); };
  window.triggerDance = function() { if (G.posture !== "stand") return; G.player.danceTimer = 180; toast("Victory Dance!"); };
  window.ejectFromVehicle = function() {
    if (!G.player.inCar) return;
    const bonus = Math.round(Math.abs(G.player.speed) * 1500);
    toggleVehicle(); G.player.vy = 0.65;
    if (bonus > 200) { G.player.money += bonus; playSFX("cash"); toast(`Stunt Eject Bonus +$${bonus}!`); updateHUD(); }
  };
  window.toggleCameraView = function() {
    if (G.player.ridingDriver) { cyclePassengerCam(); return; }
    G.player.camMode = (G.player.camMode + 1) % 3;
    document.getElementById("crosshair").style.display = (G.player.camMode === 1 && !G.player.inCar && !G.inInterior) ? "block" : "none";
    updateFPSGlassesOverlay();
    if (G.player.inCar && G.player.camMode === 1) {
      if (!G.player.gear) G.player.gear = "D";
    }
    updateDrDrivingDashUI();
    const camNames = G.player.inCar
      ? ["3rd-Person Chase (Auto Gear)", `Dr. Driving Cockpit — ${G.player.inCar.name}`, "Aerial Drone"]
      : (G.regionId === "miniworld")
        ? ["3rd-Person Free Sky Orbit", "1st-Person Scenic Look", "Wide Wonderland Panorama"]
        : ["3rd-Person 3D", "1st-Person FPS", "Aerial Drone"];
    toast("Camera: " + camNames[G.player.camMode]);
  };

  function openModal(title, html) { document.getElementById("modalTitle").textContent = title; document.getElementById("modalContent").innerHTML = html; document.getElementById("genericModal").style.display = "flex"; }
  window.closeModal = function() { document.getElementById("genericModal").style.display = "none"; };


  // ---------------- CITY BUS TRANSIT MENU (RIDE TO ANY STOP OR DRIVE A BUS!) ----------------
  function openBusStopMenu(bs) {
    const reg = getRegion();
    const stops = reg.busStops || [];
    const fare = G.player.isVIP ? 0 : 50;
    const busSpec = DATA.VEHICLES.find(v => v.bus && (G.regionId === "hyper" ? v.neon : !v.neon)) || DATA.VEHICLES.find(v => v.bus);
    const listHtml = stops.map(s => {
      const here = s.id === bs.id;
      return `<div class="item-card">
        <div><h4>${s.name} ${here ? '<span style="color:#4ade80;font-size:10px;">(YOU ARE HERE)</span>' : ''}</h4><p>${reg.name} Metro Bus Route</p></div>
        ${here ? `<span style="color:#94a3b8;font-size:11px;font-weight:800;">CURRENT</span>`
               : `<button class="btn-primary cyan" style="width:auto;padding:6px 12px;font-size:11px;" onclick="takeBusToStop('${s.id}', ${fare})">${fare === 0 ? 'VIP FREE' : 'RIDE $' + fare}</button>`}
      </div>`;
    }).join("");
    openModal(`CITY BUS STOP — ${bs.name.toUpperCase()}`, `
      <div class="item-card" style="border-color:#facc15;background:#1e1b0a;">
        <div><h4 style="color:#facc15;">DRIVE A ${busSpec ? busSpec.name : 'CITY BUS'} (8 SEATS)</h4><p>Pick up friends &amp; drive the city bus route yourself!</p></div>
        <button class="btn-primary" style="width:auto;padding:7px 12px;font-size:11px;" onclick="spawnAndDriveCityBus()">DRIVE BUS</button>
      </div>
      <h4 style="color:#38bdf8;font-size:11px;margin:8px 0 6px;">EXPRESS BUS TRANSIT STOPS:</h4>
      ${listHtml}`);
  }
  window.takeBusToStop = function(stopId, fare, fromRemote = false) {
    if (!fromRemote && MP) MP.broadcastBusRide(G.regionId, stopId);
    const target = (getRegion().busStops || []).find(s => s.id === stopId);
    if (!target) return;
    if (fare > 0 && G.player.money < fare) return toast("Need $50 for bus ticket!");
    if (fare > 0) G.player.money -= fare;
    if (G.player.inCar) toggleVehicle();
    closeModal();

    // Crisp 1.4s 3D City Bus Boarding Animation right at the Bus Stop!
    const busSpec = DATA.VEHICLES.find(v => v.bus && (G.regionId === "hyper" ? v.neon : !v.neon)) || DATA.VEHICLES.find(v => v.bus);
    const tempBus = W3D.create3DVehicle(busSpec, false);
    const bx = G.player.x + 5.5, bz = G.player.z + 1.5;
    tempBus.position.set(bx, 0, bz); tempBus.rotation.y = 0;
    G.exteriorGroup.add(tempBus);
    playSFX("horn");
    setCinematicCaption(`BOARDING CITY BUS -> ${target.name.toUpperCase()}`);
    G.animSeq = {
      type: "bus_board",
      t: 0,
      duration: 85,
      tempBus,
      targetStop: target,
      startX: G.player.x, startZ: G.player.z,
      busX: bx, busZ: bz
    };
  };
  window.spawnAndDriveCityBus = function() {
    const busSpec = DATA.VEHICLES.find(v => v.bus && (G.regionId === "hyper" ? v.neon : !v.neon)) || DATA.VEHICLES.find(v => v.bus);
    if (busSpec) { G.player.stolenCar = false; mountVehicle3D(busSpec); closeModal(); updateHUD(); toast(`Driving ${busSpec.name} (8-Seater)!`); }
  };


  // ============================================================
  // v11.0 TAXI SERVICE HQ -> KEY HANDOVER ANIMATION -> UNIFORM -> LIVE GPS TAXI CAREER!
  // ============================================================
  function clearTaxiGreenRoadPath() {
    if (G.taxiRouteGroup) {
      while (G.taxiRouteGroup.children.length) G.taxiRouteGroup.remove(G.taxiRouteGroup.children[0]);
    }
    G.taxiRoutePts = [];
    G.taxiRouteChevrons = [];
  }

  // Computes a Real City Road-Grid Path and Renders a Bright Glowing GREEN Road Ribbon + Animated Arrows!
  function rebuildTaxiGreenRoadPath(fromX, fromZ, toX, toZ) {
    clearTaxiGreenRoadPath();
    if (!G.taxiRouteGroup) return;
    const roads = getRegion().roadLines || [0];
    const nearestRoad = (v) => roads.reduce((best, r) => Math.abs(r - v) < Math.abs(best - v) ? r : best, roads[0]);

    const rStartX = nearestRoad(fromX), rStartZ = nearestRoad(fromZ);
    const rEndX = nearestRoad(toX), rEndZ = nearestRoad(toZ);

    // Choose shorter Manhattan road path along actual city roads!
    const d1 = Math.abs(fromX - rStartX) + Math.abs(rEndZ - fromZ) + Math.abs(toX - rStartX) + Math.abs(toZ - rEndZ);
    const d2 = Math.abs(fromZ - rStartZ) + Math.abs(rEndX - fromX) + Math.abs(toZ - rStartZ) + Math.abs(toX - rEndX);

    const rawPts = (Math.hypot(toX - fromX, toZ - fromZ) < 28)
      ? [{ x: fromX, z: fromZ }, { x: toX, z: toZ }]
      : (d1 <= d2)
        ? [{ x: fromX, z: fromZ }, { x: rStartX, z: fromZ }, { x: rStartX, z: rEndZ }, { x: toX, z: rEndZ }, { x: toX, z: toZ }]
        : [{ x: fromX, z: fromZ }, { x: fromX, z: rStartZ }, { x: rEndX, z: rStartZ }, { x: rEndX, z: toZ }, { x: toX, z: toZ }];

    // Deduplicate very close consecutive points
    const pts = [rawPts[0]];
    for (let i = 1; i < rawPts.length; i++) {
      const prev = pts[pts.length - 1];
      if (Math.hypot(rawPts[i].x - prev.x, rawPts[i].z - prev.z) > 2.5) pts.push(rawPts[i]);
    }
    G.taxiRoutePts = pts;

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e, transparent: true, opacity: 0.72,
      polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5
    });
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0x86efac, transparent: true, opacity: 0.92,
      polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6
    });
    const arrowGeo = new THREE.ConeGeometry(1.15, 2.2, 3);
    arrowGeo.rotateX(Math.PI / 2);

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 1.5) continue;
      const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
      const ang = Math.atan2(dx, dz);

      // Glowing Green Road Carpet Strip cleanly hugging road surface!
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.2, len + 2.2), coreMat);
      strip.rotation.x = -Math.PI / 2;
      strip.rotation.z = -ang;
      strip.position.set(mx, 0.28, mz);
      G.taxiRouteGroup.add(strip);

      // Animated Glowing Green Forward Arrows along the road every 26m!
      const numArr = Math.max(1, Math.floor(len / 26));
      for (let k = 0; k < numArr; k++) {
        const frac = (k + 0.5) / numArr;
        const ch = new THREE.Mesh(arrowGeo, edgeMat);
        ch.position.set(a.x + dx * frac, 0.62, a.z + dz * frac);
        ch.rotation.y = ang;
        G.taxiRouteGroup.add(ch);
        G.taxiRouteChevrons.push({ mesh: ch, baseY: 0.62, phase: i * 1.3 + k * 0.7 });
      }
    }
  }

  function clearTaxiMissionProps() {
    clearTaxiGreenRoadPath();
    if (G.taxiJob.passengerMesh) { G.exteriorGroup.remove(G.taxiJob.passengerMesh); G.taxiJob.passengerMesh = null; }
    if (G.taxiJob.dropRing) { G.exteriorGroup.remove(G.taxiJob.dropRing); G.taxiJob.dropRing = null; }
    if (G.taxiJob.dropBeam) { G.exteriorGroup.remove(G.taxiJob.dropBeam); G.taxiJob.dropBeam = null; }
    const hud = document.getElementById("taxiGpsHud");
    if (hud) hud.style.display = "none";
  }

  function openTaxiHireModal() {
    const isHyper = (G.regionId === "hyper");
    const boss = isHyper ? "Dispatch Maya" : "Boss Ravi";
    openModal(`${getRegion().name} TAXI SERVICE HQ`, `
      <div class="item-card" style="border-color:#facc15;background:#1e1b0a;">
        <div>
          <h4 style="color:#facc15;">${boss}: "READY TO DRIVE A CITY TAXI?"</h4>
          <p>Receive your Taxi Car Key, put on the official Taxi Driver Uniform &amp; Cap, and pick up passengers using live GPS Turn-by-Turn Directions!</p>
        </div>
      </div>
      <div class="item-card">
        <div><h4>Official Taxi Shift Benefits</h4><p>Free Yellow City Taxi + $2,800–$6,200 per fare + Speed Bonus Tips!</p></div>
        <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="acceptTaxiJobHire()">TAKE KEY &amp; START SHIFT</button>
      </div>
      ${G.taxiJob.active ? `<button class="btn-danger" style="width:100%;margin-top:6px;" onclick="endTaxiShift();closeModal();">END CURRENT TAXI SHIFT</button>` : ''}`);
  }

  window.acceptTaxiJobHire = function() {
    closeModal();
    // Play Premium 2.6s 3D Golden Key Handover Animation inside the Taxi HQ!
    let keyMesh = null;
    if (G.interiorObj && G.interiorObj.taxiKeyProp) {
      keyMesh = G.interiorObj.taxiKeyProp;
    } else {
      keyMesh = W3D.create3DCarKeyMesh();
      if (G.interiorObj) G.interiorObj.group.add(keyMesh);
    }
    G.player.x = 0; G.player.y = 0; G.player.z = -1.2; G.player.rotY = Math.PI;
    setCinematicCaption("TAXI BOSS HANDING OVER YOUR YELLOW CAB KEY & UNIFORM...");
    playSFX("cash");
    G.animSeq = {
      type: "taxi_key_handover",
      t: 0,
      duration: 155,
      keyMesh,
      bossNpc: G.interiorObj ? G.interiorObj.taxiBossNpc : null
    };
  };

  function startTaxiShiftAfterKeyAnim() {
    // Equip Official Taxi Driver Uniform & 3D Peak Cap!
    G.taxiJob.active = true;
    G.taxiJob.uniformOn = true;
    W3D.setCharacterTaxiUniform(G.playerMesh, true, G.player.outfitColor);
    if (G.inInterior) exitBuilding3D();

    // Place player cleanly right into their official Yellow City Taxi outside the Taxi HQ!
    const isHyper = (G.regionId === "hyper");
    const taxiSpec = DATA.VEHICLES.find(v => v.taxi && (isHyper ? v.neon : !v.neon)) || DATA.VEHICLES.find(v => v.taxi);
    if (taxiSpec) {
      G.player.stolenCar = false;
      mountVehicle3D(taxiSpec);
    }
    dispatchNextTaxiPassenger();
    playSFX("horn");
    toast("TAXI SHIFT STARTED! Follow the yellow GPS Arrow to pick up your waiting passenger!");
  }

  function dispatchNextTaxiPassenger() {
    clearTaxiMissionProps();
    const spots = getRegion().taxiSpots || [];
    if (spots.length < 2) return;
    // Pick a pickup spot at least 60m away from player
    const farSpots = spots.filter(s => Math.hypot(s.x - G.player.x, s.z - G.player.z) > 60);
    const pickup = (farSpots.length ? farSpots : spots)[Math.floor(Math.random() * (farSpots.length || spots.length))];
    const dropPool = spots.filter(s => s.name !== pickup.name);
    const dropoff = dropPool[Math.floor(Math.random() * dropPool.length)];

    const pNames = ["Arjun", "Meera", "Zoya", "Rizwan", "Neha", "Kabir", "Priya", "Farhan", "Ananya", "Dev"];
    const pIdx = Math.floor(Math.random() * pNames.length);
    const pName = pNames[pIdx];
    const pGender = (pIdx % 2 === 1) ? "female" : "male";
    const pCol = ["#38bdf8", "#f472b6", "#4ade80", "#fb923c", "#a855f7"][pIdx % 5];

    const pMesh = W3D.createTaxiWaitingPassenger(pCol, pName, pGender);
    pMesh.position.set(pickup.x, 0, pickup.z);
    G.exteriorGroup.add(pMesh);

    const dist = Math.hypot(dropoff.x - pickup.x, dropoff.z - pickup.z);
    const fare = Math.max(2800, Math.round(dist * 14));

    G.taxiJob.stage = "pickup";
    G.taxiJob.passengerName = pName;
    G.taxiJob.pickup = pickup;
    G.taxiJob.dropoff = dropoff;
    G.taxiJob.passengerMesh = pMesh;
    G.taxiJob.fare = fare;

    const hud = document.getElementById("taxiGpsHud");
    if (hud) hud.style.display = "flex";
    toast(`NEW TAXI CALL: ${pName} is waiting at ${pickup.name}!`);
  }

  function createTaxiDropoffBeacon(dropoff) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.8, 4.0, 24), new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(dropoff.x, 0.44, dropoff.z);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.2, 110, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.set(dropoff.x, 55, dropoff.z);
    G.exteriorGroup.add(ring, beam);
    G.taxiJob.dropRing = ring; G.taxiJob.dropBeam = beam;
  }

  window.endTaxiShift = function() {
    clearTaxiMissionProps();
    G.taxiJob.active = false; G.taxiJob.stage = "idle"; G.taxiJob.uniformOn = false;
    W3D.setCharacterTaxiUniform(G.playerMesh, false, G.player.outfitColor);
    toast(`Taxi Shift Ended! Total Completed Trips: ${G.taxiJob.tripsDone}`);
  };

  function updateTaxiJobAndGPS(frameNum) {
    if (!G.taxiJob.active || G.inInterior) return;
    const tj = G.taxiJob;
    const target = (tj.stage === "pickup") ? tj.pickup : tj.dropoff;
    if (!target) return;

    // Animate waving waiting passenger!
    if (tj.stage === "pickup" && tj.passengerMesh) {
      const ud = tj.passengerMesh.userData;
      if (ud.person && ud.person.userData.parts) {
        ud.person.userData.parts.rightArm.rotation.x = -2.6 + Math.sin(frameNum * 0.24) * 0.45;
      }
      if (ud.ring) ud.ring.rotation.z += 0.04;
      // Face toward approaching taxi
      tj.passengerMesh.rotation.y = Math.atan2(G.player.x - target.x, G.player.z - target.z);
    }
    if (tj.dropRing) tj.dropRing.rotation.z -= 0.04;
    if (frameNum % 22 === 0 || G.taxiRoutePts.length === 0) {
      rebuildTaxiGreenRoadPath(G.player.x, G.player.z, target.x, target.z);
    }
    for (let i = 0; i < G.taxiRouteChevrons.length; i++) {
      const ch = G.taxiRouteChevrons[i];
      ch.mesh.position.y = ch.baseY + Math.sin(frameNum * 0.14 + ch.phase) * 0.22;
    }

    // Live Turn-by-Turn GPS Bearing & Direction Arrow HUD!
    const dx = target.x - G.player.x, dz = target.z - G.player.z;
    const dist = Math.round(Math.hypot(dx, dz));
    const targetAng = Math.atan2(dx, dz);
    const myHeading = G.player.inCar ? G.player.rotY : (G.player.camYaw + Math.PI);
    let diff = targetAng - myHeading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    const arrowEl = document.getElementById("taxiGpsArrow");
    const titleEl = document.getElementById("taxiGpsTitle");
    const subEl = document.getElementById("taxiGpsSub");
    if (arrowEl && titleEl && subEl) {
      // Rotate arrow live toward target (negative diff = right turn visually in screen-top-forward coordinates!)
      arrowEl.style.transform = `rotate(${(-diff * 180 / Math.PI).toFixed(0)}deg)`;
      const dirTxt = Math.abs(diff) < 0.42 ? "GO STRAIGHT" : Math.abs(diff) > 2.5 ? "MAKE U-TURN" : (diff > 0 ? "TURN LEFT" : "TURN RIGHT");
      if (tj.stage === "pickup") {
        titleEl.textContent = `PICKUP: ${tj.passengerName} • ${dist}m (${dirTxt})`;
        subEl.textContent = `Waiting at ${target.name}`;
      } else {
        titleEl.textContent = `DROP-OFF: ${target.name} • ${dist}m (${dirTxt})`;
        subEl.textContent = `Passenger: ${tj.passengerName} • Fare $${tj.fare.toLocaleString()}`;
      }
    }

    // Check Pickup Arrival!
    if (tj.stage === "pickup" && dist < 10.5 && G.player.inCar) {
      G.player.speed *= 0.2;
      tj.stage = "boarding";
      setCinematicCaption(`${tj.passengerName.toUpperCase()} BOARDING YOUR TAXI...`);
      playSFX("door");
      G.animSeq = {
        type: "taxi_pickup",
        t: 0,
        duration: 68,
        pMesh: tj.passengerMesh,
        startX: target.x, startZ: target.z
      };
    }

    // Check Drop-Off Arrival!
    if (tj.stage === "dropoff" && dist < 11.5 && G.player.inCar) {
      G.player.speed *= 0.2;
      const tip = 600 + Math.floor(Math.random() * 900);
      const total = tj.fare + tip;
      G.player.money += total;
      tj.tripsDone++;
      playSFX("cash");
      spawnCashFountain(target.x, target.z, 6);
      toast(`DROPPED OFF ${tj.passengerName}! Paid $${tj.fare.toLocaleString()} + $${tip} Tip! Total: +$${total.toLocaleString()}`);
      syncPlayerToWorld(); updateHUD();
      dispatchNextTaxiPassenger();
    }
  }



  function isInMoonGravity() {
    if (G.regionId === "moon" && !G.inInterior) return true;
    if (G.inInterior && G.interiorObj && G.interiorObj.moonGravityZone) {
      const z = G.interiorObj.moonGravityZone;
      if (G.spacePrep.moonSimActive || Math.hypot(G.player.x - z.x, G.player.z - z.z) < z.r) return true;
    }
    return false;
  }

  // ============================================================
  // v19.0 FULL ISRO SPACE CENTER, ROCKET LAUNCH, STAGE SPLIT,
  // WALKABLE SPACESHIP CABIN, EVA TETHER SPACEWALK, MOON & EARTH RETURN!
  // ============================================================
  window.gpsToSpaceCenter = function() {
    if (G.regionId !== "xyrox") {
      if (G.regionId === "moon") return launchReturnToEarth();
      return toast("Fly back to Xyrox City to visit Xyrox Space Center!");
    }
    const sc = getRegion().buildings.find(b => b.id === "xyrox_space_center");
    if (!sc) return;
    if (G.inInterior) exitBuilding3D();
    setGPSWaypoint(sc.x, sc.z + 32, "Space Center");
    toast("3D GPS Sky Beam set to Xyrox Space Center (ISRO • North-East)!");
  };

  function openSpaceCheckInModal() {
    if (MP && MP.openSpaceCheckIn) { MP.openSpaceCheckIn(); return; }
    openModal("XYROX SPACE CENTER — PRE-FLIGHT CHECK-IN", `
      <div class="item-card" style="border-color:#38bdf8;background:rgba(8,47,73,0.45);">
        <div>
          <h4 style="color:#38bdf8;">MISSION CONTROL: XYROX-1 LUNAR MISSION</h4>
          <p>Pass biometric health &amp; security clearance before boarding the giant XYROX-1 Moon Rocket!</p>
        </div>
        <button class="btn-primary cyan" style="width:auto;padding:8px 14px;" onclick="completeSpaceCheckIn()">RUN CHECK-IN</button>
      </div>`);
  }

  window.completeSpaceCheckIn = function() {
    G.spacePrep.checkedIn = true;
    playSFX("scan_ok"); closeModal();
    toast("PRE-FLIGHT CHECK CLEARED! Now put on your 3D Space Suit at Bay 2!");
  };

  window.toggleAstronautSpaceSuit = function(forceOn = false) {
    G.player.spaceSuit = forceOn ? true : !G.player.spaceSuit;
    if (G.player.spaceSuit && G.player.animalForm) G.player.animalForm = "";
    rebuildPlayerCharacterMesh();
    playSFX("door");
    toast(G.player.spaceSuit ? "3D ASTRONAUT SPACE SUIT EQUIPPED! Ready for Space & Moon!" : "Removed Space Suit — Back to regular outfit.");
  };

  function toggleMoonGravitySim() {
    G.spacePrep.moonSimActive = !G.spacePrep.moonSimActive;
    if (G.spacePrep.moonSimActive && G.interiorObj && G.interiorObj.moonGravityZone) {
      G.player.x = G.interiorObj.moonGravityZone.x;
      G.player.z = G.interiorObj.moonGravityZone.z;
      G.player.vy = 0.34;
    }
    playSFX("scan_ok");
    toast(G.spacePrep.moonSimActive ? "MOON GRAVITY SIMULATOR ON (1/6th Gravity)! Press JUMP to float like on the Moon!" : "Moon Gravity Simulator OFF — Earth Gravity restored.");
  }

  function handleSpaceBoardRocket() {
    if (MP && MP.handleSpaceRocketBoard) { MP.handleSpaceRocketBoard(); return; }
    startSpaceLaunchSequence(null);
  }

  function updateSpaceHudButtons() {
    const hud = document.getElementById("spaceMissionHud");
    if (!hud) return;
    if (!G.space.active) { hud.style.display = "none"; return; }
    hud.style.display = "flex";
    const ph = G.space.phase;
    const title = document.getElementById("spaceHudTitle");
    const sub = document.getElementById("spaceHudSub");
    const bView = document.getElementById("spBtnView");
    const bSplit = document.getElementById("spBtnSplit");
    const bEva = document.getElementById("spBtnEva");
    const bMoon = document.getElementById("spBtnMoon");

    if (ph === "gantry_board") {
      title.textContent = "CREW BOARDING SKYBRIDGE -> XYROX-1";
      sub.textContent = "Walking from Space Center Building along Glass Pathway into Spaceship Hatch...";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "launch") {
      title.textContent = "XYROX-1 MASS ROCKET LAUNCH!";
      sub.textContent = "Skybridge Retracted — Twin S200 Boosters & Main Core Blasting to Space!";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "orbit") {
      const vm = G.space.viewMode;
      title.textContent = vm === "eva" ? "EVA SPACEWALK (TETHER BELT ATTACHED)" : vm === "cabin" ? "SPACESHIP INTERIOR — EARTH ORBIT" : "OUTDOOR SPACE VIEW — FULL EARTH";
      sub.textContent = !G.space.stageSplit
        ? "Look at Full Earth! Press SPLIT BOOSTER to separate lower rocket stage!"
        : (vm === "eva" ? "Float around Ship with Joystick + UP/DOWN! Inspect Asteroids & Galaxy!" : "Walk/Sit inside Ship, try EVA Spacewalk, or press FLY TO THE MOON!");
      bView.style.display = vm === "eva" ? "none" : "inline-flex";
      bView.textContent = vm === "cabin" ? "OUTSIDE SHIP VIEW" : "WALK INSIDE CABIN";
      bSplit.style.display = !G.space.stageSplit ? "inline-flex" : "none";
      bEva.style.display = "inline-flex";
      bEva.textContent = vm === "eva" ? "RE-ENTER SPACESHIP" : "EVA SPACEWALK (BELT)";
      bMoon.style.display = "inline-flex";
    } else if (ph === "stage_split") {
      title.textContent = "STAGE SEPARATION!";
      sub.textContent = "Detaching Lower Booster Stage — Igniting Lunar Engine!";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "moon_transit") {
      title.textContent = "TRANS-LUNAR FLIGHT -> FOCUSING ON THE MOON!";
      sub.textContent = "Spaceship Locking Onto Lunar Approach Vector Across Deep Space...";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "moon_landing") {
      title.textContent = "LUNAR DESCENT & MOON TOUCHDOWN!";
      sub.textContent = "Entering Lunar Approach — Firing Golden Retro-Thrusters Over Craters!";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "moon_liftoff") {
      title.textContent = "LUNAR LIFTOFF -> DEPARTING THE MOON!";
      sub.textContent = "Crew Boarded — Blasting Off Lunar Pad Into Deep Space!";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "earth_transit") {
      title.textContent = "DEEP SPACE TRANSIT -> FOCUSING ON EARTH!";
      sub.textContent = "Spaceship Aiming Directly Toward Earth for Atmospheric Entry...";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    } else if (ph === "return_earth") {
      title.textContent = "EARTH RE-ENTRY -> XYROX SPACE CENTER!";
      sub.textContent = "Atmospheric Entry, Parachutes & Touchdown on Space Center Ground!";
      bView.style.display = bSplit.style.display = bEva.style.display = bMoon.style.display = "none";
    }
  }

  function restoreSpaceCenterStaticProps() {
    const scMesh = G.buildingMeshes && G.buildingMeshes["xyrox_space_center"];
    if (scMesh && scMesh.userData) {
      if (scMesh.userData.padRocketStatic) scMesh.userData.padRocketStatic.visible = true;
      if (scMesh.userData.boardingBridge) {
        scMesh.userData.boardingBridge.visible = true;
        scMesh.userData.boardingBridge.rotation.y = 0;
      }
    }
  }

  function cleanupSpaceSceneObjects() {
    const sp = G.space;
    if (sp.cosmosObj) { G.scene.remove(sp.cosmosObj.group); sp.cosmosObj = null; }
    if (sp.cabinObj) { G.scene.remove(sp.cabinObj.group); sp.cabinObj = null; }
    if (sp.rocketMesh) { G.scene.remove(sp.rocketMesh); sp.rocketMesh = null; }
    if (sp.evaMesh) { G.scene.remove(sp.evaMesh); sp.evaMesh = null; }
    if (sp.tetherLine) { G.scene.remove(sp.tetherLine); sp.tetherLine = null; }
    if (sp.padRocket) { G.exteriorGroup.remove(sp.padRocket); sp.padRocket = null; }
    if (sp.animBridge) { G.exteriorGroup.remove(sp.animBridge); sp.animBridge = null; }
    if (sp.gantryCrewMeshes && sp.gantryCrewMeshes.length) { sp.gantryCrewMeshes.forEach(m => G.scene.remove(m)); sp.gantryCrewMeshes = []; }
    restoreSpaceCenterStaticProps();
  }

  window.startSpaceLaunchSequence = function(crewList = null) {
    if (G.space.active || G.flight.active) return;
    if (!G.player.spaceSuit) toggleAstronautSpaceSuit(true);
    G.spacePrep.checkedIn = true;
    G.spacePrep.moonSimActive = false;
    closeModal();
    if (G.posture !== "stand") standUpPosture(true);
    if (G.player.inCar) toggleVehicle();

    // Exit interior straight onto the live Exterior Xyrox Space Center Building-to-Spaceship Skybridge!
    if (G.inInterior) {
      if (G.interiorObj) { G.scene.remove(G.interiorObj.group); G.interiorObj = null; }
      G.inInterior = false; G.currentBuilding = null;
    }
    if (G.regionId !== "xyrox") buildRegionWorld("xyrox");
    G.exteriorGroup.visible = true;

    const sc = DATA.REGIONS.xyrox.buildings.find(b => b.id === "xyrox_space_center") || { x: 395, z: -310 };
    if (G.chunkMgr) {
      G.chunkMgr.warmSpawnChunks(sc.x, sc.z);
      G.chunkMgr.tick(sc.x, sc.z, 0, 1, G.prefs, G.worldState.settings.anwarTowerUnlocked, 0);
    }

    const padX = sc.x - 34, padZ = sc.z + 28;
    const bridgeStartZ = sc.z + 15.4;
    const bridgeY = 31.4;

    // Hide static rocket & static bridge on the VAB exterior while live animated versions perform boarding & launch!
    const scMesh = G.buildingMeshes && G.buildingMeshes["xyrox_space_center"];
    if (scMesh && scMesh.userData) {
      if (scMesh.userData.padRocketStatic) scMesh.userData.padRocketStatic.visible = false;
      if (scMesh.userData.boardingBridge) scMesh.userData.boardingBridge.visible = false;
    }

    const launchRocket = SPACE.createMultiStageRocket3D(1.0);
    launchRocket.position.set(padX, 2.6, padZ);
    G.exteriorGroup.add(launchRocket);

    const animBridge = SPACE.createConnectedBoardingSkybridge3D();
    animBridge.position.set(padX, bridgeY, bridgeStartZ);
    G.exteriorGroup.add(animBridge);

    G.space.active = true;
    G.space.phase = "gantry_board";
    G.space.t = 0;
    G.space.stageSplit = false;
    G.space.viewMode = "cabin";
    G.space.splitOffset = 0;
    G.space.padRocket = launchRocket;
    G.space.animBridge = animBridge;
    G.space.launchPad = { x: padX, z: padZ, bridgeZ: bridgeStartZ, bridgeY };
    G.space.crewList = (Array.isArray(crewList) && crewList.length) ? crewList : (MP ? MP.getCrewSnapshot() : []);
    G.space.gantryCrewMeshes = [];

    G.space.crewList.filter(c => c.name !== G.player.name).slice(0, 6).forEach(c => {
      const am = SPACE.createAstronautMesh(c.name, !!c.isVIP);
      G.scene.add(am);
      G.space.gantryCrewMeshes.push(am);
    });

    G.playerMesh.visible = true;
    G.fpsModel.visible = false;
    document.getElementById("hud").style.display = "none";
    document.getElementById("interactPrompt").style.display = "none";
    updateSpaceHudButtons();
    const cCnt = Math.max(1, G.space.crewList.length);
    setCinematicCaption(cCnt > 1 ? `${cCnt} ASTRONAUTS WALKING FROM BUILDING ACROSS SKYBRIDGE INTO XYROX-1!` : "ASTRONAUT WALKING FROM SPACE CENTER BUILDING ACROSS SKYBRIDGE INTO SPACESHIP!");
    playSFX("door");
  };

  function setupOrbitPlayableStage() {
    cleanupSpaceSceneObjects();
    G.exteriorGroup.visible = false;
    G.playerMesh.visible = false;
    G.fpsModel.visible = false;

    const cosmos = SPACE.buildDeepSpaceEnvironment();
    const cabin = SPACE.buildSpaceshipCabin3D();
    const rocket = SPACE.createMultiStageRocket3D(0.55);
    rocket.rotation.set(Math.PI / 2 - 0.18, 0.3, 0);
    rocket.position.set(0, -10, -24);
    rocket.userData.mainFlame.visible = false;
    rocket.userData.upperFlame.visible = true;
    rocket.visible = false; // Visible when Outdoor View or EVA Spacewalk!

    G.scene.add(cosmos.group, cabin.group, rocket);
    G.scene.background.setHex(0x01030a);
    if (G.scene.fog) { G.scene.fog.near = 600; G.scene.fog.far = 1400; }

    G.space.cosmosObj = cosmos;
    G.space.cabinObj = cabin;
    G.space.rocketMesh = rocket;
    G.space.phase = "orbit";
    G.space.viewMode = "cabin";
    G.space.t = 0;

    // Place player standing inside the Walkable Spaceship Cabin!
    G.player.x = 0; G.player.y = 0; G.player.z = 4.0; G.player.rotY = Math.PI; G.player.camYaw = 0; G.player.camPitch = 0.08;
    G.posture = "stand";
    G.playerMesh.visible = true;
    G.playerMesh.position.set(0, 0, 4.0);
    document.getElementById("hud").style.display = "block";
    setCinematicCaption("");
    refreshControlCluster();
    updateSpaceHudButtons();
    toast("IN EARTH ORBIT! Walk/Sit in your Spaceship, view Full Earth, press SPLIT BOOSTER, or try EVA Spacewalk!");
  }

  window.toggleSpaceViewMode = function() {
    if (!G.space.active || G.space.phase !== "orbit") return;
    if (G.space.viewMode === "eva") { toggleSpaceEVA(); return; }
    if (G.posture !== "stand") standUpPosture(true);
    G.space.viewMode = (G.space.viewMode === "cabin") ? "outdoor" : "cabin";
    const isCab = (G.space.viewMode === "cabin");
    if (G.space.cabinObj) G.space.cabinObj.group.visible = isCab;
    if (G.space.rocketMesh) G.space.rocketMesh.visible = !isCab;
    G.playerMesh.visible = isCab;
    updateSpaceHudButtons();
    toast(isCab ? "Walkable Spaceship Interior View!" : "Outdoor Deep-Space View — Drag camera to inspect your Spaceship & Full Earth!");
  };

  window.triggerSpaceStageSplit = function(fromRemote = false) {
    if (!G.space.active || G.space.phase !== "orbit" || G.space.stageSplit) return;
    if (!fromRemote && MP) MP.broadcastSpaceStageSplit();
    if (G.space.viewMode === "eva") toggleSpaceEVA();
    if (G.posture !== "stand") standUpPosture(true);
    G.space.phase = "stage_split";
    G.space.t = 0;
    G.space.splitOffset = 0;
    if (G.space.cabinObj) G.space.cabinObj.group.visible = false;
    if (G.space.rocketMesh) {
      G.space.rocketMesh.visible = true;
      G.space.rocketMesh.position.set(0, 0, -24);
      G.space.rocketMesh.rotation.set(0.15, 0.2, -Math.PI / 2 + 0.15);
    }
    G.playerMesh.visible = false;
    playSFX("boom");
    setCinematicCaption("SEPARATING ROCKET BOOSTER STAGE — EXPLOSIVE BOLTS FIRED!");
    updateSpaceHudButtons();
  };

  window.toggleSpaceEVA = function() {
    if (!G.space.active || G.space.phase !== "orbit") return;
    if (G.posture !== "stand") standUpPosture(true);

    if (G.space.viewMode !== "eva") {
      // STEP OUT INTO DEEP SPACE ON A VISIBLE 3D TETHER BELT CABLE!
      G.space.viewMode = "eva";
      if (G.space.cabinObj) G.space.cabinObj.group.visible = false;
      if (G.space.rocketMesh) {
        G.space.rocketMesh.visible = true;
        G.space.rocketMesh.position.set(0, -16, -24);
        G.space.rocketMesh.rotation.set(0, 0, 0);
      }
      if (!G.space.evaMesh) {
        G.space.evaMesh = SPACE.createAstronautMesh(G.player.name, G.player.isVIP);
        G.scene.add(G.space.evaMesh);
      }
      G.space.evaMesh.visible = true;
      G.space.evaPos = { x: 4.5, y: 12.5, z: -16.5 };
      G.space.evaMesh.position.set(4.5, 12.5, -16.5);
      G.playerMesh.visible = false;

      // Build Glowing Dynamic Curved 3D Tether Safety Belt Cable ("വള്ളി ബെൽറ്റ്") linking Astronaut Waist -> Spaceship Hull!
      if (!G.space.tetherLine) {
        const pts = []; for (let i = 0; i <= 20; i++) pts.push(new THREE.Vector3());
        const tGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const tMat = new THREE.LineBasicMaterial({ color: 0xfacc15, linewidth: 3 });
        G.space.tetherLine = new THREE.Line(tGeo, tMat);
        G.scene.add(G.space.tetherLine);
      }
      G.space.tetherLine.visible = true;
      playSFX("door");
      refreshControlCluster();
      updateSpaceHudButtons();
      toast("EVA SPACEWALK ACTIVE! Safety Tether Belt attached to Ship — Float with Joystick + FLY UP/GLIDE! See Asteroids & Galaxy!");
    } else {
      // RE-ENTER SPACESHIP CABIN!
      G.space.viewMode = "cabin";
      if (G.space.evaMesh) G.space.evaMesh.visible = false;
      if (G.space.tetherLine) G.space.tetherLine.visible = false;
      if (G.space.cabinObj) G.space.cabinObj.group.visible = true;
      if (G.space.rocketMesh) G.space.rocketMesh.visible = false;
      G.playerMesh.visible = true;
      G.player.x = 0; G.player.y = 0; G.player.z = 6.5;
      playSFX("door");
      refreshControlCluster();
      updateSpaceHudButtons();
      toast("Re-entered Spaceship Cabin safely!");
    }
  };

  window.triggerFlyToMoon = function(fromRemote = false) {
    if (!G.space.active || G.space.phase !== "orbit") return;
    if (!fromRemote && MP) MP.broadcastSpaceFlyMoon();
    if (!G.space.stageSplit) {
      toast("Detaching Booster Stage automatically before Lunar Transit!");
      if (G.space.rocketMesh) G.space.rocketMesh.userData.lowerStage.visible = false;
      G.space.stageSplit = true;
    }
    if (G.space.viewMode === "eva") {
      if (G.space.evaMesh) G.space.evaMesh.visible = false;
      if (G.space.tetherLine) G.space.tetherLine.visible = false;
    }
    if (G.posture !== "stand") standUpPosture(true);
    if (G.space.cabinObj) G.space.cabinObj.group.visible = false;
    G.playerMesh.visible = false;

    // PHASE A: Deep Space Trans-Lunar Flight (Spaceship focuses straight onto the Giant 3D Moon & flies toward it!)
    if (!G.space.cosmosObj) {
      G.space.cosmosObj = SPACE.buildDeepSpaceEnvironment();
      G.scene.add(G.space.cosmosObj.group);
    }
    G.exteriorGroup.visible = false;
    G.space.cosmosObj.group.visible = true;
    // Frame the Giant 3D Moon dead-ahead along -Z while Earth recedes behind!
    G.space.cosmosObj.moon.position.set(0, 6, -210);
    G.space.cosmosObj.moon.scale.setScalar(1.15);
    G.space.cosmosObj.earthGrp.position.set(-95, -45, 165);

    if (!G.space.rocketMesh) {
      G.space.rocketMesh = SPACE.createMultiStageRocket3D(0.55);
      G.scene.add(G.space.rocketMesh);
    }
    G.space.rocketMesh.visible = true;
    G.space.rocketMesh.userData.lowerStage.visible = false;
    G.space.rocketMesh.userData.upperFlame.visible = true;
    G.space.rocketMesh.userData.legs.forEach(l => { l.visible = false; });
    G.space.rocketMesh.scale.setScalar(0.55);
    // Nose points straight toward the Moon along -Z!
    G.space.rocketMesh.rotation.set(-Math.PI / 2, 0, 0);
    G.space.rocketMesh.position.set(0, 0, 12);

    G.space.phase = "moon_transit";
    G.space.t = 0;
    document.getElementById("hud").style.display = "none";
    setCinematicCaption("SPACESHIP LOCKED ONTO THE MOON — FIRING TRANS-LUNAR ENGINES!");
    playSFX("rocket");
    updateSpaceHudButtons();
  };

  function beginMoonSurfaceLandingPhase() {
    // PHASE B: Smoothly switch into the pure 3D Moon surface for Lunar Atmospheric/Orbital Approach & Soft Touchdown!
    buildRegionWorld("moon");
    G.exteriorGroup.visible = true;
    if (G.moonObj && G.moonObj.lander) G.moonObj.lander.visible = false;
    if (G.space.cosmosObj) G.space.cosmosObj.group.visible = false;

    if (!G.space.rocketMesh) {
      G.space.rocketMesh = SPACE.createMultiStageRocket3D(0.88);
      G.scene.add(G.space.rocketMesh);
    }
    G.space.rocketMesh.visible = true;
    G.space.rocketMesh.userData.lowerStage.visible = false;
    G.space.rocketMesh.userData.upperFlame.visible = true;
    G.space.rocketMesh.userData.legs.forEach(l => { l.visible = true; });
    G.space.rocketMesh.scale.setScalar(0.88);
    G.space.rocketMesh.rotation.set(0, 0, 0);
    G.space.rocketMesh.position.set(0, 108, -14);

    G.space.phase = "moon_landing";
    G.space.t = 0;
    setCinematicCaption("ENTERING LUNAR APPROACH — DESCENDING TO MOON SURFACE!");
    playSFX("rocket");
    updateSpaceHudButtons();
  }

  window.launchReturnToEarth = function(fromRemote = false) {
    if (G.space.active || G.flight.active) return;
    if (!fromRemote && MP && MP.getSquad().length >= 2) { MP.handleMoonReturnBoard(); return; }
    if (G.player.inCar) toggleVehicle();
    if (G.inInterior) exitBuilding3D();
    closeModal();

    // PHASE A: Liftoff directly from the Moon Surface (Crew walks to spaceship -> ignites engine -> blasts off Moon!)
    if (G.regionId !== "moon") buildRegionWorld("moon");
    G.exteriorGroup.visible = true;
    if (G.moonObj && G.moonObj.lander) G.moonObj.lander.visible = false;

    const lunarAscentShip = SPACE.createMultiStageRocket3D(0.88);
    lunarAscentShip.userData.lowerStage.visible = false;
    lunarAscentShip.userData.legs.forEach(l => { l.visible = true; });
    lunarAscentShip.userData.upperFlame.visible = false;
    lunarAscentShip.position.set(0, -17.0, -14);
    G.scene.add(lunarAscentShip);

    G.playerMesh.visible = true;
    G.fpsModel.visible = false;
    G.space.active = true;
    G.space.phase = "moon_liftoff";
    G.space.t = 0;
    G.space.rocketMesh = lunarAscentShip;
    document.getElementById("hud").style.display = "none";
    document.getElementById("interactPrompt").style.display = "none";
    setCinematicCaption("BOARDING MOON SPACESHIP — PREPARING FOR LUNAR LIFTOFF!");
    playSFX("door");
    updateSpaceHudButtons();
  };

  function beginEarthTransitPhase() {
    // PHASE B: Deep Space Flight Focusing Directly Toward Glowing Blue 3D Earth!
    if (G.space.rocketMesh) { G.scene.remove(G.space.rocketMesh); G.space.rocketMesh = null; }
    if (G.space.cosmosObj) { G.scene.remove(G.space.cosmosObj.group); G.space.cosmosObj = null; }
    G.exteriorGroup.visible = false;
    G.playerMesh.visible = false;

    const cosmos = SPACE.buildDeepSpaceEnvironment();
    // Position Glowing 3D Earth dead-ahead along -Z, Moon receding behind!
    cosmos.earthGrp.position.set(0, -4, -225);
    cosmos.earthGrp.scale.setScalar(1.05);
    cosmos.moon.position.set(80, 35, 160);
    G.scene.add(cosmos.group);

    const transitShip = SPACE.createMultiStageRocket3D(0.55);
    transitShip.userData.lowerStage.visible = false;
    transitShip.userData.legs.forEach(l => { l.visible = false; });
    transitShip.userData.upperFlame.visible = true;
    transitShip.rotation.set(-Math.PI / 2, 0, 0);
    transitShip.position.set(0, 0, 12);
    G.scene.add(transitShip);

    G.space.cosmosObj = cosmos;
    G.space.rocketMesh = transitShip;
    G.space.phase = "earth_transit";
    G.space.t = 0;
    setCinematicCaption("SPACESHIP LOCKED ONTO EARTH — FLYING BACK ACROSS DEEP SPACE!");
    playSFX("rocket");
    updateSpaceHudButtons();
  }

  function beginEarthReentryLandingPhase() {
    // PHASE C: Fiery Earth Atmospheric Re-Entry -> Parachutes -> Touchdown at Xyrox Space Center Ground!
    if (G.space.cosmosObj) { G.scene.remove(G.space.cosmosObj.group); G.space.cosmosObj = null; }
    if (G.space.rocketMesh) { G.scene.remove(G.space.rocketMesh); G.space.rocketMesh = null; }

    buildRegionWorld("xyrox");
    G.exteriorGroup.visible = true;
    G.playerMesh.visible = false;
    G.fpsModel.visible = false;

    const sc = DATA.REGIONS.xyrox.buildings.find(b => b.id === "xyrox_space_center") || { x: 395, z: -310 };
    const landX = sc.x + 28, landZ = sc.z + 32;
    if (G.chunkMgr) {
      G.chunkMgr.warmSpawnChunks(sc.x, sc.z);
      G.chunkMgr.tick(sc.x, sc.z, 0, 1, G.prefs, G.worldState.settings.anwarTowerUnlocked, 0);
    }

    const retShip = SPACE.createMultiStageRocket3D(0.90);
    retShip.userData.lowerStage.visible = false;
    retShip.userData.legs.forEach(l => { l.visible = true; });
    retShip.userData.plasmaCone.visible = true;
    retShip.userData.upperFlame.visible = true;
    retShip.position.set(landX, 220, landZ);
    G.scene.add(retShip);

    G.space.rocketMesh = retShip;
    G.space.returnTarget = { x: landX, z: landZ };
    G.space.phase = "return_earth";
    G.space.t = 0;
    setCinematicCaption("ENTERING EARTH ATMOSPHERE -> XYROX SPACE CENTER LANDING PAD!");
    playSFX("rocket");
    updateSpaceHudButtons();
  }

  // ---------------- WORKING 3D GLASS ELEVATOR (LIFT) SYSTEM ----------------
  function openElevatorModal(curFloorIdx) {
    const el = G.interiorObj && G.interiorObj.elevator;
    if (!el || !el.floors) return;
    if (el.floors.length === 2) {
      const nextIdx = curFloorIdx === 0 ? 1 : 0;
      rideElevatorToFloor(nextIdx);
      return;
    }
    const btns = el.floors.map(fl => {
      const isCur = fl.index === curFloorIdx;
      return `<button class="elev-floor-btn ${isCur ? 'current' : ''}" onclick="rideElevatorToFloor(${fl.index})">
        <span class="elev-num">F${fl.index + 1}</span>
        <span>${fl.name} ${isCur ? '(HERE)' : ''}</span>
      </button>`;
    }).join("");
    openModal("3D PANORAMIC GLASS ELEVATOR (LIFT)", `
      <p style="font-size:12px;color:#94a3b8;margin-bottom:10px;">Select your destination floor inside the glass elevator:</p>
      <div style="display:flex;flex-direction:column;gap:8px;">${btns}</div>`);
  }

  window.rideElevatorToFloor = function(targetIdx, fromRemote = false) {
    closeModal();
    if (!fromRemote && MP && G.currentBuilding) MP.broadcastElevatorRide(G.currentBuilding.id, targetIdx);
    const el = G.interiorObj && G.interiorObj.elevator;
    if (!el || !el.floors[targetIdx]) return;
    const fromY = G.player.y;
    const toFloor = el.floors[targetIdx];
    if (Math.abs(fromY - toFloor.y) < 0.5) return toast(`Already on ${toFloor.name}!`);
    playSFX("door");
    setCinematicCaption(`GLASS ELEVATOR -> ${toFloor.name}`);
    G.animSeq = {
      type: "elevator_ride",
      t: 0,
      duration: 96,
      el,
      fromY,
      toY: toFloor.y,
      targetIdx,
      targetName: toFloor.name
    };
  };

  function exitToRooftopHelipad() {
    if (!G.inInterior || !G.currentBuilding) return;
    const cb = G.currentBuilding;
    standUpPosture(true); playSFX("door");
    if (G.interiorObj) { G.scene.remove(G.interiorObj.group); G.interiorObj = null; }
    G.inInterior = false; G.currentBuilding = null; G.exteriorGroup.visible = true;
    const fl = (G.player.homeCustom && G.player.homeCustom.floors) || 3;
    const roofH = (cb.style === "stark_mansion") ? (0.7 + fl * 6.6 + 1.6) : ((cb.h || 20) + 2.2);
    G.player.x = cb.x; G.player.z = cb.z; G.player.y = roofH;
    applyStreamingFogBounds();
    refreshControlCluster(); updateHUD();
    toast("Stepped onto your Mansion's 3D Rooftop Helipad!");
  }

  window.interactNearby = function() {
    if (G.player.jailed || G.flight.active) return;
    if (G.inInterior) {
      if (!G.nearHotspot) return;
      const hs = G.nearHotspot;
      if (hs.type === "exit") exitBuilding3D();
      else if (hs.type === "sit") sitOnFurniture(hs);
      else if (hs.type === "bed") lieOnBed(hs);
      else if (hs.type === "open_home_editor") openHomeEditor();
      else if (hs.type === "kitchen_cook") { G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100; playSFX("cash"); updateHUD(); toast("Cooked & ate a fresh meal in the Kitchen! 100% Energy!"); }
      else if (hs.type === "bath_refresh") { G.player.hp = 100; G.player.stamina = 100; playSFX("door"); updateHUD(); toast("Refreshed in the Luxury Jacuzzi & Glass Shower! 100% Health!"); }
      else if (hs.type === "elevator") openElevatorModal(hs.floorIdx || 0);
      else if (hs.type === "home_work_pc") { G.player.money += 2500; playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast("Completed Remote Tech Project on Home PC! +$2,500!"); }
      else if (hs.type === "home_gym") { G.player.stamina = 100; G.player.hp = 100; playSFX("jump"); updateHUD(); toast("Home Gym Treadmill Workout Complete! 100% Stamina!"); }
      else if (hs.type === "rooftop_exit") exitToRooftopHelipad();
      else if (hs.type === "space_checkin") openSpaceCheckInModal();
      else if (hs.type === "space_suit") toggleAstronautSpaceSuit(false);
      else if (hs.type === "moon_sim_toggle") toggleMoonGravitySim();
      else if (hs.type === "space_board_rocket") handleSpaceBoardRocket();
      else if (hs.type === "space_eva_airlock") toggleSpaceEVA();
      else if (hs.type === "airport_checkin") handleAirportCheckIn();
      else if (hs.type === "airport_security") handleAirportSecurity();
      else if (hs.type === "airport_board") handleAirportBoarding();
      else if (hs.type === "taxi_hire") openTaxiHireModal();
      else if (hs.type === "lab_chemical") openLabChemicalModal(hs.serumId);
      else if (hs.type === "lab_antidote") openLabAntidoteModal();
      else if (hs.type === "bank_vault") {
        openModal("BANK VAULT HEIST", `<div class="item-card" style="border-color:#ef4444;background:#2a1215;">
          <div><h4>CRACK STEEL VAULT &amp; STEAL GOLD</h4><p>Payout: +$350,000 • 4-Star SWAT Pursuit!</p></div>
          <button class="btn-danger" onclick="commitHeist('Bank Vault', 350000, 4)">ROB VAULT</button></div>`);
      } else if (hs.type === "shop_action") openBuildingMenu(hs.actionType, G.currentBuilding ? G.currentBuilding.name : "Shop");
      return;
    }
    if (isPlayerImmobile()) { toast("You are frozen solid! Ask a friend to rescue you or tap CALL RESCUE MEDIC!"); return; }
    if (G.nearFrozenFriend) { rescueFrozenFriend(G.nearFrozenFriend.name); return; }
    if (G.carriedBaby) { dropCarriedBaby(); return; }
    if (G.nearCarryBaby) { pickupBabyTarget(G.nearCarryBaby); return; }
    if (G.regionId === "moon" && G.moonObj && Math.hypot(G.player.x - G.moonObj.returnPos.x, G.player.z - G.moonObj.returnPos.z) < 9.5) { if (MP) MP.handleMoonReturnBoard(); else launchReturnToEarth(true); return; }
    if (G.regionId === "miniworld" && G.miniWorldObj) {
      const mw = G.miniWorldObj;
      if (G.nearMiniReturn) { startMiniWorldVortexTravel(false); return; }
      if (G.miniActivity) { dismountMiniCreature(false); return; }
      if (G.nearMiniFerris && mw.ferrisWheel) {
        if (G.miniMount) dismountMiniCreature(true);
        // Find gondola closest to bottom loading deck (sin(a) ~ -1)
        let bestIdx = 0, bestY = 999;
        mw.ferrisWheel.gondolas.forEach((gd, gi) => {
          const gy = Math.sin(gd.baseAng + mw.ferrisWheel.angle);
          if (gy < bestY) { bestY = gy; bestIdx = gi; }
        });
        G.miniActivity = { type: "ferris", gondolaIdx: bestIdx };
        playMagicalChime(659.25, 0.5);
        refreshControlCluster(); updateMiniWorldHudUI();
        toast("Boarded the Enchanted Fairy Ferris Wheel! Enjoy the 24m panoramic sky view (Tap ACT or DISMOUNT to exit)!");
        return;
      }
      if (G.nearMiniSwing && mw.magicSwing) {
        if (G.miniMount) dismountMiniCreature(true);
        mw.magicSwing.angVel = 0.045;
        G.miniActivity = { type: "swing" };
        playMagicalChime(587.33, 0.45);
        refreshControlCluster(); updateMiniWorldHudUI();
        toast("Sitting on the Giant Magic Swing! Push joystick forward/back to swing higher (Tap ACT or DISMOUNT to hop off)!");
        return;
      }
      if (G.nearMiniSlide && mw.rainbowSlide) {
        if (G.miniMount) dismountMiniCreature(true);
        G.miniActivity = { type: "slide", t: 0 };
        playSFX("vortex");
        refreshControlCluster(); updateMiniWorldHudUI();
        toast("WHOOOOSH!! Sliding down the Rainbow Crystal Water-Slide into the Dew Pond!");
        return;
      }
      if (G.nearMiniCannon && mw.petalCannon && mw.petalCannon.cd === 0) {
        if (G.miniMount) dismountMiniCreature(true);
        mw.petalCannon.cd = 60;
        G.player.x = mw.petalCannon.x; G.player.z = mw.petalCannon.z; G.player.y = 4.6;
        G.player.vy = 0.68;
        G.miniActivity = { type: "cannon_flight", vx: mw.petalCannon.dirX * 0.72, vz: mw.petalCannon.dirZ * 0.72, t: 0 };
        playSFX("boom");
        playMagicalChime(880, 0.6);
        for (let k = 0; k < 16; k++) {
          const cols = [0xec4899, 0xfacc15, 0x22d3ee, 0x4ade80, 0xc084fc];
          const pt = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.34), new THREE.MeshBasicMaterial({ color: cols[k % cols.length] }));
          pt.position.set(mw.petalCannon.x, 4.6, mw.petalCannon.z); G.exteriorGroup.add(pt);
          G.particles.push({ mesh: pt, vx: (Math.random() - 0.5) * 0.5, vy: 0.25 + Math.random() * 0.35, vz: (Math.random() - 0.5) * 0.5, life: 45, shrink: true });
        }
        toast("BOOM!! BLASTED ACROSS THE MYSTERIOUS WORLD BY THE FLOWER-PETAL CANNON!!");
        return;
      }
      if (G.nearMiniFishing && mw.fishingPier && mw.fishingPier.cd === 0) {
        mw.fishingPier.cd = 65;
        const catches = [
          { name: "Glowing Golden Starfish", val: 1200, col: 0xfacc15 },
          { name: "Miniature Rainbow Jellyfish", val: 1800, col: 0xe879f9 },
          { name: "Crystal Moon-Koi Fish", val: 2500, col: 0x22d3ee },
          { name: "Sunken Fairy Diamond Crown", val: 4000, col: 0x4ade80 }
        ];
        const ct = catches[Math.floor(Math.random() * catches.length)];
        G.player.money += ct.val;
        playSFX("splash");
        setTimeout(() => playMagicalChime(987.77, 0.5), 140);
        for (let k = 0; k < 10; k++) {
          const sp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), new THREE.MeshBasicMaterial({ color: ct.col }));
          sp.position.set(mw.fishingPier.waterX, 0.35, mw.fishingPier.waterZ); G.exteriorGroup.add(sp);
          G.particles.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.28, vy: 0.24 + Math.random() * 0.24, vz: (Math.random() - 0.5) * 0.28, life: 36, shrink: true });
        }
        updateHUD();
        toast(`MAGICAL CATCH!! Reeled in a ${ct.name} (+$${ct.val.toLocaleString()})!`);
        return;
      }
      if (G.nearMiniSpire && mw.spire) {
        // UNLEASH CRYSTAL SYMPHONY SHOCKWAVE!
        const swRing = new THREE.Mesh(
          new THREE.RingGeometry(2.5, 4.2, 36),
          new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        swRing.rotation.x = -Math.PI / 2; swRing.position.set(mw.spire.x, 1.2, mw.spire.z);
        G.exteriorGroup.add(swRing);
        G.miniShockwaves.push({ mesh: swRing, scale: 1.0, life: 68 });
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => setTimeout(() => playMagicalChime(f, 0.6), idx * 95));
        for (let k = 0; k < 20; k++) {
          const col = k % 2 === 0 ? 0x22d3ee : 0xe879f9;
          const fw = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: col }));
          fw.position.set(mw.spire.x, 14, mw.spire.z); G.exteriorGroup.add(fw);
          G.particles.push({ mesh: fw, vx: (Math.random() - 0.5) * 0.65, vy: 0.25 + Math.random() * 0.45, vz: (Math.random() - 0.5) * 0.65, life: 55, shrink: true });
        }
        toast("CRYSTAL SYMPHONY UNLEASHED!! Aurora Shockwave pulsing across the Mysterious World!");
        return;
      }
      if (G.nearMiniWatch && mw.pocketWatch && mw.pocketWatch.cd === 0) {
        mw.pocketWatch.spinBoost = 95;
        mw.pocketWatch.cd = 120;
        G.player.money += 1000;
        playSFX("vortex");
        updateHUD();
        toast("WOUND THE GIANT POCKET WATCH!! Time Hands Spinning Wildly (+$1,000 Time Bonus)!");
        return;
      }
      if (G.nearMiniTeacup && mw.giantTeacup && mw.giantTeacup.cd === 0) {
        mw.giantTeacup.cd = 90;
        G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
        G.miniBuffs.speedUntil = Date.now() + 20000;
        G.miniBuffs.jumpUntil = Date.now() + 20000;
        playMagicalChime(783.99, 0.55);
        updateHUD();
        toast("SIPPED FAIRY NECTAR TEA!! 100% Healed + 20s Speed & Mega-Jump Boost!");
        return;
      }
      if (G.nearMiniChess && mw.chessBoardCenter && mw.chessBoardCenter.cd === 0) {
        mw.chessBoardCenter.cd = 110;
        mw.chessPieces.forEach(cp => {
          cp.timer = 2;
          cp.leapBoost = 38;
        });
        G.player.money += 1500;
        playSFX("vortex");
        updateHUD();
        toast("WIZARD'S GAMBIT!! All Giant Chess Pieces Leaped & Shuffled (+$1,500)!");
        return;
      }
      if (G.nearMiniDandelion) {
        if (G.miniMount) dismountMiniCreature(true);
        const dn = G.nearMiniDandelion;
        G.player.y = Math.max(G.player.y + 2.0, 13.5);
        G.player.vy = 0.08;
        const chute = new THREE.Group();
        const stemC = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75, 5), new THREE.MeshBasicMaterial({ color: 0xf8fafc })); stemC.position.y = 0.55;
        const puffC = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85, side: THREE.DoubleSide })); puffC.position.y = 0.92;
        chute.add(stemC, puffC);
        G.exteriorGroup.add(chute);
        G.miniActivity = { type: "parachute", chuteMesh: chute };
        playMagicalChime(1046.5, 0.55);
        refreshControlCluster(); updateMiniWorldHudUI();
        toast("GRABBED GIANT DANDELION PARACHUTE!! Steer with joystick to float gracefully over the jungle!");
        return;
      }
      if (G.nearMiniLollipop && G.nearMiniLollipop.cd === 0) {
        G.nearMiniLollipop.cd = 100;
        G.miniBuffs.speedUntil = Date.now() + 22000;
        G.player.money += 500;
        playMagicalChime(1174.66, 0.45);
        updateHUD();
        toast("SWEET LOLLIPOP SUGAR RUSH!! 22s Turbo Speed + $500 Candy Bonus!");
        return;
      }
      if (G.nearMiniLotus && mw.pondLotus && mw.pondLotus.cd === 0) {
        mw.pondLotus.cd = 100;
        const wishes = [
          () => { G.player.money += 2000; updateHUD(); toast("LOTUS WISH GRANTED: Shower of Fairy Gold (+$2,000)!"); },
          () => { G.miniBuffs.jumpUntil = Date.now() + 25000; G.player.vy = 0.55; toast("LOTUS WISH GRANTED: Feather-Float Mega Jump Boost (25s)!"); },
          () => { G.player.hp = 100; G.player.stamina = 100; G.miniBuffs.speedUntil = Date.now() + 25000; updateHUD(); toast("LOTUS WISH GRANTED: 100% Elixir + 25s Fairy Speed!"); }
        ];
        playSFX("vortex");
        wishes[Math.floor(Math.random() * wishes.length)]();
        return;
      }
      if (G.nearMiniFruit) {
        const fr = G.nearMiniFruit;
        playMagicalChime(659.25, 0.5);
        if (fr.name.includes("Strawberry")) {
          G.miniBuffs.speedUntil = Date.now() + 22000;
          toast("TASTED GIANT STRAWBERRY!! Berry Super-Speed Activated (22s)!");
        } else if (fr.name.includes("Watermelon")) {
          G.miniBuffs.jumpUntil = Date.now() + 22000;
          toast("TASTED GIANT WATERMELON!! Super-Bounce Jump Activated (22s)!");
        } else if (fr.name.includes("Apple")) {
          G.player.money += 3000; G.player.hp = 100; updateHUD();
          toast("TASTED COLOSSAL GOLDEN APPLE!! Golden Blessing (+$3,000 & 100% HP)!");
        } else if (fr.name.includes("Mango")) {
          G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100; G.miniBuffs.speedUntil = Date.now() + 18000; updateHUD();
          toast("TASTED GIANT TROPICAL MANGO!! Full Energy + Mango Breeze Speed!");
        } else {
          G.player.money += 1200; G.miniBuffs.jumpUntil = Date.now() + 18000; updateHUD();
          toast("TASTED GIANT GLOWING BERRIES!! Starlight Aura (+$1,200 & Mega Jump)!");
        }
        return;
      }
      if (G.nearMiniGiant) {
        const gg = G.nearMiniGiant;
        if (!gg.greetCd || gg.greetCd <= 0) {
          gg.greetCd = 160;
          G.player.money += 2000;
          playMagicalChime(261.63, 0.85);
          setTimeout(() => playMagicalChime(392.0, 0.75), 180);
          for (let k = 0; k < 14; k++) {
            const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: gg.type === "golem" ? 0x2dd4bf : 0xc084fc }));
            sp.position.set(gg.mesh.position.x, 6.0, gg.mesh.position.z); G.exteriorGroup.add(sp);
            G.particles.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.45, vy: 0.2 + Math.random() * 0.35, vz: (Math.random() - 0.5) * 0.45, life: 45, shrink: true });
          }
          updateHUD();
          toast(`${gg.name.toUpperCase()} BOWS PEACEFULLY TO YOU!! Received Titan's Crystal Blessing (+$2,000)!`);
          return;
        }
      }
      if (G.nearMiniUlta && mw.ultaShrine) {
        mw.ultaShrine.active = !mw.ultaShrine.active;
        if (mw.skyUni && mw.skyUni.uUlta) mw.skyUni.uUlta.value = mw.ultaShrine.active ? 1.0 : 0.0;
        playSFX("vortex");
        updateMiniWorldHudUI();
        toast(mw.ultaShrine.active
          ? "ULTA-PULTA REALITY SURGE ON!! Low-Gravity Bounces, Prismatic Glare & Wonderland Chaos!"
          : "Ulta-Pulta Reality Surge OFF — Restored Calm Twilight!");
        return;
      }
      if (G.nearMiniRubik && mw.rubikCube && mw.rubikCube.cd === 0) {
        mw.rubikCube.scrambleT = 95;
        mw.rubikCube.cd = 180;
        G.player.money += 2500;
        playSFX("vortex");
        playMagicalChime(783.99, 0.55);
        for (let k = 0; k < 14; k++) {
          const cols = [0xef4444, 0x3b82f6, 0x22c55e, 0xfacc15, 0xe879f9];
          const sm = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshBasicMaterial({ color: cols[k % cols.length] }));
          sm.position.set(mw.rubikCube.x, 4.5, mw.rubikCube.z); G.exteriorGroup.add(sm);
          G.particles.push({ mesh: sm, vx: (Math.random() - 0.5) * 0.45, vy: 0.18 + Math.random() * 0.35, vz: (Math.random() - 0.5) * 0.45, life: 45, shrink: true });
        }
        updateHUD();
        toast("COSMIC MAGIC CUBE SCRAMBLED!! Reality Shockwave Reward (+$2,500)!");
        return;
      }
      if (G.nearMiniChest && mw.treasureChest && !mw.treasureChest.opened) {
        mw.treasureChest.opened = true;
        G.player.money += 5000;
        playSFX("vortex");
        updateHUD();
        toast("ANCIENT CRYSTAL CAVE TREASURE OPENED!! Found Fairy Gold (+$5,000)!");
        return;
      }
      if (G.nearMiniHourglass && mw.hourglass) {
        mw.hourglass.slowMo = !mw.hourglass.slowMo;
        mw.hourglass.targetFlip += Math.PI;
        playSFX("vortex");
        toast(mw.hourglass.slowMo ? "HOURGLASS FLIPPED: MYSTIC SLOW-MOTION TIME WARP ON!" : "HOURGLASS FLIPPED: NORMAL TIME RESTORED!");
        return;
      }
      if (G.nearMiniFaceTree && mw.faceTree) {
        const ft = mw.faceTree;
        const msg = !ft.blessed ? GUARDIAN_RIDDLES[0] : GUARDIAN_RIDDLES[1 + Math.floor(Math.random() * 3)];
        if (!ft.blessed) { ft.blessed = true; G.player.money += 1500; updateHUD(); }
        playMagicalChime(523.25, 0.55);
        setTimeout(() => playMagicalChime(783.99, 0.55), 140);
        toast(msg);
        return;
      }
      if (G.nearMiniLanterns && mw.lanternCircle) {
        mw.lanternCircle.moodIdx = (mw.lanternCircle.moodIdx + 1) % MINI_SKY_MOODS.length;
        const md = MINI_SKY_MOODS[mw.lanternCircle.moodIdx];
        if (mw.skyUni) {
          mw.skyUni.uMoodA.value.setHex(md.a); mw.skyUni.uMoodB.value.setHex(md.b);
          mw.skyUni.uAurA.value.setHex(md.aa); mw.skyUni.uAurB.value.setHex(md.ab);
        }
        G.scene.background.setHex(md.fog);
        if (G.scene.fog) G.scene.fog.color.setHex(md.fog);
        if (G.sunLight) G.sunLight.color.setHex(md.sun);
        playMagicalChime(880, 0.5);
        toast(`FAIRY LANTERN SKY MAGIC -> ${md.name.toUpperCase()}!`);
        return;
      }
      if (G.nearMiniRelic && !G.nearMiniRelic.found) {
        const rel = G.nearMiniRelic;
        rel.found = true;
        rel.group.visible = false;
        G.player.money += 2000;
        playSFX("vortex");
        const foundCnt = mw.mysteryRelics.filter(r => r.found).length;
        updateHUD();
        toast(`MYSTERY RELIC (${foundCnt}/6): ${rel.title} — ${rel.lore} (+$2,000!)`);
        return;
      }
      if (G.nearMiniMirror) {
        const mp = G.nearMiniMirror;
        playSFX("vortex");
        if (G.miniMount) { G.miniMount.x = mp.targetX; G.miniMount.z = mp.targetZ; }
        G.player.x = mp.targetX; G.player.z = mp.targetZ; G.player.y = getExteriorGroundY(mp.targetX, mp.targetZ) + (G.miniMount && G.miniMount.type === "bee" ? 1.2 : 0);
        toast(`SECRET FAIRY MIRROR WARP -> Teleported across the Mysterious Jungle!`);
        return;
      }
      if (G.nearMiniHutBed) { sleepInMiniHut(); return; }
      if (G.nearMiniHutDoor) { toggleMiniHutDoor(); return; }
      if (G.nearMiniCreature && !G.miniMount) { mountMiniCreature(G.nearMiniCreature); return; }
      if (G.miniMount) { dismountMiniCreature(false); return; }
    }
    if (G.nearMysteriousInnerDoor) { startInnerTreeDoorSequence(G.nearMysteriousInnerDoor); return; }
    if (G.nearMysteriousTree) {
      if (isPlayerAntSized()) toast("Walk INSIDE the open tree root hollow to reach the Secret Inner Magic Door!");
      else { playSFX("scan_fail"); toast("TOO BIG! Visit HQ LABS & drink the ANT-SIZE Chemical so you can walk inside the tree hollow!"); }
      return;
    }
    if (G.nearFriendVehicle && !G.player.inCar && !G.player.ridingDriver) { boardFriendVehicle(G.nearFriendVehicle.name); return; }
    if (G.nearBusStop) { openBusStopMenu(G.nearBusStop); return; }
    if (G.nearBuilding) { enterBuilding3D(G.nearBuilding); return; }
    if (G.nearCustomHouse) { enterBuilding3D({ id: G.nearCustomHouse.id, name: G.nearCustomHouse.houseName, type: "home_starter", interior: "starter_home" }); return; }
    if (G.nearNpc) toast(`${G.nearNpc.name} (${G.nearNpc.role}): "${G.nearNpc.dialog}"`);
  };

  function openBuildingMenu(type, title) {
    const pm = G.worldState.settings.priceMultiplier || 1;
    if (type === "bank") { openBankApp(true); }
    else if (type === "gun_shop") {
      openModal("TACTICAL GUN & AMMO SHOP", DATA.WEAPONS.map(w => {
        const owned = G.player.weapons.includes(w.id);
        return `<div class="item-card"><div><h4>${w.name}</h4><p>${w.explosive ? 'Explosive RPG-7 Launcher' : 'Sculpted 3D Weapon'}</p></div>
          <button class="btn-secondary" onclick="buyWeapon('${w.id}', ${w.price})">${owned ? 'EQUIP' : '$' + w.price.toLocaleString()}</button></div>`;
      }).join(""));
    } else if (type === "dress_shop" || type === "salon" || type === "jewelry_shop") {
      let html = `<h4 style="color:#f472b6;font-size:11.5px;margin-bottom:7px;">CHARACTER GENDER &amp; STYLE (3D MODEL)</h4>
        <div class="item-card"><div><h4>Current Character: ${G.player.gender.toUpperCase()}</h4><p>Switch between Male &amp; Female 3D models live!</p></div>
        <div style="display:flex;gap:6px;"><button class="btn-secondary" onclick="setPlayerGender('male');closeModal();">MALE</button><button class="btn-secondary" style="border-color:#f472b6;color:#f9a8d4;" onclick="setPlayerGender('female');closeModal();">FEMALE</button></div></div>
        <h4 style="color:#38bdf8;font-size:11.5px;margin:10px 0 7px;">3D EYEWEAR &amp; FPS GLASSES</h4>`;
      DATA.GLASSES.forEach(g => {
        const active = G.player.glasses === g.id;
        html += `<div class="item-card"><div><h4>${g.name}</h4><p>${g.desc}</p></div>
          <button class="btn-secondary" onclick="equipGlasses('${g.id}', ${g.price});closeModal();">${active ? 'EQUIPPED' : (g.price === 0 || G.player.isVIP ? 'WEAR' : '$' + g.price.toLocaleString())}</button></div>`;
      });
      html += `<h4 style="color:#facc15;font-size:11.5px;margin:11px 0 7px;">DESIGNER OUTFITS</h4>`;
      DATA.DRESSES.forEach((d, idx) => {
        html += `<div class="item-card"><div><h4>${d.name}</h4><p>Luxury 3D Suit</p></div>
          <div><span class="price-tag">$${Math.round(d.price * pm).toLocaleString()}</span> <button class="btn-secondary" onclick="buyDress(${idx})">WEAR</button></div></div>`;
      });
      openModal(title.toUpperCase(), html);
    } else if (type === "car_shop" || type === "suv_shop") {
      let html = `<p style="color:#94a3b8;margin-bottom:9px;font-size:11.5px;">Plate: <b>${G.player.plate}</b> | Bikes include Automatic 3D Helmet! Vehicles stay parked when you exit!</p>`;
      DATA.VEHICLES.forEach((v, idx) => {
        if (type === "suv_shop" && v.cat !== "suv" && !v.bike) return;
        const pr = Math.round(v.price * pm), owned = G.player.cars.includes(v.name);
        html += `<div class="item-card"><div><h4>${v.name} ${v.bike ? '[2-WHEELER + HELMET]' : ''}</h4><p>Top Speed: ${Math.round(v.speed * 180)} km/h | ${v.cat.toUpperCase()}</p></div>
          <div style="text-align:right"><div class="price-tag">${owned ? 'OWNED' : '$' + pr.toLocaleString()}</div>
          <button class="btn-secondary" style="margin-top:4px" onclick="buyVehicle(${idx})">${owned ? 'DRIVE OUT' : 'BUY'}</button></div></div>`;
      });
      openModal(title.toUpperCase(), html);
    } else if (type === "garage") {
      openModal("CAR MOD, REPAINT & WASH", `
        <div class="item-card"><div><h4>Repaint Vehicle &amp; Clear Police</h4></div><input type="color" id="modPaintColor" value="#38bdf8" style="width:44px;height:32px;border:none;background:none;"><button class="btn-secondary" onclick="applyCarMod('paint')">REPAINT ($2K)</button></div>
        <div class="item-card"><div><h4>Twin-Turbo NOS Upgrade</h4><p>+25% Top Speed &amp; Blue Exhaust Flames</p></div><button class="btn-secondary" onclick="applyCarMod('nos')">INSTALL ($15K)</button></div>`);
    } else if (type === "bunker") {
      openModal("UNDERGROUND BUNKER & CHOP SHOP", `
        <div class="item-card"><div><h4>Sell Stolen Car (Chop Shop)</h4><p>+$22,000 Payout</p></div><button class="btn-primary" style="width:auto;padding:7px 12px;" onclick="sellStolenCar()">SELL (+$22K)</button></div>
        <div class="item-card"><div><h4>Police Signal Jammer</h4></div><button class="btn-secondary" onclick="clearBunkerPolice()">CLEAR COPS</button></div>
        <div class="item-card"><div><h4>Smuggling Contract</h4><p>+$45,000 • 2-Star Risk</p></div><button class="btn-danger" onclick="commitHeist('Underworld Contract', 45000, 2)">RUN JOB</button></div>`);
    } else if (type === "real_estate") {
      openModal("REAL ESTATE & HOME ARCHITECT", `
        <div class="item-card"><div><h4>Live 3D Home Customizer</h4><p>Edit paint, floors (1–3), pool, garage, helipad &amp; neon trim!</p></div><button class="btn-primary cyan" style="width:auto;padding:7px 12px;" onclick="closeModal();openHomeEditor();">OPEN EDITOR</button></div>
        <div class="item-card"><div><h4>Xyrox 5-Star Hotel Business</h4><p>Passive daily income</p></div><button class="btn-secondary" onclick="buyBusiness('Xyrox 5-Star Hotel', 2000000)">$2,000,000</button></div>`);
    } else if (type === "gov_office") {
      openModal("CITY HALL & LICENSE OFFICE", `
        <div class="item-card"><div><h4>Driving License</h4><p>${G.player.licenses.driving ? 'APPROVED' : 'REQUIRED'}</p></div><button class="btn-secondary" onclick="buyLicense('driving', 500)">$500</button></div>
        <div class="item-card"><div><h4>Flying License (Heli &amp; Jet)</h4><p>${G.player.licenses.flying ? 'APPROVED' : 'REQUIRED'}</p></div><button class="btn-secondary" onclick="buyLicense('flying', 5000)">$5,000</button></div>
        <div class="item-card"><div><h4>Custom Plate (${G.player.plate})</h4></div><input id="customPlateInp" placeholder="ANWAR 01" style="width:105px;padding:6px;border-radius:6px;background:#0b1120;color:#fff;border:1px solid #334155;"><button class="btn-secondary" onclick="setCustomPlate()">SET ($2.5K)</button></div>`);
    } else {
      openModal(title.toUpperCase(), `
        <div class="item-card"><div><h4>Express Courier Delivery</h4></div><button class="btn-primary" style="width:auto;padding:7px 12px" onclick="doQuickJob('Delivery', 3000)">+$3,000</button></div>
        <div class="item-card"><div><h4>Fast Taxi Service</h4></div><button class="btn-primary" style="width:auto;padding:7px 12px" onclick="doQuickJob('Fast Taxi', 6000)">+$6,000</button></div>
        <div class="item-card"><div><h4>Police Bounty Hunt</h4></div><button class="btn-primary" style="width:auto;padding:7px 12px" onclick="doQuickJob('Bounty Hunt', 12000)">+$12,000</button></div>
        <div class="item-card"><div><h4>Hyper / Xyrox Circuit Race</h4></div><button class="btn-primary" style="width:auto;padding:7px 12px" onclick="doQuickJob('Street Race', 18000)">+$18,000</button></div>`);
    }
  }

  window.buyWeapon = function(id, price) {
    if (!G.player.weapons.includes(id)) { if (G.player.money < price && !G.player.isVIP) return toast("Not enough cash!"); if (!G.player.isVIP) G.player.money -= price; G.player.weapons.push(id); }
    selectWeapon(id); updateHUD(); closeModal();
  };
  window.sellStolenCar = function() { G.player.money += 22000; playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast("Chop Shop paid +$22,000!"); closeModal(); };
  window.buyVehicle = function(idx) {
    const v = DATA.VEHICLES[idx], pr = Math.round(v.price * (G.worldState.settings.priceMultiplier || 1));
    if (G.player.cars.includes(v.name)) { G.player.stolenCar = false; mountVehicle3D(v); closeModal(); updateHUD(); return; }
    if (v.cat === "air" && !G.player.licenses.flying && !G.player.isVIP) return toast("Need Flying License from City Hall!");
    if (G.player.money < pr) return toast("Not enough cash!");
    if (G.player.inCar && !G.player.stolenCar) {
      const prevV = G.player.inCar;
      G.player.parkedVehicles = (G.player.parkedVehicles || []).filter(pv => pv.name !== prevV.name || pv.region !== G.regionId);
      G.player.parkedVehicles.push({
        id: "pv_" + Date.now(), name: prevV.name, color: prevV.color, plate: G.player.plate,
        region: G.regionId, x: Number((G.player.x + 5).toFixed(2)), z: Number((G.player.z + 4).toFixed(2)), rotY: G.player.rotY, tinyScale: 1.0
      });
      rebuildParkedVehicles3D();
    }
    G.player.money -= pr; G.player.cars.unshift(v.name); G.player.stolenCar = false;
    mountVehicle3D(v); playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast(`Purchased 3D ${v.name}! Tap VIEW for its custom interior cockpit!`); closeModal();
  };
  window.applyCarMod = function(type) {
    if (type === "paint") { if (G.player.money < 2000 && !G.player.isVIP) return toast("Need $2,000!"); if (!G.player.isVIP) G.player.money -= 2000; G.player.wanted = 0; deactivatePolice(); toast("Repainted & Cleared Police!"); }
    else if (type === "nos") { if (G.player.money < 15000 && !G.player.isVIP) return toast("Need $15,000!"); if (!G.player.isVIP) G.player.money -= 15000; toast("Twin-Turbo NOS Installed!"); }
    syncPlayerToWorld(); updateHUD(); closeModal();
  };
  window.buyDress = function(idx) {
    const d = DATA.DRESSES[idx]; if (G.player.money < d.price && !G.player.isVIP) return toast("Need cash!");
    if (!G.player.isVIP) G.player.money -= d.price; G.player.outfitColor = d.color;
    if (G.player.custom) G.player.custom.outfitColor = d.color;
    rebuildPlayerCharacterMesh();
    syncPlayerToWorld(); updateHUD(); toast(`Wearing ${d.name}`); closeModal();
  };
  window.buyLicense = function(type, cost) { if (G.player.licenses[type]) return toast("Already Approved!"); if (G.player.money < cost) return toast("Need cash!"); G.player.money -= cost; G.player.licenses[type] = true; syncPlayerToWorld(); updateHUD(); toast(`${type.toUpperCase()} License Approved!`); closeModal(); };
  window.setCustomPlate = function() { const val = (document.getElementById("customPlateInp").value || "").trim().toUpperCase(); if (!val) return; if (G.player.money < 2500 && !G.player.isVIP) return toast("Need $2,500!"); if (!G.player.isVIP) G.player.money -= 2500; G.player.plate = val.slice(0, 10); syncPlayerToWorld(); updateHUD(); toast(`Plate: ${G.player.plate}`); closeModal(); };
  window.doQuickJob = function(name, reward) { G.player.money += reward; playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast(`${name} Complete! +$${reward.toLocaleString()}`); closeModal(); };
  window.buyBusiness = function(name, cost) { if (G.player.money < cost) return toast("Need cash!"); G.player.money -= cost; G.player.businesses.push(name); playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast(`Purchased ${name}!`); closeModal(); };

  function toggleRadio() {
    G.player.radioOn = !G.player.radioOn;
    if (G.player.radioOn) {
      ensureAudio(); toast("Xyrox FM Radio: ON");
      const notes = [261.6, 329.6, 392.0, 523.2, 440.0, 392.0]; let step = 0;
      G.radioInterval = setInterval(() => {
        if (!G.player.radioOn || !G.audioCtx || G.paused) return;
        const osc = G.audioCtx.createOscillator(), g = G.audioCtx.createGain();
        osc.type = "triangle"; osc.frequency.value = notes[step % notes.length];
        g.gain.setValueAtTime(0.035 * (G.prefs.radioVol || 0.45), G.audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, G.audioCtx.currentTime + 0.3);
        osc.connect(g); g.connect(G.audioCtx.destination); osc.start(); osc.stop(G.audioCtx.currentTime + 0.32); step++;
      }, 370);
    } else { clearInterval(G.radioInterval); toast("Radio FM: OFF"); }
    updateDrDrivingDashUI();
  }
  window.toggleRadio = toggleRadio;

  // ---------------- VIP PHONE (20 APPS) vs PUBLIC CITIZEN PHONE (8 APPS) ----------------
  const VIP_PHONE_APPS = [
    { name: "Xyrox Bank", ico: "bank", fn: () => openBankApp(false) },
    { name: "VIP Car", ico: "car", fn: () => toggleVehicle() },
    { name: "Your House", ico: "home", fn: () => { togglePhone(); openHomeEditor(); } },
    { name: "My Homes", ico: "home", fn: () => openVIPHomeTeleport() },
    { name: "Space Center", ico: "rocket", fn: () => { togglePhone(); gpsToSpaceCenter(); } },
    { name: "HQ Labs", ico: "flask", fn: () => { togglePhone(); gpsToHQLabs(); } },
    { name: "Airport GPS", ico: "plane", fn: () => { const ap = getRegion().buildings.find(b => b.type === "airport"); if (ap) { setGPSWaypoint(ap.x, ap.z); togglePhone(); toast("GPS set to Int'l Airport!"); } } },
    { name: "VIP Cheats", ico: "keypad", fn: () => openCheatApp() },
    { name: "Big Map", ico: "map", fn: () => { togglePhone(); toggleGTAMenu("map"); } },
    { name: "Stocks", ico: "chart", fn: () => openStocksApp() },
    { name: "Eyewear", ico: "glasses", fn: () => openBuildingMenu("dress_shop", "VIP Eyewear") },
    { name: "Radio FM", ico: "radio", fn: () => toggleRadio() },
    { name: "Business", ico: "briefcase", fn: () => { G.player.money += 750000; playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast("Collected $750,000 VIP profit!"); } },
    { name: "Heli Call", ico: "heli", fn: () => { mountVehicle3D(DATA.VEHICLES.find(v => v.heli) || DATA.VEHICLES[0]); updateHUD(); } },
    { name: "Live News", ico: "news", fn: () => openNewsApp() },
    { name: "Rich List", ico: "trophy", fn: () => openLeaderboard() },
    { name: "Drone Cam", ico: "drone", fn: () => { G.player.camMode = G.player.camMode === 2 ? 0 : 2; toast("Toggled Drone View"); } },
    { name: "No Police", ico: "shield", fn: () => { G.player.wanted = 0; deactivatePolice(); if (G.player.jailed) releaseFromJail(); updateHUD(); toast("VIP Police Clearance!"); } },
    { name: "Gun Shop", ico: "gun", fn: () => openBuildingMenu("gun_shop", "VIP Armory") },
    { name: "Garage Park", ico: "key", fn: () => { togglePhone(); parkCarInHomeGarage(); } },
    { name: "Camera", ico: "camera", fn: () => { G.renderer.render(G.scene, G.camera); G.player.gallery.unshift(G.renderer.domElement.toDataURL("image/jpeg", 0.55)); toast("3D Snapshot saved!"); } },
    { name: "Quick Save", ico: "save", fn: () => { syncPlayerToWorld(); toast("Saved & Synced Live!"); } }
  ];
  const PUBLIC_PHONE_APPS = [
    { name: "Buy Maps", ico: "map", fn: () => openBuyMapsApp() },
    { name: "Your House", ico: "home", fn: () => { togglePhone(); openHomeEditor(); } },
    { name: "Shops", ico: "shop", fn: () => openShopDirectory() },
    { name: "Cheats", ico: "keypad", fn: () => openCheatApp() },
    { name: "Bank", ico: "bank", fn: () => openBankApp(false) },
    { name: "Space Center", ico: "rocket", fn: () => { togglePhone(); gpsToSpaceCenter(); } },
    { name: "HQ Labs", ico: "flask", fn: () => { togglePhone(); gpsToHQLabs(); } },
    { name: "Taxi Job", ico: "taxi", fn: () => { const th = getRegion().buildings.find(b => b.type === "taxi_hq"); if (th) { setGPSWaypoint(th.x, th.z); togglePhone(); toast("GPS set to Taxi Service HQ!"); } } },
    { name: "Airport", ico: "plane", fn: () => { const ap = getRegion().buildings.find(b => b.type === "airport"); if (ap) { setGPSWaypoint(ap.x, ap.z); togglePhone(); toast("GPS set to Int'l Airport!"); } } },
    { name: "News", ico: "news", fn: () => openNewsApp() },
    { name: "Save", ico: "save", fn: () => { syncPlayerToWorld(); toast("Progress Saved!"); } }
  ];

  window.togglePhone = function() {
    const pm = document.getElementById("phoneModal");
    if (pm.style.display === "flex") { pm.style.display = "none"; return; }
    document.getElementById("phoneHeaderTitle").textContent = G.player.isVIP ? "XYROX VIP OS" : "CITIZEN PHONE";
    const grid = document.getElementById("phoneGrid"); grid.innerHTML = "";
    (G.player.isVIP ? VIP_PHONE_APPS : PUBLIC_PHONE_APPS).forEach(app => {
      const div = document.createElement("div"); div.className = "app-icon";
      div.innerHTML = `<div class="ico"><span class="svg-ico svg-lg">${ICO[app.ico] || ICO.star}</span></div><span>${app.name}</span>`;
      div.onclick = () => app.fn(); grid.appendChild(div);
    });
    pm.style.display = "flex";
  };

  function openVIPHomeTeleport() {
    openModal("ANWAR'S LUXURY HOMES", `
      <div class="item-card"><div><h4>Anwar Royal Villa (Editable Home #1)</h4><p>Custom Floors, Garage, GLSL Pool &amp; King Bed</p></div>
        <button class="btn-primary" style="width:auto;padding:7px 14px;" onclick="closeModal();togglePhone();enterBuilding3D(window.XYROX_DATA.REGIONS.xyrox.buildings[0]);">ENTER HOME</button></div>
      <div class="item-card"><div><h4>Anwar Sky Penthouse (Home #2)</h4><p>Panoramic Skyline View, Dark Marble, King Bed</p></div>
        <button class="btn-primary" style="width:auto;padding:7px 14px;" onclick="closeModal();togglePhone();enterBuilding3D(window.XYROX_DATA.REGIONS.xyrox.buildings[1]);">ENTER HOME</button></div>`);
  }
  function openBuyMapsApp() {
    let html = `<p style="font-size:11.5px;color:#94a3b8;margin-bottom:9px;">Buy Zone Maps to unlock them on your GPS!</p>`;
    DATA.REGIONS.xyrox.zones.forEach(z => {
      const owned = G.player.isVIP || G.player.unlockedZones.includes(z.name);
      html += `<div class="item-card"><div><h4>${z.name}</h4><p>${owned ? 'UNLOCKED' : 'Locked Map Zone'}</p></div>
        ${owned ? `<button class="btn-secondary" onclick="setGPSWaypointFromUI(${z.x},${z.z},'${z.name}')">SET GPS</button>`
                : `<button class="btn-primary" style="width:auto;padding:6px 12px;font-size:11px;" onclick="buyZoneMap('${z.name}', ${z.mapPrice})">BUY $${z.mapPrice}</button>`}</div>`;
    });
    openModal("CITY MAPS & GPS STORE", html);
  }
  window.buyZoneMap = function(zName, price) { if (G.player.money < price) return toast("Not enough cash!"); G.player.money -= price; G.player.unlockedZones.push(zName); playSFX("cash"); syncPlayerToWorld(); updateHUD(); openBuyMapsApp(); toast(`Unlocked ${zName}!`); };
  window.setGPSWaypointFromUI = function(x, z, name) { setGPSWaypoint(x, z, name); closeModal(); toast(`GPS set to ${name}`); };
  function openShopDirectory() {
    const shops = getRegion().buildings.filter(b => ["hq_labs", "taxi_hq", "car_shop", "suv_shop", "dress_shop", "gun_shop", "bank", "airport", "jobs"].includes(b.type));
    openModal(`${getRegion().name} DIRECTORY`, shops.map(b => `<div class="item-card"><div><h4>${b.name}</h4><p>Walk-in 3D Interior</p></div><button class="btn-secondary" onclick="setGPSWaypointFromUI(${b.x},${b.z},'${b.name}')">GPS ROUTE</button></div>`).join(""));
  }

  window.clearBunkerPolice = function() {
    G.player.wanted = 0; deactivatePolice(); updateHUD(); toast("Police wanted level cleared!"); closeModal();
  };
  window.openBankApp = function openBankApp(atBank = false) {
    const st = window.XyroxSync.getState(), others = Object.keys(st.players).filter(n => n !== G.player.name);
    const pOpts = (others.length ? others : ["Anwar Sath"]).map(n => `<option value="${n}">${n}</option>`).join("");
    const myCars = (G.player.cars || []).map(c => `<option value="${c}">${c}</option>`).join("");
    const txHtml = (st.transactions || []).slice(0, 6).map(t => `<div style="font-size:11px;padding:4px 0;border-bottom:1px solid #1e293b;"><b>${t.from}</b> &rarr; <b>${t.to}</b>: ${t.amount > 0 ? '<span style="color:#4ade80">$' + t.amount.toLocaleString() + '</span>' : t.note}</div>`).join("");
    const robSec = atBank ? `<div class="item-card" style="border-color:#ef4444;background:#2a1215;margin-bottom:10px;"><div><h4>GRAND BANK ROBBERY</h4><p>+$350,000 • 4-Star Chase</p></div><button class="btn-danger" onclick="commitHeist('Central Bank', 350000, 4)">ROB BANK</button></div>` : "";
    openModal("XYROX BANK & LIVE TRANSFERS", `
      ${robSec}<div style="margin-bottom:9px;font-size:18px;font-weight:900;color:#4ade80;">Balance: $${G.player.money.toLocaleString()}</div>
      <div class="input-group"><label>Send Money To Connected Player</label><select id="txTo">${pOpts}</select></div>
      <div class="input-group"><label>Amount ($)</label><input type="number" id="txAmt" value="10000"></div>
      <button class="btn-primary" onclick="doBankTransfer()">SEND MONEY LIVE</button>
      <div style="display:flex;gap:8px;margin-top:9px;">
        <select id="giftCarSel" style="flex:1;padding:6px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #334155;">${myCars || '<option>None</option>'}</select>
        <button class="btn-secondary" onclick="doGiftAsset('car')">GIFT VEHICLE</button>
      </div>
      <h4 style="margin:11px 0 4px;color:#facc15;font-size:11px;">LIVE TRANSACTION LEDGER</h4>${txHtml}`);
  }
  window.doBankTransfer = function() {
    const res = window.XyroxSync.transferMoney(G.player.name, document.getElementById("txTo").value, document.getElementById("txAmt").value);
    toast(res.msg); if (res.ok) { playSFX("cash"); G.worldState = window.XyroxSync.getState(); G.player.money = G.worldState.players[G.player.name].money; updateHUD(); openBankApp(false); }
  };
  window.doGiftAsset = function(type) {
    const asset = document.getElementById("giftCarSel").value; if (!asset || asset === "None") return toast("Nothing to gift!");
    const res = window.XyroxSync.giftAsset(G.player.name, document.getElementById("txTo").value, type, asset);
    toast(res.msg); if (res.ok) openBankApp(false);
  };
  function openStocksApp() {
    openModal("LIVE STOCK & CRYPTO", DATA.STOCKS.map(s => {
      const p = Math.round(s.base * (0.85 + Math.random() * 0.3)), qty = G.player.portfolio[s.symbol] || 0;
      return `<div class="item-card"><div><h4>${s.symbol} — ${s.name}</h4><p>Owned: ${qty}</p></div><div><span class="price-tag">$${p.toLocaleString()}</span> <button class="btn-secondary" onclick="tradeStock('${s.symbol}',${p},1)">BUY</button> <button class="btn-secondary" onclick="tradeStock('${s.symbol}',${p},-1)">SELL</button></div></div>`;
    }).join(""));
  }
  window.tradeStock = function(sym, price, dir) {
    const qty = G.player.portfolio[sym] || 0;
    if (dir === 1) { if (G.player.money < price) return toast("Need cash!"); G.player.money -= price; G.player.portfolio[sym] = qty + 1; }
    else { if (qty <= 0) return toast("0 shares!"); G.player.money += price; G.player.portfolio[sym] = qty - 1; }
    syncPlayerToWorld(); updateHUD(); openStocksApp();
  };
  function openNewsApp() { openModal("WORLD LIVE NEWS", (window.XyroxSync.getState().news || []).map(n => `<div class="item-card"><p style="color:#fff;">${n}</p></div>`).join("")); }
  function openCheatApp() {
    const codesInfo = G.player.isVIP
      ? "VIP Fleet Codes: <b>BUGATTI</b>, <b>LAMBO</b>, <b>FERRARI</b>, <b>PORSCHE</b>, <b>F1</b>, <b>CYBERTRUCK</b>, <b>ROLLS</b>, <b>GWAGON</b>, <b>BIKE</b>, <b>HARLEY</b>, <b>HELI</b>, <b>STEALTH</b>, <b>JET</b>, <b>FIGHTER</b>, <b>HYPERCITY</b>, <b>GUNS</b>, <b>NOCOPS</b>"
      : "Basic Citizen Codes: <b>SCOOTER</b> (Helmet), <b>ROYAL</b> (Classic Bike), <b>HEAL</b>, <b>SHADES</b>, <b>DANCE</b>";
    openModal(G.player.isVIP ? "VIP CHEAT & IMPORT DIALER" : "BASIC CHEAT DIALER", `<p style="font-size:12px;color:#94a3b8;margin-bottom:9px;">${codesInfo}</p><div class="input-group"><input id="cheatInput" placeholder="Enter Code (e.g. F1, CYBERTRUCK, FIGHTER)..."></div><button class="btn-primary" onclick="runCheat()">ACTIVATE</button>`);
  }
  window.runCheat = function() {
    const c = (document.getElementById("cheatInput").value || "").trim().toUpperCase();
    const byName = kw => DATA.VEHICLES.find(v => v.name.toUpperCase().includes(kw)) || DATA.VEHICLES[0];
    if (c === "HEAL") { G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100; toast("Health 100%!"); }
    else if (c === "SHADES") { equipGlasses("aviator", 0); }
    else if (c === "DANCE") { triggerDance(); }
    else if (c === "SCOOTER") { mountVehicle3D(byName("SCOOTER")); }
    else if (c === "ROYAL") { mountVehicle3D(byName("ROYAL CLASSIC")); }
    else if (c === "BUS") { mountVehicle3D(byName("CITY BUS")); }
    else if (c === "TAXI") { mountVehicle3D(byName("CITY TAXI")); }
    else if (G.player.isVIP && (c === "BUGATTI" || c === "CAR999")) { mountVehicle3D(byName("BUGATTI")); }
    else if (G.player.isVIP && c === "HYPERCAR") { mountVehicle3D(byName("HYPERX")); }
    else if (G.player.isVIP && c === "LAMBO") { mountVehicle3D(byName("LAMBORGHINI")); }
    else if (G.player.isVIP && c === "FERRARI") { mountVehicle3D(byName("FERRARI")); }
    else if (G.player.isVIP && c === "PORSCHE") { mountVehicle3D(byName("PORSCHE")); }
    else if (G.player.isVIP && c === "F1") { mountVehicle3D(byName("FORMULA 1")); }
    else if (G.player.isVIP && c === "CYBERTRUCK") { mountVehicle3D(byName("CYBERTRUCK")); }
    else if (G.player.isVIP && c === "ROLLS") { mountVehicle3D(byName("ROLLS")); }
    else if (G.player.isVIP && c === "GWAGON") { mountVehicle3D(byName("G-WAGON")); }
    else if (G.player.isVIP && c === "BIKE") { mountVehicle3D(byName("DUCATI")); }
    else if (G.player.isVIP && c === "HARLEY") { mountVehicle3D(byName("HARLEY")); }
    else if (G.player.isVIP && c === "HELI") { mountVehicle3D(byName("EXECUTIVE HELICOPTER")); }
    else if (G.player.isVIP && c === "STEALTH") { mountVehicle3D(byName("STEALTH TACTICAL")); }
    else if (G.player.isVIP && (c === "JET" || c === "FLY")) { mountVehicle3D(byName("GULFSTREAM")); }
    else if (G.player.isVIP && c === "FIGHTER") { mountVehicle3D(byName("F-22")); }
    else if (c === "SPACE" || c === "MOON") { closeModal(); togglePhone(); if (G.regionId === "moon") launchReturnToEarth(); else { const sc = DATA.REGIONS.xyrox.buildings.find(b => b.id === "xyrox_space_center"); if (sc) { if (G.regionId !== "xyrox") buildRegionWorld("xyrox"); if (G.inInterior) exitBuilding3D(); G.player.x = sc.x; G.player.z = sc.z + 36; toast("Arrived at Xyrox Space Center!"); } } return; }
    else if (G.player.isVIP && c === "HYPERCITY") { closeModal(); togglePhone(); startFlightCutscene(G.regionId === "xyrox" ? "hyper" : "xyrox"); return; }
    else if (G.player.isVIP && c === "GUNS") { G.player.weapons = ["fists", "pistol", "ak47", "rpg"]; selectWeapon("rpg"); }
    else if (G.player.isVIP && c === "NOCOPS") { G.player.wanted = 0; deactivatePolice(); toast("Wanted Cleared!"); }
    else toast("Invalid or VIP-only code!");
    updateHUD(); closeModal();
  };
  window.openLeaderboard = function openLeaderboard() {
    const list = Object.values(window.XyroxSync.getState().players).sort((a, b) => b.money - a.money);
    openModal("BILLIONAIRE LEADERBOARD", list.map((p, idx) => `<div class="item-card"><div><h4>#${idx + 1} ${p.name} ${p.isVIP ? '[VIP]' : ''}</h4><p>Region: ${(p.region || 'xyrox').toUpperCase()} | Cars: ${(p.cars||[]).length}</p></div><div class="price-tag">$${p.money.toLocaleString()}</div></div>`).join(""));
  }

  window.setMultiplayerSyncRate = function(rate) {
    G.prefs.mpRate = rate || "smooth";
    window.XyroxSync.saveLocalPrefs(G.prefs);
    toast("MP Sync Mode: " + (rate === "smooth" ? "ULTRA SMOOTH 16Hz" : rate === "balanced" ? "BALANCED 10Hz" : "DATA SAVER 6Hz"));
    openMultiplayerModal();
  };

  function setMpModalStatus(msg, color = "#38bdf8") {
    const el = document.getElementById("mpLiveStatus");
    if (el) {
      el.textContent = msg;
      el.style.color = color;
      el.style.borderColor = color;
      el.style.display = "block";
    }
  }

  window.mpHostRoomUI = function() {
    const inp = document.getElementById("joinRoomInp");
    const btn = document.getElementById("mpHostBtn");
    const customCode = inp ? inp.value.trim() : "";
    if (btn) { btn.disabled = true; btn.textContent = "HOSTING..."; }
    setMpModalStatus("Connecting to PeerJS Cloud & creating your Room...", "#facc15");
    toast("Creating Online Multiplayer Room...");
    window.XyroxSync.hostRoom(customCode, (r) => {
      toast(r.msg);
      if (r.ok) {
        sendFastPlayerDelta(true);
        if (window.XyroxMP) XyroxMP.updateSquadHud();
        openMultiplayerModal();
        setMpModalStatus("ROOM LIVE: " + r.code + " — Tap SHARE INVITE or COPY CODE for your friend!", "#4ade80");
      } else {
        if (btn) { btn.disabled = false; btn.textContent = "HOST ROOM"; }
        setMpModalStatus(r.msg || "Could not host room. Check internet & retry!", "#f87171");
      }
    });
  };

  window.mpJoinRoomUI = function() {
    const inp = document.getElementById("joinRoomInp");
    const btn = document.getElementById("mpJoinBtn");
    const code = inp ? inp.value.trim().toUpperCase() : "";
    if (!code) {
      setMpModalStatus("Type your friend's Room Code first (e.g. XYROX-1234)!", "#facc15");
      toast("Enter your friend's Room Code first!");
      if (inp) inp.focus();
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "JOINING..."; }
    setMpModalStatus("Connecting to Room " + code + "...", "#facc15");
    toast("Joining Room " + code + "...");
    window.XyroxSync.joinRoom(code, (r) => {
      toast(r.msg);
      if (r.ok) {
        sendFastPlayerDelta(true);
        if (window.XyroxMP) XyroxMP.updateSquadHud();
        openMultiplayerModal();
        setMpModalStatus("CONNECTED TO ROOM " + r.code + "! Spawning near your friend...", "#4ade80");
      } else {
        if (btn) { btn.disabled = false; btn.textContent = "JOIN ROOM"; }
        setMpModalStatus(r.msg || "Could not connect to Room. Check code & retry!", "#f87171");
      }
    });
  };

  window.mpLeaveRoomUI = function() {
    window.XyroxSync.disconnectMultiplayer(G.player.name);
    if (window.XyroxMP) XyroxMP.updateSquadHud();
    toast("Disconnected from Multiplayer Room.");
    openMultiplayerModal();
  };

  window.mpSendChatUI = function() {
    const inp = document.getElementById("mpChatInput");
    if (!inp || !inp.value.trim()) return;
    const msg = inp.value.trim();
    window.XyroxSync.sendChat(G.player.name, msg);
    attachChatBubbleToMesh(G.playerMesh, G.player.name, msg);
    inp.value = "";
    openMultiplayerModal();
  };

  window.openMultiplayerModal = function() {
    const st = window.XyroxSync.getState();
    const chatHtml = (st.chat || []).slice(-10).map(c =>
      '<div style="font-size:11.5px;margin-bottom:4px;"><b style="color:#38bdf8">' + c.sender + ':</b> ' + c.text + '</div>'
    ).join("");
    const others = Object.values(st.players || {}).filter(p => p && p.name && p.name !== G.player.name && p.name !== "__MASTER_ADMIN__");
    const friendsHtml = others.map(p => {
      const isOnline = (p.online !== false) && (Date.now() - (p.lastSeen || 0) < 16000);
      const maxS = p.inCarName ? getVehicleMaxSeats(p.inCarName) : 0;
      const riders = p.inCarName ? (1 + Object.values(st.players || {}).filter(x => x.ridingDriver === p.name).length) : 0;
      const locTxt = p.inInteriorId ? ("Inside " + p.inInteriorId.replace(/_/g, " ")) : p.inCarName ? ("Driving " + p.inCarName + " (" + riders + "/" + maxS + ")") : (p.region || "xyrox").toUpperCase();
      const safeName = String(p.name).split("'").join("");
      const rideBtn = (p.inCarName && !p.tinyCar) ? ('<button class="btn-primary cyan" style="width:auto;padding:5px 9px;font-size:10px;" onclick="boardFriendVehicle(\'' + safeName + '\')">RIDE (' + riders + '/' + maxS + ')</button>') : "";
      return '<div class="mp-friend-card"><div>'
        + '<div style="font-size:12px;font-weight:800;color:' + (isOnline ? '#4ade80' : '#94a3b8') + ';">' + (p.isVIP ? '[VIP] ' : '') + p.name + ' <span style="font-size:10px;color:#f9a8d4;">(' + (p.gender || 'male').toUpperCase() + ')</span></div>'
        + '<div style="font-size:10px;color:#cbd5e1;">' + (isOnline ? 'ONLINE NOW' : 'OFFLINE') + ' &bull; ' + locTxt + '</div>'
        + '</div><div class="mp-friend-actions">'
        + '<button class="btn-primary" style="width:auto;padding:5px 10px;font-size:10px;" onclick="spawnNearFriend(\'' + safeName + '\')">WARP NEAR</button>'
        + rideBtn + '</div></div>';
    }).join("") || '<p style="font-size:11.5px;color:#94a3b8;margin-bottom:8px;">1. Tap <b>HOST ROOM</b> &rarr; 2. Tap <b>SHARE INVITE</b> (WhatsApp/Link) &rarr; Your friend opens the link and auto-joins beside you!</p>';

    const myBaby = (st.mpBabies || []).find(b => b.parents.includes(G.player.name));
    const babyBar = myBaby
      ? ('<div class="item-card" style="border-color:#f472b6;background:rgba(131,24,67,0.35);">'
        + '<div><h4 style="color:#f9a8d4;">MP FAMILY BABY ACTIVE</h4><p>"I am your baby!" — Following <b>' + myBaby.followParent + '</b> (Auto-leaves on MP disconnect)</p></div>'
        + '<button class="btn-secondary" onclick="switchMyBabyParent();openMultiplayerModal();">SWITCH PARENT</button></div>')
      : "";

    const q = window.XyroxSync.getConnectionQuality ? window.XyroxSync.getConnectionQuality() : { label: "READY", color: "#38bdf8", ms: 0 };
    const rc = window.XyroxSync.roomCode || "";
    const peers = window.XyroxSync.getPeerCount ? window.XyroxSync.getPeerCount() : 0;
    const mpRate = (G.prefs && G.prefs.mpRate) || "smooth";
    const peerReady = (typeof Peer !== "undefined");

    const roomTitleHtml = rc
      ? ('ROOM: <b style="color:#facc15;font-size:13px;letter-spacing:0.6px;">' + rc + '</b> (' + (window.XyroxSync.isHost ? 'HOST' : 'GUEST') + ' &bull; ' + peers + ' FRIEND' + (peers === 1 ? '' : 'S') + ')')
      : 'ONLINE ROOMS — PLAY WITH FRIENDS';
    const liveStatusTxt = rc
      ? (window.XyroxSync.isHost ? ('ROOM ACTIVE (' + rc + ')! Tap SHARE INVITE or send this code to your friend!') : ('CONNECTED TO ROOM ' + rc + '! Have fun with your squad!'))
      : '';
    const leaveBtnHtml = rc
      ? '<button class="btn-danger" style="padding:5px 9px;font-size:10px;margin-left:auto;" onclick="mpLeaveRoomUI()">LEAVE</button>'
      : '';

    const modalHtml =
      '<div style="background:linear-gradient(135deg,#0f1c36,#16223b);border:1.5px solid rgba(56,189,248,0.45);padding:10px;border-radius:12px;margin-bottom:8px;">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:7px;flex-wrap:wrap;">'
      + '<span style="font-size:11.5px;font-weight:900;color:#38bdf8;">' + roomTitleHtml + '</span>'
      + '<span style="font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(2,6,23,0.75);border:1px solid ' + q.color + ';color:' + q.color + ';">' + (peerReady ? q.label : 'ONLINE READY') + '</span>'
      + '</div>'
      + '<div id="mpLiveStatus" style="display:' + (rc ? 'block' : 'none') + ';font-size:11px;font-weight:700;padding:6px 9px;border-radius:8px;margin-bottom:7px;background:rgba(2,6,23,0.65);border:1px solid ' + (rc ? '#4ade80' : '#38bdf8') + ';color:' + (rc ? '#4ade80' : '#38bdf8') + ';">' + liveStatusTxt + '</div>'
      + '<div style="display:flex;gap:6px;margin-bottom:7px;">'
      + '<input id="joinRoomInp" placeholder="Room Code (blank = Auto Host)..." value="' + rc + '" style="flex:1;padding:8px 9px;border-radius:8px;background:#091120;color:#fff;border:1px solid #334155;font-size:12.5px;font-weight:800;text-transform:uppercase;">'
      + '<button id="mpHostBtn" class="btn-primary cyan" style="width:auto;padding:8px 12px;font-size:11px;" onclick="mpHostRoomUI()">HOST ROOM</button>'
      + '<button id="mpJoinBtn" class="btn-primary" style="width:auto;padding:8px 12px;font-size:11px;" onclick="mpJoinRoomUI()">JOIN ROOM</button>'
      + '</div>'
      + '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">'
      + '<button class="btn-primary" style="width:auto;font-size:10px;padding:5px 10px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#052e16;" onclick="XyroxMP.shareInviteNative()">SHARE INVITE (WHATSAPP / LINK)</button>'
      + '<button class="btn-secondary" style="font-size:10px;padding:5px 8px;" onclick="XyroxMP.copyRoomCode()">COPY CODE</button>'
      + '<button class="btn-primary cyan" style="width:auto;font-size:10px;padding:5px 9px;" onclick="closeModal();XyroxMP.summonSquadToMe();">SUMMON ALL</button>'
      + '<button class="btn-secondary" style="font-size:10px;padding:5px 8px;" onclick="closeModal();XyroxMP.triggerPartyFireworks();">PARTY</button>'
      + leaveBtnHtml
      + '</div>'
      + '<div style="display:flex;gap:5px;align-items:center;margin-top:7px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);flex-wrap:wrap;">'
      + '<span style="font-size:9.5px;font-weight:800;color:#94a3b8;">SYNC RATE:</span>'
      + '<button class="btn-secondary" style="font-size:9.5px;padding:3px 7px;' + (mpRate === 'smooth' ? 'border-color:#4ade80;color:#4ade80;' : '') + '" onclick="setMultiplayerSyncRate(\'smooth\')">16Hz ULTRA</button>'
      + '<button class="btn-secondary" style="font-size:9.5px;padding:3px 7px;' + (mpRate === 'balanced' ? 'border-color:#38bdf8;color:#38bdf8;' : '') + '" onclick="setMultiplayerSyncRate(\'balanced\')">10Hz BALANCED</button>'
      + '<button class="btn-secondary" style="font-size:9.5px;padding:3px 7px;' + (mpRate === 'saver' ? 'border-color:#facc15;color:#facc15;' : '') + '" onclick="setMultiplayerSyncRate(\'saver\')">6Hz SAVER</button>'
      + '</div></div>'
      + babyBar
      + '<div style="margin-bottom:6px;font-size:10.5px;font-weight:800;color:#facc15;text-transform:uppercase;">Squad &amp; Friends (Warp Near / Co-Op Ride):</div>'
      + '<div style="max-height:130px;overflow-y:auto;margin-bottom:8px;">' + friendsHtml + '</div>'
      + '<div style="background:#020617;padding:8px;border-radius:10px;height:78px;overflow-y:auto;margin-bottom:7px;">' + chatHtml + '</div>'
      + '<div style="display:flex;gap:6px;margin-bottom:8px;">'
      + '<input id="mpChatInput" placeholder="Send instant chat message..." onkeydown="if(event.key===\'Enter\')mpSendChatUI()" style="flex:1;padding:7px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #334155;">'
      + '<button class="btn-primary" style="width:auto;padding:7px 14px;" onclick="mpSendChatUI()">SEND</button>'
      + '</div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;">'
      + '<button class="btn-secondary" onclick="openBankApp(false)">TRANSFER / GIFT</button>'
      + '<button class="btn-secondary" onclick="openLeaderboard()">LEADERBOARD</button>'
      + '</div>';

    openModal("LIVE MULTIPLAYER ROOMS (v41.0)", modalHtml);
  };

  function getZoneName(x, z) {
    if (G.inInterior && G.currentBuilding) return "INTERIOR: " + G.currentBuilding.name.toUpperCase();
    for (const zn of getRegion().zones) if (Math.abs(x - zn.x) <= zn.w / 2 && Math.abs(z - zn.z) <= zn.d / 2) return zn.name;
    return getRegion().name + " Highway";
  }

  function updateHUD() {
    document.getElementById("hudName").innerHTML = `${G.player.name} ${G.player.isVIP ? '<span class="vip-badge">#1 VIP</span>' : ''}`;
    document.getElementById("hudMoney").textContent = "$" + G.player.money.toLocaleString();
    const hpVal = Math.max(0, Math.min(100, Math.round(G.player.hp || 0)));
    const hpEl = document.getElementById("hpFill");
    if (hpEl) {
      hpEl.style.width = hpVal + "%";
      hpEl.classList.toggle("low", hpVal <= 30);
      hpEl.classList.toggle("mid", hpVal > 30 && hpVal <= 60);
    }
    const hpLbl = document.getElementById("hpLabel");
    if (hpLbl) {
      hpLbl.textContent = hpVal;
      hpLbl.style.color = hpVal <= 30 ? "#f43f5e" : hpVal <= 60 ? "#facc15" : "#4ade80";
    }
    document.getElementById("stamFill").style.width = G.player.stamina + "%";
    document.getElementById("hungFill").style.width = G.player.hunger + "%";
    document.getElementById("fuelFill").style.width = (G.player.inCar ? Math.round(G.player.inCar.fuel) : 100) + "%";
    document.getElementById("hudSub").innerHTML = `<span>${G.inInterior ? 'INDOOR' : G.player.inCar ? G.player.inCar.name : 'ON FOOT'}</span><span>${G.player.plate}</span>`;
    const rp = document.getElementById("regionPill");
    if (rp) { rp.textContent = isInMoonGravity() && G.regionId !== "moon" ? "MOON GRAVITY SIM" : getRegion().name; rp.classList.toggle("hyper", G.regionId === "hyper" || G.regionId === "moon"); }
    document.getElementById("hudZone").textContent = getZoneName(G.player.x, G.player.z);
    const tPhase = getTimePhaseInfo(G.worldState.settings.timeOfDay);
    const tClock = formatClock12(G.worldState.settings.timeOfDay);
    const ht = document.getElementById("hudTime"); if (ht) ht.textContent = tClock;
    const stc = document.getElementById("sideTimeClock"); if (stc) stc.textContent = tClock;
    const stp = document.getElementById("sideTimePhase"); if (stp) { stp.textContent = tPhase.label; stp.style.color = tPhase.color; }
    const std = document.getElementById("sideTimeDot"); if (std) { std.style.background = tPhase.color; std.style.boxShadow = `0 0 8px ${tPhase.color}`; }
    document.getElementById("hudWanted").textContent = G.player.wanted > 0 ? "★".repeat(G.player.wanted) : "";
    const cb = document.getElementById("chunkBadge"); if (cb) cb.textContent = `STREAM: ${G.streamStats.detailBuildings} HD / ${G.streamStats.lodBuildings} LOD`;
    const myBaby = (G.worldState.mpBabies || []).find(b => b.parents.includes(G.player.name));
    const bb = document.getElementById("babyBadge");
    if (bb) { bb.style.display = myBaby ? "inline-flex" : "none"; if (myBaby) bb.innerHTML = `<span class="svg-ico" style="width:13px;height:13px;">${ICO.baby}</span>BABY &rarr; ${myBaby.followParent}`; }
    const pb = document.getElementById("passengerBadge");
    if (pb) { pb.style.display = G.player.ridingDriver ? "inline-flex" : "none"; if (G.player.ridingDriver) pb.innerHTML = `<span class="svg-ico" style="width:13px;height:13px;">${ICO.passenger}</span>RIDING W/ ${G.player.ridingDriver}`; }
    const afb = document.getElementById("animalFormBadge");
    if (afb) {
      afb.style.display = G.player.animalForm ? "inline-flex" : "none";
      if (G.player.animalForm) afb.innerHTML = `<span class="svg-ico" style="width:12px;height:12px;">${ICO.flask}</span>${G.player.animalForm.toUpperCase()} • CURE AT HQ LABS`;
    }
    if (G.player.jailed) document.getElementById("jailText").textContent = `IN JAIL — ${Math.ceil(G.player.jailTimer)}s left`;
    if (G.player.inCar) {
      const kmh = Math.round(Math.abs(G.player.speed) * 185);
      document.getElementById("gaugeSpeed").textContent = kmh;
      document.getElementById("gaugeAlt").textContent = Math.round(G.player.y) + "m";
      document.getElementById("rpmFill").style.width = Math.min(100, (kmh / 300) * 100) + "%";
    }
  }

  function getTimePhaseInfo(hr) {
    const h = ((hr % 24) + 24) % 24;
    if (h >= 5.5 && h < 10.0)  return { id: "morning", label: "MORNING", color: "#fde047" };
    if (h >= 10.0 && h < 16.0) return { id: "day",     label: "DAY",     color: "#38bdf8" };
    if (h >= 16.0 && h < 17.75)return { id: "evening", label: "EVENING", color: "#fbbf24" };
    if (h >= 17.75 && h < 19.5)return { id: "sunset",  label: "SUNSET",  color: "#fb923c" };
    return { id: "night", label: "NIGHT", color: "#818cf8" };
  }

  function formatClock12(hr) {
    const totalMin = Math.floor((((hr % 24) + 24) % 24) * 60);
    const h24 = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    const ampm = h24 >= 12 ? "PM" : "AM";
    const h12 = (h24 % 12) === 0 ? 12 : (h24 % 12);
    return `${String(h12).padStart(2, "0")}:${String(mins).padStart(2, "0")} ${ampm}`;
  }

  window.cycleTimePhaseQuick = function() {
    const stops = [
      { hr: 7.0,   name: "MORNING (07:00 AM)" },
      { hr: 12.0,  name: "DAY (12:00 PM)" },
      { hr: 16.75, name: "EVENING (04:45 PM)" },
      { hr: 18.4,  name: "SUNSET (06:24 PM)" },
      { hr: 21.5,  name: "NIGHT (09:30 PM)" }
    ];
    const cur = ((G.worldState.settings.timeOfDay % 24) + 24) % 24;
    let next = stops[0];
    for (let i = 0; i < stops.length; i++) {
      if (stops[i].hr > cur + 0.6) { next = stops[i]; break; }
    }
    G.worldState.settings.timeOfDay = next.hr;
    window.XyroxSync.updateState(st => { st.settings.timeOfDay = next.hr; });
    updateRegionSky();
    updateHUD();
    toast(`Time set to ${next.name}`);
  };

  function updateRegionSky() {
    if (!G.skyDome || G.regionId === "moon" || G.regionId === "miniworld") return;
    const isHyper = (G.regionId === "hyper");
    const hr = G.worldState.settings.timeOfDay;
    const phase = getTimePhaseInfo(hr).id;
    const u = G.skyDome.userData.uniforms;
    u.uHyperMode.value = isHyper ? 1.0 : 0.0;

    if (isHyper) {
      u.uTopColor.value.setHex(0x080322); u.uMidColor.value.setHex(0x1e1852); u.uHorizonColor.value.setHex(0x0891b2);
      u.uSunColor.value.setHex(0xf0abfc); u.uNightFactor.value = 0.72;
      if (G.scene.fog) G.scene.fog.color.setHex(0x13264a);
      G.sunLight.color.setHex(0xc4b5fd); G.sunLight.intensity = 1.08;
      G.hemiLight.color.setHex(0x38bdf8); G.hemiLight.groundColor.setHex(0x2e1065); G.hemiLight.intensity = 0.80;
      if (G.fillLight) { G.fillLight.color.setHex(0xe879f9); G.fillLight.intensity = 0.55; }
    } else if (phase === "night") {
      u.uTopColor.value.setHex(0x020514); u.uMidColor.value.setHex(0x0b1738); u.uHorizonColor.value.setHex(0x1e2b45);
      u.uSunColor.value.setHex(0xbae6fd); u.uNightFactor.value = 1.0;
      if (G.scene.fog) G.scene.fog.color.setHex(0x0c1730);
      G.sunLight.color.setHex(0x93c5fd); G.sunLight.intensity = 0.46;
      G.hemiLight.color.setHex(0x38bdf8); G.hemiLight.groundColor.setHex(0x0f172a); G.hemiLight.intensity = 0.52;
      if (G.fillLight) { G.fillLight.color.setHex(0xfacc15); G.fillLight.intensity = 0.28; }
    } else if (phase === "sunset") {
      // Dramatic Crimson-Orange-Gold Sunset!
      u.uTopColor.value.setHex(0x2e1065); u.uMidColor.value.setHex(0xea580c); u.uHorizonColor.value.setHex(0xfde047);
      u.uSunColor.value.setHex(0xfb923c); u.uNightFactor.value = 0.22;
      if (G.scene.fog) G.scene.fog.color.setHex(0xfdba74);
      G.sunLight.color.setHex(0xff9248); G.sunLight.intensity = 1.38;
      G.hemiLight.color.setHex(0xfed7aa); G.hemiLight.groundColor.setHex(0x3f1d14); G.hemiLight.intensity = 0.86;
      if (G.fillLight) { G.fillLight.color.setHex(0xa855f7); G.fillLight.intensity = 0.44; }
    } else if (phase === "evening") {
      // Warm Golden-Amber Late Afternoon Evening!
      u.uTopColor.value.setHex(0x1e40af); u.uMidColor.value.setHex(0x60a5fa); u.uHorizonColor.value.setHex(0xfef08a);
      u.uSunColor.value.setHex(0xfde047); u.uNightFactor.value = 0.05;
      if (G.scene.fog) G.scene.fog.color.setHex(0xfde68a);
      G.sunLight.color.setHex(0xffd27d); G.sunLight.intensity = 1.44;
      G.hemiLight.color.setHex(0xfef3c7); G.hemiLight.groundColor.setHex(0x2a4526); G.hemiLight.intensity = 0.92;
      if (G.fillLight) { G.fillLight.color.setHex(0x93c5fd); G.fillLight.intensity = 0.42; }
    } else if (phase === "morning") {
      // Fresh Rose-Gold Morning Dawn!
      u.uTopColor.value.setHex(0x1d4ed8); u.uMidColor.value.setHex(0x67e8f9); u.uHorizonColor.value.setHex(0xfecdd3);
      u.uSunColor.value.setHex(0xfef08a); u.uNightFactor.value = 0.04;
      if (G.scene.fog) G.scene.fog.color.setHex(0xfde2e4);
      G.sunLight.color.setHex(0xffe4b5); G.sunLight.intensity = 1.40;
      G.hemiLight.color.setHex(0xe0f2fe); G.hemiLight.groundColor.setHex(0x22543d); G.hemiLight.intensity = 0.94;
      if (G.fillLight) { G.fillLight.color.setHex(0xf9a8d4); G.fillLight.intensity = 0.36; }
    } else {
      // Vivid Tropical Midday Sun & Lush Greenery!
      u.uTopColor.value.setHex(0x0a429e); u.uMidColor.value.setHex(0x38a6f7); u.uHorizonColor.value.setHex(0xdcf3ff);
      u.uSunColor.value.setHex(0xfff5c0); u.uNightFactor.value = 0.0;
      if (G.scene.fog) G.scene.fog.color.setHex(0xa8defd);
      G.sunLight.color.setHex(0xfff8e6); G.sunLight.intensity = 1.52;
      G.hemiLight.color.setHex(0xe0f4ff); G.hemiLight.groundColor.setHex(0x1e5631); G.hemiLight.intensity = 0.98;
      if (G.fillLight) { G.fillLight.color.setHex(0x7dd3fc); G.fillLight.intensity = 0.44; }
    }
    if (G.scene && G.scene.fog && !G.inInterior) G.scene.fog.color.copy(u.uHorizonColor.value);
    if (G.scene && G.scene.background && !G.inInterior) G.scene.background.copy(u.uMidColor.value);
    const sunAng = ((hr - 5.5) / 13.5) * Math.PI;
    u.uSunDir.value.set(Math.cos(sunAng), Math.max(0.06, Math.sin(sunAng)), -0.45).normalize();
    if (G.oceanMat) { G.oceanMat.uniforms.uSunDir.value.copy(u.uSunDir.value); G.oceanMat.uniforms.uSkyColor.value.copy(u.uHorizonColor.value); }
  }

  function lerpShortAngle(cur, target, alpha) {
    let diff = target - cur;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return cur + diff * alpha;
  }

  function syncRemotePlayers3D() {
    const curIntId = (G.space.active && G.space.phase === "orbit")
      ? (G.space.viewMode === "eva" ? "__SPACE_EVA__" : "__SPACE_CABIN__")
      : ((G.inInterior && G.currentBuilding) ? G.currentBuilding.id : "");
    G.nearFriendVehicle = null;
    G.nearFrozenFriend = null;
    let nearRemoteBaby = null;
    const now = Date.now();
    const perfNow = performance.now();
    const myRoom = window.XyroxSync.roomCode || "";
    const playersMap = G.worldState.players || {};

    for (const rName in G.remotePlayers) {
      const sp = playersMap[rName];
      if (!sp || sp.online === false || (now - (sp.lastSeen || 0) > 16000)) {
        const gone = G.remotePlayers[rName];
        if (gone.group) gone.group.visible = false;
        if (gone.evaTether) gone.evaTether.visible = false;
      }
    }

    for (const key in playersMap) {
      const p = playersMap[key];
      if (!p || p.name === G.player.name) continue;
      const isOnlineFresh = (p.online !== false) && (now - (p.lastSeen || 0) < 16000);
      const roomMatch = !myRoom || !p.roomCode || p.roomCode === myRoom;
      if (!isOnlineFresh || !roomMatch) {
        if (G.remotePlayers[p.name]) {
          G.remotePlayers[p.name].group.visible = false;
          if (G.remotePlayers[p.name].evaTether) G.remotePlayers[p.name].evaTether.visible = false;
        }
        continue;
      }

      const pGender = p.gender || "male";
      const pAnimal = p.animalForm || "";
      const pSuit = !!p.spaceSuit;
      const pCustomHash = p._appHash || (pGender + "|" + (p.outfitColor || "") + "|" + (p.glasses || ""));

      if (!G.remotePlayers[p.name]
        || G.remotePlayers[p.name].gender !== pGender
        || G.remotePlayers[p.name].animalForm !== pAnimal
        || G.remotePlayers[p.name].spaceSuit !== pSuit
        || G.remotePlayers[p.name].customHash !== pCustomHash) {
        let keepPos = null, keepRotY = 0;
        if (G.remotePlayers[p.name]) {
          keepPos = G.remotePlayers[p.name].group.position.clone();
          keepRotY = G.remotePlayers[p.name].smoothRotY || 0;
          G.remoteGroup.remove(G.remotePlayers[p.name].group);
          if (G.remotePlayers[p.name].evaTether) G.remoteGroup.remove(G.remotePlayers[p.name].evaTether);
        }
        const grp = new THREE.Group();
        let charMesh;
        if (pAnimal) {
          charMesh = BIO.createDetailedAnimalMesh(pAnimal, p.name, p.isVIP, {
            outfitColor: p.outfitColor || "#4ade80", gender: pGender, glasses: p.glasses || "classic", custom: p.custom || null
          });
        } else if (pSuit && SPACE && SPACE.createAstronautMesh) {
          charMesh = SPACE.createAstronautMesh(p.name, p.isVIP);
        } else {
          charMesh = W3D.createDudeCharacter(p.outfitColor || "#4ade80", p.name, p.isVIP, p.glasses || "classic", pGender, p.custom || null);
        }
        if (keepPos) grp.position.copy(keepPos);
        else grp.position.set(p.x || 0, p.y || 0, p.z || 0);
        grp.add(charMesh); G.remoteGroup.add(grp);

        const tPts = []; for (let k = 0; k <= 16; k++) tPts.push(new THREE.Vector3());
        const evaTether = new THREE.Line(new THREE.BufferGeometry().setFromPoints(tPts), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
        evaTether.visible = false;
        G.remoteGroup.add(evaTether);
        G.remotePlayers[p.name] = {
          group: grp, charMesh, carMesh: null, evaTether, lastCarName: "",
          gender: pGender, animalForm: pAnimal, spaceSuit: pSuit, customHash: pCustomHash,
          walkPhase: 0, smoothRotY: keepRotY || (p.rotY || 0), _initialized: !!keepPos
        };
      }

      const rp = G.remotePlayers[p.name];
      const pInt = p.inInteriorId || "";
      const sameSpaceZone = (curIntId === "__SPACE_CABIN__" || curIntId === "__SPACE_EVA__") && (pInt === curIntId);
      const sameRegion = ((p.region || "xyrox") === G.regionId);
      rp.group.visible = sameSpaceZone || (sameRegion && pInt === curIntId);
      if (rp.evaTether) rp.evaTether.visible = false;
      if (!rp.group.visible) continue;

      const prevX = rp.group.position.x, prevZ = rp.group.position.z;

      if (curIntId === "__SPACE_EVA__") {
        if (rp.carMesh) { rp.group.remove(rp.carMesh); rp.carMesh = null; rp.lastCarName = ""; }
        rp.charMesh.visible = true;
        const ex = (p.evaX !== undefined) ? p.evaX : 2.5;
        const ey = (p.evaY !== undefined) ? p.evaY : 12.5;
        const ez = (p.evaZ !== undefined) ? p.evaZ : -15.0;
        const bob = Math.sin(frame * 0.045 + ex) * 0.18;
        rp.group.position.x += (ex - rp.group.position.x) * 0.20;
        rp.group.position.y += (ey + bob - rp.group.position.y) * 0.20;
        rp.group.position.z += (ez - rp.group.position.z) * 0.20;
        rp.smoothRotY = lerpShortAngle(rp.smoothRotY, p.intRotY || 0, 0.22);
        rp.group.rotation.set(Math.sin(frame * 0.03) * 0.14, rp.smoothRotY, Math.cos(frame * 0.03) * 0.1);
        if (rp.evaTether) {
          G._evaV2.set(rp.group.position.x, rp.group.position.y + 1.25, rp.group.position.z);
          G._evaV3.addVectors(G._evaV1, G._evaV2).multiplyScalar(0.5);
          G._evaV3.y -= 1.5;
          rp.evaTether.geometry.setFromPoints(new THREE.QuadraticBezierCurve3(G._evaV1, G._evaV3, G._evaV2).getPoints(16));
          rp.evaTether.visible = true;
        }
        continue;
      }

      if (curIntId) {
        if (rp.carMesh) { rp.group.remove(rp.carMesh); rp.carMesh = null; rp.lastCarName = ""; }
        rp.charMesh.visible = true;
        if (!pSuit && !pAnimal) W3D.setCharacterHelmet(rp.charMesh, false);
        const ix = p.intX || 0, iy = p.intY || 0, iz = p.intZ || 0;
        if (Math.hypot(ix - rp.group.position.x, iz - rp.group.position.z) > 22) {
          rp.group.position.set(ix, iy, iz);
        } else {
          rp.group.position.x += (ix - rp.group.position.x) * 0.24;
          rp.group.position.y += (iy - rp.group.position.y) * 0.24;
          rp.group.position.z += (iz - rp.group.position.z) * 0.24;
        }
        rp.smoothRotY = lerpShortAngle(rp.smoothRotY, p.intRotY || 0, 0.24);
        const moved = Math.hypot(rp.group.position.x - prevX, rp.group.position.z - prevZ) > 0.015;
        const pts = rp.charMesh.userData.parts;
        if (p.posture === "lie") {
          const isMood = !!(p.bedMood || G.coSleepMoodActive);
          const sideSign = (p.bedSlot === 0) ? 1 : -1;
          const cuddleShift = isMood ? sideSign * 0.42 : 0;
          const sway = isMood ? Math.sin(frame * 0.14 + 1.2) * 0.10 : Math.sin(frame * 0.05) * 0.025;
          rp.group.position.x += ((ix + cuddleShift) - rp.group.position.x) * 0.16;
          rp.group.position.y += ((iy + (isMood ? Math.abs(Math.sin(frame * 0.14)) * 0.10 : 0)) - rp.group.position.y) * 0.22;
          rp.group.position.z += ((iz + 1.62) - rp.group.position.z) * 0.22;
          rp.group.rotation.order = "YXZ";
          rp.group.rotation.set(-Math.PI / 2, rp.smoothRotY, isMood ? (sideSign * 0.44 + sway) : (sideSign * 0.12));
          if (pts) {
            const hug = isMood ? (-0.75 + Math.sin(frame * 0.14) * 0.18) : -0.18;
            pts.leftLeg.rotation.x += ((isMood ? Math.sin(frame * 0.14) * 0.24 : 0.04) - pts.leftLeg.rotation.x) * 0.18;
            pts.rightLeg.rotation.x += ((isMood ? -Math.sin(frame * 0.14) * 0.24 : -0.04) - pts.rightLeg.rotation.x) * 0.18;
            pts.leftArm.rotation.x += (hug - pts.leftArm.rotation.x) * 0.18;
            pts.rightArm.rotation.x += (hug - pts.rightArm.rotation.x) * 0.18;
            if (pts.headGroup) pts.headGroup.rotation.y += ((isMood ? sideSign * 0.36 : sideSign * 0.15) - pts.headGroup.rotation.y) * 0.15;
          }
        } else {
          rp.group.rotation.order = "XYZ";
          rp.group.rotation.set(0, rp.smoothRotY, 0);
          if (pts) {
            if (p.posture === "sit") {
              const sBreath = Math.sin(frame * 0.06) * 0.03;
              pts.leftLeg.rotation.x += (-1.45 - pts.leftLeg.rotation.x) * 0.22;
              pts.rightLeg.rotation.x += (-1.45 - pts.rightLeg.rotation.x) * 0.22;
              pts.leftArm.rotation.x += ((-0.52 + sBreath) - pts.leftArm.rotation.x) * 0.18;
              pts.rightArm.rotation.x += ((-0.52 - sBreath) - pts.rightArm.rotation.x) * 0.18;
              if (pts.headGroup) pts.headGroup.rotation.y = Math.sin(frame * 0.028 + ix) * 0.20;
            } else if (moved) {
              rp.walkPhase += 0.28; const sw = Math.sin(rp.walkPhase) * 0.65;
              pts.leftLeg.rotation.x += (sw - pts.leftLeg.rotation.x) * 0.3;
              pts.rightLeg.rotation.x += (-sw - pts.rightLeg.rotation.x) * 0.3;
              pts.leftArm.rotation.x += (-sw * 0.92 - pts.leftArm.rotation.x) * 0.3;
              pts.rightArm.rotation.x += (sw * 0.92 - pts.rightArm.rotation.x) * 0.3;
              if (pts.upperBody) pts.upperBody.rotation.y += ((Math.sin(rp.walkPhase) * 0.10) - pts.upperBody.rotation.y) * 0.22;
            } else {
              const br = Math.sin(frame * 0.065) * 0.03;
              pts.leftLeg.rotation.x *= 0.82; pts.rightLeg.rotation.x *= 0.82;
              pts.leftArm.rotation.x += (br - pts.leftArm.rotation.x) * 0.18;
              pts.rightArm.rotation.x += (-br - pts.rightArm.rotation.x) * 0.18;
              if (pts.upperBody) { pts.upperBody.rotation.y *= 0.85; pts.upperBody.position.y = 1.18 + br; }
              if (pts.headGroup) pts.headGroup.rotation.y = Math.sin(frame * 0.022 + ix) * 0.14;
            }
          }
        }
      } else {
        const ageSec = p._rxAt ? Math.min(0.14, Math.max(0, (perfNow - p._rxAt) / 1000)) : 0;
        let tx = (p.x || 0) + (p.vx || 0) * ageSec * 0.65;
        let tz = (p.z || 0) + (p.vz || 0) * ageSec * 0.65;
        let ty = Math.max(p.y || 0, getExteriorGroundY(tx, tz));
        let trot = p.rotY || 0;
        let ridingBike = false;

        let isRidingSeat = false;
        if (p.ridingDriver) {
          const drvIsMe = (p.ridingDriver === G.player.name && G.player.inCar);
          const drv = drvIsMe ? { x: G.player.x, y: G.player.y, z: G.player.z, rotY: G.player.rotY, inCarName: G.player.inCar.name } : playersMap[p.ridingDriver];
          const drvRp = (!drvIsMe && G.remotePlayers) ? G.remotePlayers[p.ridingDriver] : null;
          if (drv && drv.inCarName) {
            const dSpec = DATA.VEHICLES.find(v => v.name === drv.inCarName);
            if (dSpec) {
              const off = getSeatLocalOffset(dSpec, p.ridingSeat || 1);
              const bx = (drvRp && drvRp.group && drvRp.group.visible) ? drvRp.group.position.x : (drv.x || 0);
              const by = (drvRp && drvRp.group && drvRp.group.visible) ? drvRp.group.position.y : Math.max(drv.y || 0, getExteriorGroundY(drv.x || 0, drv.z || 0));
              const bz = (drvRp && drvRp.group && drvRp.group.visible) ? drvRp.group.position.z : (drv.z || 0);
              const ry = (drvRp && drvRp.group && drvRp.group.visible) ? (drvRp.smoothRotY || 0) : (drv.rotY || 0);
              tx = bx + Math.cos(ry) * off.x + Math.sin(ry) * off.z;
              ty = by + off.y;
              tz = bz - Math.sin(ry) * off.x + Math.cos(ry) * off.z;
              trot = ry;
              ridingBike = !!dSpec.bike;
              isRidingSeat = true;
            }
          }
        }

        const jumpDist = Math.hypot(tx - rp.group.position.x, tz - rp.group.position.z);
        if (isRidingSeat || !rp._initialized || jumpDist > 40) {
          rp.group.position.set(tx, ty, tz);
          rp.smoothRotY = trot;
          rp._initialized = true;
        } else {
          const alpha = p.inCarName ? 0.28 : 0.24;
          rp.group.position.x += (tx - rp.group.position.x) * alpha;
          rp.group.position.y += (ty - rp.group.position.y) * 0.30;
          rp.group.position.z += (tz - rp.group.position.z) * alpha;
          rp.smoothRotY = lerpShortAngle(rp.smoothRotY, trot, 0.26);
        }
        rp.group.rotation.set(0, rp.smoothRotY, 0);

        const carName = p.inCarName || "";
        if (carName !== rp.lastCarName) {
          rp.lastCarName = carName;
          if (rp.carMesh) { rp.group.remove(rp.carMesh); rp.carMesh = null; }
          if (carName) {
            const spec = DATA.VEHICLES.find(v => v.name === carName) || DATA.VEHICLES[0];
            rp.carMesh = W3D.create3DVehicle({ ...spec, color: p.carColor || spec.color }, false);
            rp.group.add(rp.carMesh);
          }
        }
        if (rp.carMesh) {
          rp.carMesh.scale.setScalar(p.tinyCar ? 0.16 : 1.0);
          const stepDist = Math.hypot(rp.group.position.x - prevX, rp.group.position.z - prevZ);
          if (rp.carMesh.userData && rp.carMesh.userData.wheels && stepDist > 0.01) {
            rp.carMesh.userData.wheels.forEach(w => { w.rotation.x += stepDist * 0.72; });
          }
          if (rp.carMesh.userData && rp.carMesh.userData.rotor) rp.carMesh.userData.rotor.rotation.y += 0.45;
        }

        if (p.carriedBy) {
          const carrier = (p.carriedBy === G.player.name) ? { x: G.player.x, y: G.player.y, z: G.player.z, rotY: G.player.rotY } : playersMap[p.carriedBy];
          if (carrier) {
            const cyaw = carrier.rotY || 0;
            rp.group.position.set((carrier.x || 0) + Math.sin(cyaw) * 0.92, (carrier.y || 0) + 1.38, (carrier.z || 0) + Math.cos(cyaw) * 0.92);
            rp.group.rotation.set(0, cyaw + Math.PI / 2, 0);
          }
        }

        if (carName) {
          const spec = DATA.VEHICLES.find(v => v.name === carName);
          rp.charMesh.visible = !!(spec && spec.bike) || !!p.tinyCar;
          if (!pSuit && !pAnimal) W3D.setCharacterHelmet(rp.charMesh, !!(spec && spec.bike));
          const boardDist = (spec && spec.bus) ? 15.5 : 12.5;
          if (!p.tinyCar && !G.player.inCar && !G.player.ridingDriver && !isPlayerAntSized() && Math.hypot(G.player.x - tx, G.player.z - tz) < boardDist) {
            G.nearFriendVehicle = { name: p.name, carName, maxSeats: getVehicleMaxSeats(carName) };
          }
        } else {
          rp.charMesh.visible = true;
          if (!pSuit && !pAnimal) W3D.setCharacterHelmet(rp.charMesh, ridingBike);
          const moved = Math.hypot(rp.group.position.x - prevX, rp.group.position.z - prevZ) > 0.018;
          const pts = rp.charMesh.userData.parts;
          if (pts && isRidingSeat) {
            pts.leftLeg.rotation.x = -1.22; pts.rightLeg.rotation.x = -1.22;
            pts.leftArm.rotation.x = ridingBike ? -1.05 : -0.78; pts.rightArm.rotation.x = ridingBike ? -1.05 : -0.78;
          } else if (pts && moved) {
            rp.walkPhase += 0.30; const sw = Math.sin(rp.walkPhase) * 0.68;
            pts.leftLeg.rotation.x = sw; pts.rightLeg.rotation.x = -sw; pts.leftArm.rotation.x = -sw; pts.rightArm.rotation.x = sw;
          } else if (pts) {
            pts.leftLeg.rotation.x *= 0.8; pts.rightLeg.rotation.x *= 0.8;
            pts.leftArm.rotation.x *= 0.8; pts.rightArm.rotation.x *= 0.8;
          }
        }
        if (rp.animalForm) {
          const rSpec = BIO.getSerum(rp.animalForm);
          const movedF = Math.hypot(rp.group.position.x - prevX, rp.group.position.z - prevZ) > 0.015;
          BIO.animateAnimalMesh(rp.charMesh, frame * 0.18, movedF && !p.carriedBy, rp.animalForm === "eagle" && ty > 0.6, frame);
          const distToMe = Math.hypot(G.player.x - rp.group.position.x, G.player.z - rp.group.position.z);
          if (rSpec && rSpec.immobile && distToMe < 7.5) {
            G.nearFrozenFriend = { name: p.name, formName: rSpec.animalName };
          }
          if (rp.animalForm === "baby_form" && !p.carriedBy && !G.carriedBaby && distToMe < 6.0) {
            nearRemoteBaby = { type: "player", name: p.name, label: p.name };
          }
        }
      }
    }
    if (nearRemoteBaby) G.nearCarryBaby = nearRemoteBaby;
  }

  // ---------------- MULTIPLAYER BABY FOLLOW AI + AUTO-DISCONNECT CLEANUP ----------------
  function syncBabies3D(frameNum) {
    const babies = G.worldState.mpBabies || [];
    const curIntId = (G.inInterior && G.currentBuilding) ? G.currentBuilding.id : "";
    const now = Date.now();

    // Auto-check every ~90 frames: if either parent disconnected/went offline (>16s stale), auto-remove baby!
    if (frameNum % 90 === 0 && babies.length > 0) {
      let anyDropped = false;
      babies.forEach(b => {
        if (!b.parents.includes(G.player.name)) return;
        const otherName = b.parents.find(n => n !== G.player.name);
        const otherP = (G.worldState.players || {})[otherName];
        if (!otherP || otherP.online === false || (otherP.lastSeen && now - otherP.lastSeen > 16000)) {
          anyDropped = true;
        }
      });
      if (anyDropped) {
        window.XyroxSync.removeBabiesForPlayer(G.player.name);
        toast("Partner disconnected — Baby automatically vanished!");
        return;
      }
    }

    const activeIds = new Set();
    babies.forEach(b => {
      activeIds.add(b.id);
      if (!G.babyMeshes[b.id]) {
        const mesh = W3D.createBabyCharacter(b.outfitColor || "#facc15");
        mesh.position.set(b.x || G.player.x, b.y || G.player.y, b.z || G.player.z);
        G.babyGroup.add(mesh);
        G.babyMeshes[b.id] = { mesh, walkPhase: 0 };
      }
      const bm = G.babyMeshes[b.id];
      const followName = b.followParent || b.parents[0];
      let targetX = b.x || 0, targetY = b.y || 0, targetZ = b.z || 0, targetRot = 0;
      let targetRegion = b.region || "xyrox", targetInt = b.inInteriorId || "";

      if (followName === G.player.name) {
        targetRegion = G.regionId; targetInt = curIntId;
        targetRot = G.player.rotY;
        targetX = G.player.x - Math.sin(G.player.rotY) * 2.5;
        targetY = G.inInterior ? Math.max(0, G.player.y - (G.posture === "lie" ? 1.5 : 0)) : G.player.y;
        targetZ = G.player.z - Math.cos(G.player.rotY) * 2.5;
      } else if (G.worldState.players && G.worldState.players[followName]) {
        const fp = G.worldState.players[followName];
        targetRegion = fp.region || "xyrox"; targetInt = fp.inInteriorId || "";
        targetRot = targetInt ? (fp.intRotY || 0) : (fp.rotY || 0);
        const fx = targetInt ? (fp.intX || 0) : (fp.x || 0);
        const fy = targetInt ? (fp.intY || 0) : (fp.y || 0);
        const fz = targetInt ? (fp.intZ || 0) : (fp.z || 0);
        targetX = fx - Math.sin(targetRot) * 2.5;
        targetY = fy;
        targetZ = fz - Math.cos(targetRot) * 2.5;
      }

      bm.mesh.visible = (targetRegion === G.regionId && targetInt === curIntId);
      if (!bm.mesh.visible) return;

      const dx = targetX - bm.mesh.position.x, dz = targetZ - bm.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.35) {
        const step = Math.min(dist, dist > 18 ? dist : 0.34);
        bm.mesh.position.x += (dx / dist) * step;
        bm.mesh.position.z += (dz / dist) * step;
        bm.mesh.rotation.y = Math.atan2(dx, dz);
        bm.walkPhase += 0.35;
      }
      bm.mesh.position.y += (targetY - bm.mesh.position.y) * 0.22;

      const parts = bm.mesh.userData.parts;
      if (parts) {
        const sw = dist > 0.4 ? Math.sin(bm.walkPhase) * 0.85 : 0;
        parts.leftLeg.rotation.x = sw; parts.rightLeg.rotation.x = -sw;
        parts.leftArm.rotation.x = -sw; parts.rightArm.rotation.x = sw;
      }
    });

    // Cleanly despawn any removed baby meshes!
    Object.keys(G.babyMeshes).forEach(id => {
      if (!activeIds.has(id)) {
        G.babyGroup.remove(G.babyMeshes[id].mesh);
        delete G.babyMeshes[id];
      }
    });
  }

  // ---------------- MAIN 60 FPS RENDER & CHUNK STREAMING LOOP ----------------
  const miniCanvas = document.getElementById("minimapCanvas");
  const mctx = miniCanvas ? miniCanvas.getContext("2d") : null;
  let frame = 0;



  function spawnEngineHoodEffect(x, y, z, rotY, stage) {
    const hx = x + Math.sin(rotY) * 1.95 + (Math.random() - 0.5) * 0.55;
    const hz = z + Math.cos(rotY) * 1.95 + (Math.random() - 0.5) * 0.55;
    const hy = y + 1.25;
    if (stage === 1) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.45 }));
      m.position.set(hx, hy, hz); G.exteriorGroup.add(m);
      G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.06, vy: 0.09 + Math.random() * 0.05, vz: (Math.random() - 0.5) * 0.06, life: 26, shrink: true });
    } else if (stage === 2) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.72 }));
      m.position.set(hx, hy, hz); G.exteriorGroup.add(m);
      G.particles.push({ mesh: m, vx: (Math.random() - 0.5) * 0.09, vy: 0.12 + Math.random() * 0.07, vz: (Math.random() - 0.5) * 0.09, life: 32, shrink: true });
    } else {
      const fCol = Math.random() > 0.45 ? 0xf97316 : (Math.random() > 0.5 ? 0xef4444 : 0xfde047);
      const fm = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + Math.random() * 0.35, 0), new THREE.MeshBasicMaterial({ color: fCol }));
      fm.position.set(hx, hy + 0.1, hz); G.exteriorGroup.add(fm);
      G.particles.push({ mesh: fm, vx: (Math.random() - 0.5) * 0.10, vy: 0.15 + Math.random() * 0.10, vz: (Math.random() - 0.5) * 0.10, life: 18, shrink: true });
      if (Math.random() < 0.65) {
        const sm = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.78 }));
        sm.position.set(hx, hy + 0.55, hz); G.exteriorGroup.add(sm);
        G.particles.push({ mesh: sm, vx: (Math.random() - 0.5) * 0.10, vy: 0.14, vz: (Math.random() - 0.5) * 0.10, life: 36, shrink: true });
      }
    }
  }

  function triggerCarExplosion(x, y, z, playerInside = false) {
    spawnExplosion(x, y + 0.6, z);
    spawnExplosion(x + 1.5, y + 1.4, z - 1.2);
    G.camShake = 0.95;
    G.traffic.forEach(t => {
      const d = Math.hypot(t.x - x, t.z - z);
      if (d < 16 && d > 0.1) {
        t.kVx = ((t.x - x) / d) * 1.4; t.kVz = ((t.z - z) / d) * 1.4;
        t.kVy = 0.42; t.kSpin = 0.22; t.kRoll = 0.45; t.kTimer = 150;
      }
    });
    if (playerInside) {
      if (G.vehicleMesh) { G.exteriorGroup.remove(G.vehicleMesh); G.vehicleMesh = null; }
      rebuildActiveVehicleCockpit(null);
      G.player.inCar = null; G.player.stolenCar = false; G.player.speed = 0;
      triggerPlayerDeath("Vehicle Exploded");
    } else {
      const pd = Math.hypot(G.player.x - x, G.player.z - z);
      if (pd < 13) damagePlayer(Math.round(75 * (1 - pd / 14)), "Vehicle Explosion");
    }
  }

  function spawnDetachedCarPart(partObj, carX, carY, carZ, carRotY) {
    if (!partObj || !partObj.mesh) return;
    // Clone the actual 3D bumper / bonnet / door / dicky mesh and launch it spinning onto the street!
    const debris = partObj.mesh.clone();
    debris.visible = true;
    const lp = partObj.mesh.position;
    const wx = carX + Math.cos(carRotY) * lp.x + Math.sin(carRotY) * lp.z;
    const wz = carZ - Math.sin(carRotY) * lp.x + Math.cos(carRotY) * lp.z;
    const wy = carY + lp.y + 0.35;
    debris.position.set(wx, wy, wz);
    debris.rotation.set(0, carRotY, 0);
    G.exteriorGroup.add(debris);

    const outAng = carRotY + (partObj.id === "doorL" ? -Math.PI / 2 : partObj.id === "doorR" ? Math.PI / 2 : (Math.random() - 0.5) * 1.1);
    const spd = 0.24 + Math.random() * 0.22;
    G.fallingProps.push({
      mesh: debris, x: wx, y: wy, z: wz,
      vx: Math.sin(outAng) * spd,
      vz: Math.cos(outAng) * spd,
      vy: 0.22 + Math.random() * 0.14,
      tilt: 0.1,
      tiltVel: 0.14 + Math.random() * 0.10,
      fallYaw: outAng,
      isDebris: true,
      settled: false,
      life: 720
    });
    spawnImpactSparks(wx, wy, wz);
  }

  function damageDrivenVehicle(dmg) {
    if (!G.player.inCar || dmg <= 0 || G.carDmgCooldown > 0) return;
    G.carDmgCooldown = 34; // Prevents multi-frame rapid draining from a single crash!
    if (typeof G.player.inCar.hp !== "number") G.player.inCar.hp = 100;
    const prevHp = G.player.inCar.hp;
    // Realistic GTA durability: takes ~12–15 solid crashes to blow up (hits 1–2 do zero visible breakage!)
    const clampedDmg = Math.min(11, Math.max(4, Math.round(dmg)));
    G.player.inCar.hp = Math.max(0, G.player.inCar.hp - clampedDmg);
    const hp = G.player.inCar.hp;

    // Detach real 3D body panels progressively (Bumper -> Bonnet -> Left Door -> Right Door -> Rear Dicky!)
    const ud = G.vehicleMesh && G.vehicleMesh.userData;
    if (ud && ud.detachableParts) {
      ud.detachableParts.forEach(part => {
        if (!part.detached && hp <= part.threshold) {
          part.detached = true;
          part.mesh.visible = false;
          if (part.revealEngine && ud.exposedEngineBay) ud.exposedEngineBay.visible = true;
          spawnDetachedCarPart(part, G.player.x, G.player.y, G.player.z, G.player.rotY);
        }
      });
    }

    if (prevHp > 14 && hp <= 14 && hp > 0) {
      toast("ENGINE ON FIRE! Bail out (EXIT) before the car explodes!");
      playSFX("boom");
    }
    if (hp <= 0) {
      triggerCarExplosion(G.player.x, G.player.y, G.player.z, true);
    }
  }

  function spawnFallingLampPost(x, z, impactDirX, impactDirZ, impactSpd) {
    const mesh = W3D.createFallenLampPost3D(G.regionId === "hyper");
    const baseY = getExteriorGroundY(x, z);
    mesh.position.set(x, baseY, z);
    const fallYaw = Math.atan2(impactDirX, impactDirZ);
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = fallYaw;
    G.exteriorGroup.add(mesh);
    G.fallingProps.push({
      mesh, x, y: baseY, z,
      vx: impactDirX * Math.min(0.85, impactSpd * 0.52),
      vz: impactDirZ * Math.min(0.85, impactSpd * 0.52),
      vy: 0.14 + Math.min(0.22, impactSpd * 0.12),
      tilt: 0.08,
      tiltVel: 0.065 + Math.min(0.11, impactSpd * 0.055),
      fallYaw,
      settled: false,
      life: 900
    });
    spawnImpactSparks(x, baseY + 1.4, z);
    playSFX("crash");
  }

  function applyVehicleCrashKnockback(targetVeh, px, pz, pVx, pVz, playerMass, hitRadius) {
    const dx = targetVeh.x - px, dz = targetVeh.z - pz;
    const dist = Math.hypot(dx, dz) || 0.01;
    if (dist >= hitRadius) return false;
    const impactSpd = Math.hypot(pVx, pVz);
    if (impactSpd < 0.14) return false;

    const nx = dx / dist, nz = dz / dist;
    // v41.0 REALISTIC GROUNDED STREET PUSH & SKID (Slides 4-10m toward footpath/curb, spins realistically, pauses, then drives off — ZERO sky flinging!)
    const pushPow = Math.min(0.88, Math.max(0.26, impactSpd * playerMass * 0.52));
    targetVeh.kVx = nx * pushPow * 0.72 + pVx * 0.34;
    targetVeh.kVz = nz * pushPow * 0.72 + pVz * 0.34;
    targetVeh.kVy = 0; // Stays firmly grounded on road/footpath!
    // Natural yaw spin based on off-center impact angle (turns realistically onto footpath!)
    const cross = (pVx * nz - pVz * nx);
    const spinDir = cross >= 0 ? 1 : -1;
    targetVeh.kSpin = spinDir * Math.min(0.13, 0.045 + pushPow * 0.09);
    targetVeh.kRoll = -spinDir * Math.min(0.14, 0.04 + pushPow * 0.09);
    targetVeh.kTimer = 175;        // ~0.9s skid + ~2.0s shocked pause before driving off!
    targetVeh.recoverPause = 115;  // Stops briefly on footpath before steering back & driving off!
    targetVeh.y = getExteriorGroundY(targetVeh.x, targetVeh.z);

    targetVeh.x = px + nx * (hitRadius + 0.35);
    targetVeh.z = pz + nz * (hitRadius + 0.35);

    const midX = (px + targetVeh.x) * 0.5, midZ = (pz + targetVeh.z) * 0.5;
    spawnImpactSparks(midX, (G.player.y || 0) + 1.0, midZ);
    spawnDriftSmoke(targetVeh.x, targetVeh.z);
    playSFX("crash");
    G.camShake = Math.min(0.48, 0.12 + pushPow * 0.32);
    G.player.suspVy -= Math.min(0.18, 0.06 + pushPow * 0.09);
    G.player.bodyDive += Math.min(0.08, 0.025 + pushPow * 0.04);
    damageDrivenVehicle(Math.round(pushPow * 10));
    // Also dent the hit traffic car's hidden HP!
    if (typeof targetVeh.hp !== "number") targetVeh.hp = 100;
    targetVeh.hp = Math.max(10, targetVeh.hp - Math.round(pushPow * 14));
    const retain = Math.max(0.15, Math.min(0.70, 0.52 * playerMass - 0.14 * pushPow));
    G.player.speed *= retain;
    G.crashCooldown = 16;
    return true;
  }

  function animate() {
    requestAnimationFrame(animate);
    frame++; G.shaderTime += 0.016;

    if (G.skyDome) G.skyDome.userData.uniforms.uTime.value = G.shaderTime;
    if (G.oceanMat) G.oceanMat.uniforms.uTime.value = G.shaderTime;
    if (G.poolWaterMat) G.poolWaterMat.uniforms.uTime.value = G.shaderTime;

    G.fpsFrames++;
    const nowMs = performance.now();
    if (nowMs - G.fpsLast >= 500) {
      G.fpsVal = Math.round((G.fpsFrames * 1000) / (nowMs - G.fpsLast));
      G.fpsFrames = 0; G.fpsLast = nowMs;
      const calls = (G.renderer && G.renderer.info && G.renderer.info.render) ? G.renderer.info.render.calls : 0;
      const fe = document.getElementById("fpsBadge"); if (fe) fe.textContent = `${G.fpsVal} FPS • ${calls} DC`;
      if (G.started && G.isMobileDevice && !G.paused && !G.animSeq && !G.flight.active && !G.space.active) {
        if (G.fpsVal > 0 && G.fpsVal < 26) {
          G._lowFpsStreak = (G._lowFpsStreak || 0) + 1;
          if (G._lowFpsStreak === 6 && !G._autoTurboApplied) {
            G._autoTurboApplied = true;
            G._autoDprCap = 0.95;
            if (G.prefs.streamPreset !== "compact") G.prefs.streamPreset = "compact";
            applyGraphicsPrefs();
            toast("Auto 60 FPS Turbo Activated for smooth mobile gameplay!");
          }
        } else if (G.fpsVal >= 34) {
          G._lowFpsStreak = 0;
        }
      }
    }

    // 1) CINEMATIC INTRO FLYOVER
    if (!G.started) {
      G.introAngle += 0.004;
      G.camera.position.set(Math.sin(G.introAngle) * 165, 64 + Math.sin(G.introAngle * 2) * 10, Math.cos(G.introAngle) * 165);
      G.camera.lookAt(0, 26, -15);
      if (G.chunkMgr) { G.streamStats = G.chunkMgr.tick(G.camera.position.x * 0.45, G.camera.position.z * 0.45, -Math.sin(G.introAngle), -Math.cos(G.introAngle), G.prefs, G.worldState.settings.anwarTowerUnlocked, frame); G.activeChunks = G.streamStats.chunks; }
      G.fountains.forEach(f => { if (f.userData.spire) f.userData.spire.rotation.y += 0.03; });

      G.clouds.forEach(c => { c.position.x += 0.06; if (c.position.x > 460) c.position.x = -460; });
      if (G.skyDome) G.skyDome.position.copy(G.camera.position);
      G.renderer.render(G.scene, G.camera);
      return;
    }


    // 2A) FULL INTERACTIVE SPACE MISSION ENGINE (GANTRY BOARD -> LAUNCH -> ORBIT CABIN/OUTDOOR/EVA TETHER -> STAGE SPLIT -> MOON LANDING -> EARTH RETURN!)
    if (G.space.active) {
      const sp = G.space;
      sp.t++;
      const spdMultS = G.worldState.settings.speedMultiplier || 1.0;

      // Update floating particles during launch / landing
      G.particles.forEach(pt => {
        pt.mesh.position.x += pt.vx; pt.mesh.position.y += pt.vy; pt.mesh.position.z += pt.vz;
        if (pt.shrink) pt.mesh.scale.multiplyScalar(0.97);
        pt.life--;
        if (pt.life <= 0) (pt.parent || G.exteriorGroup).remove(pt.mesh);
      });
      G.particles = G.particles.filter(pt => pt.life > 0);

      if (sp.phase === "gantry_board") {
        // Walk astronaut (and multiplayer crew!) visibly out of the Space Center Building,
        // straight across the illuminated glass-walled Skybridge Pathway right into the XYROX-1 Rocket Hatch Door!
        const dur = 145;
        const frac = Math.min(1, sp.t / dur);
        const lp = sp.launchPad || { x: 361, z: -282, bridgeZ: -294.6, bridgeY: 31.4 };
        const startZ = lp.bridgeZ + 0.4;
        const endZ   = lp.bridgeZ + 9.8; // Right inside the rocket rear airlock hatch!

        G.playerMesh.visible = (frac < 0.96);
        G.playerMesh.position.set(lp.x, lp.bridgeY + 0.05, startZ + (endZ - startZ) * frac);
        G.playerMesh.rotation.set(0, 0, 0); // Facing +Z straight toward the Rocket Hatch Door!
        const parts = G.playerMesh.userData.parts;
        if (parts) {
          const sw = Math.sin(sp.t * 0.28) * 0.65;
          parts.leftLeg.rotation.x = sw; parts.rightLeg.rotation.x = -sw;
          parts.leftArm.rotation.x = -sw * 0.7; parts.rightArm.rotation.x = sw * 0.7;
        }
        if (sp.gantryCrewMeshes && sp.gantryCrewMeshes.length) {
          sp.gantryCrewMeshes.forEach((am, idx) => {
            const f2 = Math.max(0, Math.min(1, frac * 1.15 - (idx + 1) * 0.14));
            am.visible = (f2 > 0.01 && f2 < 0.96);
            am.position.set(lp.x + (idx % 2 === 0 ? -0.45 : 0.45), lp.bridgeY + 0.05, startZ + (endZ - startZ) * f2);
            am.rotation.set(0, 0, 0);
            const ap = am.userData.parts;
            if (ap) { const sw2 = Math.sin(sp.t * 0.28 + idx) * 0.65; ap.leftLeg.rotation.x = sw2; ap.rightLeg.rotation.x = -sw2; }
          });
        }

        // Cinematic side-angle glass skybridge tracking camera (clearly shows VAB Building, Connected Pathway, Astronauts & Towering Rocket!)
        const camX = lp.x + 15.5 - frac * 3.5;
        const camY = lp.bridgeY + 4.8 - frac * 1.2;
        const camZ = startZ + (endZ - startZ) * frac + 6.5;
        G.camera.position.set(camX, camY, camZ);
        G.camera.lookAt(lp.x, lp.bridgeY + 2.2, startZ + (endZ - startZ) * Math.min(1, frac + 0.15));
        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          G.playerMesh.visible = false;
          if (sp.gantryCrewMeshes) sp.gantryCrewMeshes.forEach(m => { m.visible = false; });
          sp.phase = "launch";
          sp.t = 0;
          updateSpaceHudButtons();
          playSFX("horn");
        }
        return;
      }

      if (sp.phase === "launch" && sp.padRocket) {
        const dur = 365;
        const frac = Math.min(1, sp.t / dur);
        const r = sp.padRocket;
        const lp = sp.launchPad;

        if (sp.t < 105) {
          // 0..55: Retract Crew Access Skybridge cleanly away from the rocket!
          if (sp.animBridge) {
            const retFrac = Math.min(1, sp.t / 55);
            const easeRet = retFrac * retFrac * (3 - 2 * retFrac);
            sp.animBridge.rotation.y = easeRet * 1.15; // Swings cleanly 66° sideways back toward VAB!
          }
          if (sp.t < 45) {
            setCinematicCaption("HATCH SEALED — RETRACTING CREW BOARDING SKYBRIDGE...");
          } else {
            const cd = Math.max(1, 3 - Math.floor((sp.t - 45) / 20));
            setCinematicCaption(`T-MINUS ${cd}... WATER DELUGE & MAIN ENGINE IGNITION!`);
            if ((sp.t - 45) % 20 === 1) playSFX("scan_ok");
          }
          // Water deluge steam + pre-liftoff main engine ignition flare!
          if (sp.t > 62) {
            r.userData.mainFlame.visible = true;
            const ignScale = Math.min(1, (sp.t - 62) / 38);
            r.userData.mainFlame.scale.set(0.75 + ignScale * 0.4 + Math.random() * 0.15, 0.45 + ignScale * 0.8 + Math.random() * 0.25, 0.75 + ignScale * 0.4);
            if (sp.t % 2 === 0) {
              for (let k = 0; k < 2; k++) {
                const sm = new THREE.Mesh(G._smokeGeo, k === 0 ? G._smokeMatW : G._smokeMatG); sm.scale.setScalar(0.85 + Math.random() * 0.75);
                sm.position.set(lp.x + (Math.random() - 0.5) * 16, 3.2 + Math.random() * 3, lp.z + (Math.random() - 0.5) * 16);
                G.exteriorGroup.add(sm);
                G.particles.push({ mesh: sm, vx: (Math.random() - 0.5) * 0.95, vy: 0.18 + Math.random() * 0.25, vz: (Math.random() - 0.5) * 0.95, life: 45, shrink: true });
              }
            }
          }
          // Dramatic low-angle heroic launchpad camera framing rocket + retracting skybridge!
          const shakePre = sp.t >= 68 ? 0.95 : 0;
          G.camera.position.set(lp.x + 34 + (Math.random() - 0.5) * shakePre, 24 + (Math.random() - 0.5) * shakePre, lp.z + 44);
          G.camera.lookAt(lp.x, 26, lp.z);
        } else {
          const climbT = (sp.t - 105) / (dur - 105);
          if (climbT < 0.30) setCinematicCaption("LIFTOFF!! XYROX-1 CLEARING THE TOWER!");
          else if (climbT < 0.65) setCinematicCaption("MAX-Q SUPERSONIC CLIMB — PIERCING EARTH'S CLOUDS!");
          else setCinematicCaption("BREAKING ATMOSPHERE — ENTERING STARRY OUTER SPACE!");

          r.userData.mainFlame.visible = true;
          r.userData.mainFlame.scale.set(1.0 + Math.random() * 0.28, 0.95 + Math.random() * 0.55, 1.0 + Math.random() * 0.28);
          if (sp.t % 22 === 0) playSFX("rocket");

          // Smooth accelerating ascent + subtle realistic orbital gravity-turn pitch!
          const alt = 2.6 + Math.pow(climbT, 2.3) * 440;
          const downrangeX = Math.pow(Math.max(0, climbT - 0.30), 2.0) * 58;
          r.position.set(lp.x + downrangeX, alt, lp.z);
          r.rotation.z = -Math.max(0, climbT - 0.30) * 0.28;

          if (climbT < 0.60 && sp.t % 2 === 0) {
            for (let k = 0; k < 2; k++) {
              const sm = new THREE.Mesh(G._smokeGeo, k === 0 ? G._smokeMatW : G._smokeMatG); sm.scale.setScalar(0.85 + Math.random() * 0.72);
              sm.position.set(r.position.x + (Math.random() - 0.5) * 10, Math.max(2.5, alt - 10), lp.z + (Math.random() - 0.5) * 10);
              G.exteriorGroup.add(sm);
              G.particles.push({ mesh: sm, vx: (Math.random() - 0.5) * 0.65, vy: -0.22, vz: (Math.random() - 0.5) * 0.65, life: 42, shrink: true });
            }
          }

          if (G.skyDome && climbT > 0.32) {
            const spDark = Math.min(1, (climbT - 0.32) / 0.58);
            G.skyDome.userData.uniforms.uNightFactor.value = spDark;
            G.skyDome.userData.uniforms.uTopColor.value.setRGB(0.04 * (1 - spDark), 0.26 * (1 - spDark), 0.62 * (1 - spDark));
            G.skyDome.userData.uniforms.uMidColor.value.setRGB(0.22 * (1 - spDark), 0.65 * (1 - spDark), 0.97 * (1 - spDark));
          }

          const shake = 1.25 * (1 - climbT * 0.65);
          const camOrbit = climbT * 0.45;
          G.camera.position.set(
            r.position.x + Math.cos(camOrbit) * 44 + (Math.random() - 0.5) * shake,
            Math.max(16, alt + 16 - climbT * 10) + (Math.random() - 0.5) * shake,
            lp.z + Math.sin(camOrbit) * 14 + 48
          );
          G.camera.lookAt(r.position.x, alt + 18, lp.z);
        }

        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          setupOrbitPlayableStage();
        }
        return;
      }

      if (sp.phase === "stage_split" && sp.rocketMesh) {
        const dur = 195;
        const frac = Math.min(1, sp.t / dur);
        const r = sp.rocketMesh;
        if (sp.cosmosObj) {
          sp.cosmosObj.earth.rotation.y += 0.0018;
          sp.cosmosObj.asteroids.forEach(a => { a.mesh.rotation.x += a.rx; a.mesh.rotation.y += a.ry; });
        }
        // Smooth Dramatic 2-Piece Booster Separation Animation!
        if (frac > 0.12) {
          sp.splitOffset += 0.26;
          r.userData.lowerStage.position.y = -sp.splitOffset;
          r.userData.lowerStage.rotation.z = (frac - 0.12) * 0.55;
          r.userData.lowerStage.rotation.x = (frac - 0.12) * 0.28;
          r.userData.upperFlame.visible = true;
          r.userData.upperFlame.scale.set(1, 0.8 + Math.random() * 0.5, 1);
          if (sp.t === 26) {
            playSFX("boom");
            spawnImpactSparks(r.position.x, r.position.y, r.position.z);
          }
        }
        G.camera.position.set(16 - frac * 6, 4 + frac * 3, 2);
        G.camera.lookAt(0, 0, -24);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          r.userData.lowerStage.visible = false;
          r.userData.lowerStage.position.set(0, 0, 0);
          r.userData.lowerStage.rotation.set(0, 0, 0);
          r.position.set(0, -10, -24);
          r.rotation.set(Math.PI / 2 - 0.18, 0.3, 0);
          sp.stageSplit = true;
          sp.phase = "orbit";
          sp.viewMode = "outdoor";
          setCinematicCaption("");
          updateSpaceHudButtons();
          toast("STAGE SEPARATION COMPLETE! Try EVA Spacewalk or press FLY TO THE MOON!");
        }
        return;
      }

      if (sp.phase === "orbit") {
        syncRemotePlayers3D();
        // Animate Deep Space Earth, Spiral Galaxy & Tumbling Asteroids!
        if (sp.cosmosObj) {
          sp.cosmosObj.earth.rotation.y += 0.0014;
          sp.cosmosObj.galaxy.rotation.z += 0.0005;
          sp.cosmosObj.asteroids.forEach(a => { a.mesh.rotation.x += a.rx; a.mesh.rotation.y += a.ry; });
        }
        if (sp.rocketMesh && sp.rocketMesh.userData.upperFlame) {
          sp.rocketMesh.userData.upperFlame.scale.set(1, 0.85 + Math.random() * 0.3, 1);
        }

        let fwdS = (G.keys["w"] || G.keys["arrowup"] || G.touchCar.gas) ? 1 : (G.keys["s"] || G.keys["arrowdown"] || G.touchCar.brake) ? -1 : 0;
        let turnS = (G.keys["a"] || G.keys["arrowleft"] || G.touchCar.left) ? 1 : (G.keys["d"] || G.keys["arrowright"] || G.touchCar.right) ? -1 : 0;
        if (G.joy.active) { if (Math.abs(G.joy.y) > 0.08) fwdS = -G.joy.y; if (Math.abs(G.joy.x) > 0.08) turnS = -G.joy.x; }

        if (sp.viewMode === "cabin" && sp.cabinObj) {
          // WALKABLE & SITTABLE IN-FLIGHT SPACESHIP CABIN!
          const prEl = document.getElementById("interactPrompt");
          if (G.posture !== "stand") {
            G.playerMesh.visible = true;
            G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
            G.playerMesh.rotation.set(0, G.player.rotY, 0);
            const p = G.playerMesh.userData.parts;
            if (p) { p.leftLeg.rotation.x = -1.45; p.rightLeg.rotation.x = -1.45; }
            if (Math.hypot(fwdS, turnS) > 0.65) standUpPosture();
            prEl.style.display = "none";
          } else {
            const cFX = -Math.sin(G.player.camYaw), cFZ = -Math.cos(G.player.camYaw), cRX = Math.cos(G.player.camYaw), cRZ = -Math.sin(G.player.camYaw);
            let mx = 0, mz = 0;
            if (Math.abs(fwdS) > 0.05) { mx += cFX * fwdS; mz += cFZ * fwdS; }
            if (Math.abs(turnS) > 0.05) { mx -= cRX * turnS; mz -= cRZ * turnS; }
            const mov = Math.hypot(mx, mz) > 0.05;
            if (mov) {
              const l = Math.hypot(mx, mz);
              G.player.x += (mx / l) * 0.24; G.player.z += (mz / l) * 0.24;
              G.player.rotY = Math.atan2(mx, mz); G.player.walkCycle += 0.22;
            }
            const cb = sp.cabinObj.bounds;
            const iRes = PHYS.solveInterior(G.player.x, 0, G.player.z, 0.78, cb.halfW, cb.halfD, sp.cabinObj.colliders || [], [], []);
            G.player.x = iRes.x; G.player.z = iRes.z;
            G.playerMesh.visible = (G.player.camMode !== 1);
            G.playerMesh.position.set(G.player.x, 0, G.player.z);
            G.playerMesh.rotation.set(0, G.player.rotY, 0);
            const p = G.playerMesh.userData.parts;
            if (p) { const sw = mov ? Math.sin(G.player.walkCycle) * 0.65 : 0; p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw; }

            // Check cabin hotspots (Pilot Seat, Window Chairs, EVA Airlock!)
            G.nearHotspot = null;
            for (const hs of sp.cabinObj.hotspots) {
              if (Math.hypot(G.player.x - hs.x, G.player.z - hs.z) < 3.6) { G.nearHotspot = hs; break; }
            }
            if (G.nearHotspot) {
              prEl.innerHTML = `<span class="svg-ico">${ICO[G.nearHotspot.type === "sit" ? "sit" : "rocket"]}</span> ${G.nearHotspot.label}`;
              prEl.style.display = "inline-flex";
              G.inInterior = true; // Lets ACT button route to G.nearHotspot cleanly!
            } else { prEl.style.display = "none"; G.inInterior = false; }
          }
          if (G.player.camMode === 1) {
            G.camera.position.set(G.player.x, G.player.y + 3.0, G.player.z);
            G.camera.lookAt(G.player.x - Math.sin(G.player.camYaw) * 20, G.player.y + 3.0 - G.player.camPitch * 12, G.player.z - Math.cos(G.player.camYaw) * 20);
          } else {
            G.camera.position.set(G.player.x + Math.sin(G.player.camYaw) * 6.5, G.player.y + 3.6 + G.player.camPitch * 4, G.player.z + Math.cos(G.player.camYaw) * 6.5);
            G.camera.lookAt(G.player.x, G.player.y + 2.1, G.player.z - 2.0);
          }
        } else if (sp.viewMode === "eva" && sp.evaMesh) {
          // === FREE 3D ZERO-G EVA SPACEWALK WITH VISIBLE TETHER BELT CABLE! ===
          G.inInterior = false;
          document.getElementById("interactPrompt").style.display = "none";
          const ep = sp.evaPos;
          const cFX = -Math.sin(G.player.camYaw), cFZ = -Math.cos(G.player.camYaw), cRX = Math.cos(G.player.camYaw), cRZ = -Math.sin(G.player.camYaw);
          const upS = (G.keys[" "] || G.keys["q"] || G.touchCar.heliUp) ? 1 : (G.keys["c"] || G.keys["control"] || G.touchCar.heliDown) ? -1 : 0;
          let thrusting = false;
          if (Math.abs(fwdS) > 0.05) { ep.x += cFX * fwdS * 0.28; ep.z += cFZ * fwdS * 0.28; thrusting = true; }
          if (Math.abs(turnS) > 0.05) { ep.x -= cRX * turnS * 0.28; ep.z -= cRZ * turnS * 0.28; thrusting = true; }
          if (upS !== 0) { ep.y += upS * 0.24; thrusting = true; }

          // Keep astronaut safely tethered within 36m radius of the Spaceship airlock anchor!
          const anchor = G._evaV1;
          const dx = ep.x - anchor.x, dy = ep.y - anchor.y, dz = ep.z - anchor.z;
          const dT = Math.hypot(dx, dy, dz);
          if (dT > 36) { const s = 36 / dT; ep.x = anchor.x + dx * s; ep.y = anchor.y + dy * s; ep.z = anchor.z + dz * s; }

          const bob = Math.sin(frame * 0.045) * 0.18;
          sp.evaMesh.position.set(ep.x, ep.y + bob, ep.z);
          sp.evaMesh.rotation.set(Math.sin(frame * 0.03) * 0.16, G.player.camYaw + Math.PI, Math.cos(frame * 0.025) * 0.12);
          const epParts = sp.evaMesh.userData.parts;
          if (epParts) {
            if (epParts.jetL) epParts.jetL.visible = thrusting;
            if (epParts.jetR) epParts.jetR.visible = thrusting;
            epParts.leftLeg.rotation.x = 0.25 + Math.sin(frame * 0.05) * 0.12;
            epParts.rightLeg.rotation.x = -0.15 + Math.cos(frame * 0.05) * 0.12;
          }

          // Update Live Dynamic Curved 3D Tether Safety Belt Cable ("വള്ളി ബെൽറ്റ്")!
          if (sp.tetherLine) {
            G._evaV2.set(ep.x, ep.y + bob + 1.25, ep.z);
            G._evaV3.addVectors(anchor, G._evaV2).multiplyScalar(0.5);
            G._evaV3.y -= 1.6 + Math.sin(frame * 0.05) * 0.45;
            sp.tetherLine.geometry.setFromPoints(new THREE.QuadraticBezierCurve3(anchor, G._evaV3, G._evaV2).getPoints(20));
          }

          G.camera.position.set(ep.x + Math.sin(G.player.camYaw) * 9.5, ep.y + 3.2 + G.player.camPitch * 6, ep.z + Math.cos(G.player.camYaw) * 9.5);
          G.camera.lookAt(ep.x, ep.y + 1.6, ep.z);
        } else {
          // OUTDOOR SPACESHIP ORBIT VIEW!
          G.inInterior = false;
          document.getElementById("interactPrompt").style.display = "none";
          const camD = 30;
          G.camera.position.set(Math.sin(G.player.camYaw) * camD, 4 + G.player.camPitch * 16, -24 + Math.cos(G.player.camYaw) * camD);
          G.camera.lookAt(0, -4, -24);
        }
        G.renderer.render(G.scene, G.camera);
        return;
      }

      if (sp.phase === "moon_transit" && sp.rocketMesh) {
        // CINEMATIC DEEP-SPACE FLIGHT FOCUSED STRAIGHT TOWARD THE GIANT 3D MOON!
        const dur = 215;
        const frac = Math.min(1, sp.t / dur);
        const ease = frac * frac * (3 - 2 * frac);
        const r = sp.rocketMesh;

        if (sp.cosmosObj) {
          sp.cosmosObj.moon.rotation.y += 0.004;
          sp.cosmosObj.earthGrp.rotation.y += 0.002;
          // Moon grows steadily closer and more dramatic right in front of the spaceship!
          sp.cosmosObj.moon.position.z = -210 + ease * 115;
          sp.cosmosObj.moon.scale.setScalar(1.15 + ease * 1.15);
          sp.cosmosObj.asteroids.forEach(a => {
            a.mesh.position.z += 1.45;
            if (a.mesh.position.z > 65) a.mesh.position.z = -180;
            a.mesh.rotation.x += a.rx; a.mesh.rotation.y += a.ry;
          });
        }

        // Spaceship aims directly toward the Moon (-Z) and glides forward with glowing lunar thruster!
        const shipZ = 12 - ease * 62;
        r.position.set(Math.sin(sp.t * 0.03) * 0.4, Math.cos(sp.t * 0.025) * 0.3, shipZ);
        r.rotation.set(-Math.PI / 2, 0, Math.sin(sp.t * 0.02) * 0.08);
        r.userData.upperFlame.visible = true;
        r.userData.upperFlame.scale.set(1.15 + Math.random() * 0.25, 1.3 + Math.random() * 0.6, 1.15 + Math.random() * 0.25);

        if (sp.t % 26 === 0) playSFX("rocket");
        if (frac < 0.50) setCinematicCaption("SPACESHIP FOCUSED ON THE MOON — CRUISING ACROSS DEEP SPACE!");
        else setCinematicCaption("APPROACHING LUNAR ORBIT — PREPARING FOR MOON LANDING!");

        // Sweeping over-the-shoulder space chase camera looking past the spaceship straight at the Giant Moon!
        G.camera.position.set(15 - ease * 6, 7 - ease * 2, shipZ + 32 - ease * 6);
        G.camera.lookAt(0, 3, shipZ - 42);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          beginMoonSurfaceLandingPhase();
        }
        return;
      }

      if (sp.phase === "moon_landing" && sp.rocketMesh) {
        const dur = 240;
        const frac = Math.min(1, sp.t / dur);
        const r = sp.rocketMesh;
        // Smooth retro-thruster descent onto Illuminated Lunar Landing Pad!
        const startY = 108, endY = -17.0;
        const ease = 1 - Math.pow(1 - frac, 2.4);
        const cy = startY + (endY - startY) * ease;
        r.position.set(0, cy, -14);
        r.userData.upperFlame.visible = frac < 0.94;
        r.userData.upperFlame.scale.set(1.15, 0.75 + Math.random() * 0.55, 1.15);
        if (sp.t % 28 === 0 && frac < 0.9) playSFX("rocket");
        if (frac > 0.68 && sp.t % 3 === 0) {
          spawnDriftSmoke((Math.random() - 0.5) * 16, -14 + (Math.random() - 0.5) * 16);
        }
        if (frac < 0.45) setCinematicCaption("DESCENDING OVER LUNAR CRATERS — LANDING LEGS LOCKED!");
        else if (frac < 0.88) setCinematicCaption("FIRING GOLDEN RETRO-THRUSTERS — APPROACHING LUNAR PAD!");
        else setCinematicCaption("LUNAR TOUCHDOWN CONFIRMED — WELCOME TO THE MOON!");

        G.camera.position.set(30 - frac * 10, Math.max(7, cy + 28), 18 - frac * 7);
        G.camera.lookAt(0, Math.max(4, cy + 22), -14);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          cleanupSpaceSceneObjects();
          sp.active = false; sp.phase = "idle";
          if (G.moonObj && G.moonObj.lander) G.moonObj.lander.visible = true;
          const mSq = MP ? Math.max(0, MP.getSquad().findIndex(p => p.name === G.player.name)) : 0;
          G.player.x = (mSq % 4) * 2.8 - 2.8; G.player.y = 0; G.player.z = 1.5 + Math.floor(mSq / 4) * 2.5; G.player.rotY = 0; G.player.vy = 0;
          G.player.spaceSuit = true;
          rebuildPlayerCharacterMesh();
          G.playerMesh.visible = true;
          document.getElementById("hud").style.display = "block";
          setCinematicCaption("");
          updateSpaceHudButtons();
          refreshControlCluster(); updateHUD();
          playSFX("cash");
          toast("TOUCHDOWN ON THE MOON!! Enjoy pure 1/6th Low-Gravity Moonwalking — explore Lunar Base, Crystals & Craters, or board your ship to Return to Earth!");
        }
        return;
      }

      if (sp.phase === "moon_liftoff" && sp.rocketMesh) {
        // PHASE A OF EARTH RETURN: Astronaut boards Moon Spaceship -> Ignites Lunar Ascent Engine -> Blasts Off the Moon into Space!
        const dur = 195;
        const r = sp.rocketMesh;

        if (sp.t < 58) {
          const bf = sp.t / 58;
          G.playerMesh.visible = (bf < 0.94);
          G.playerMesh.position.set(0, 0.35 + bf * 1.4, -4.5 - bf * 6.5);
          G.playerMesh.rotation.set(0, Math.PI, 0);
          const p = G.playerMesh.userData.parts;
          if (p) { const sw = Math.sin(sp.t * 0.25) * 0.6; p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw; }
          setCinematicCaption("ASTRONAUT BOARDING MOON SPACESHIP — IGNITION SEQUENCE READY!");
          G.camera.position.set(16 - bf * 3, 6.5, 4 - bf * 2);
          G.camera.lookAt(0, 5.5, -11);
        } else {
          G.playerMesh.visible = false;
          const lf = (sp.t - 58) / (dur - 58);
          r.userData.upperFlame.visible = true;
          r.userData.upperFlame.scale.set(1.25 + Math.random() * 0.3, 1.1 + Math.random() * 0.6, 1.25 + Math.random() * 0.3);
          if (lf > 0.25) r.userData.legs.forEach(l => { l.visible = false; });

          const cy = -17.0 + Math.pow(lf, 2.2) * 165;
          r.position.set(0, cy, -14);

          if (lf < 0.45 && sp.t % 2 === 0) {
            spawnDriftSmoke((Math.random() - 0.5) * 18, -14 + (Math.random() - 0.5) * 18);
          }
          if (sp.t % 24 === 0) playSFX("rocket");
          setCinematicCaption(lf < 0.45 ? "LUNAR LIFTOFF!! BLASTING OFF THE MOON SURFACE!" : "LEAVING LUNAR ORBIT -> ENTERING DEEP SPACE!");

          const shk = (1 - lf * 0.7) * 0.85;
          G.camera.position.set(24 + (Math.random() - 0.5) * shk, Math.max(8, cy + 28) + (Math.random() - 0.5) * shk, 16);
          G.camera.lookAt(0, cy + 22, -14);
        }
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          beginEarthTransitPhase();
        }
        return;
      }

      if (sp.phase === "earth_transit" && sp.rocketMesh) {
        // PHASE B OF EARTH RETURN: Deep Space Flight Focusing Directly Toward Glowing Blue 3D Earth!
        const dur = 220;
        const frac = Math.min(1, sp.t / dur);
        const ease = frac * frac * (3 - 2 * frac);
        const r = sp.rocketMesh;

        if (sp.cosmosObj) {
          sp.cosmosObj.earthGrp.rotation.y += 0.003;
          // Glowing 3D Earth looms larger and brighter dead-ahead!
          sp.cosmosObj.earthGrp.position.z = -225 + ease * 110;
          sp.cosmosObj.earthGrp.scale.setScalar(1.05 + ease * 0.95);
          sp.cosmosObj.asteroids.forEach(a => {
            a.mesh.position.z += 1.5;
            if (a.mesh.position.z > 65) a.mesh.position.z = -180;
            a.mesh.rotation.x += a.rx; a.mesh.rotation.y += a.ry;
          });
        }

        const shipZ = 12 - ease * 64;
        r.position.set(Math.sin(sp.t * 0.03) * 0.4, Math.cos(sp.t * 0.025) * 0.3, shipZ);
        r.rotation.set(-Math.PI / 2, 0, Math.sin(sp.t * 0.02) * 0.08);
        r.userData.upperFlame.visible = true;
        r.userData.upperFlame.scale.set(1.15 + Math.random() * 0.25, 1.3 + Math.random() * 0.6, 1.15 + Math.random() * 0.25);

        if (sp.t % 26 === 0) playSFX("rocket");
        if (frac < 0.55) setCinematicCaption("SPACESHIP FOCUSED ON EARTH — FLYING HOME THROUGH DEEP SPACE!");
        else setCinematicCaption("APPROACHING EARTH ATMOSPHERE — PREPARING HEATSHIELD FOR RE-ENTRY!");

        G.camera.position.set(-15 + ease * 5, 7 - ease * 2, shipZ + 32 - ease * 5);
        G.camera.lookAt(0, 0, shipZ - 45);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          beginEarthReentryLandingPhase();
        }
        return;
      }

      if (sp.phase === "return_earth" && sp.rocketMesh) {
        const dur = 290;
        const frac = Math.min(1, sp.t / dur);
        const r = sp.rocketMesh;
        const rt = sp.returnTarget || { x: 423, z: -278 };

        // Phase 1 (0..0.42): Fiery Atmospheric Re-Entry Plasma Glow!
        // Phase 2 (0.42..0.94): Triple Parachutes + Vertical Retro-Thruster Touchdown onto Xyrox Space Center Ground!
        const startY = 220, endY = -16.2;
        const ease = 1 - Math.pow(1 - frac, 2.1);
        const cy = startY + (endY - startY) * ease;
        r.position.set(rt.x, cy, rt.z);

        const inReentry = (frac < 0.42);
        r.userData.plasmaCone.visible = inReentry;
        r.userData.chutes.visible = (!inReentry && frac < 0.96);
        r.userData.upperFlame.visible = (frac > 0.68 && frac < 0.96);
        if (inReentry) {
          setCinematicCaption("FIERY ATMOSPHERIC RE-ENTRY — HEATSHIELD AT 2,800°C!");
          r.userData.plasmaCone.scale.set(0.95 + Math.random() * 0.15, 0.9 + Math.random() * 0.25, 0.95 + Math.random() * 0.15);
        } else if (frac < 0.85) {
          setCinematicCaption("PARACHUTES DEPLOYED — DESCENDING TO XYROX SPACE CENTER GROUND!");
        } else {
          setCinematicCaption("TOUCHDOWN AT XYROX SPACE CENTER LANDING PAD — WELCOME BACK TO EARTH!");
        }
        if (sp.t % 26 === 0 && frac < 0.92) playSFX("rocket");
        if (frac > 0.80 && sp.t % 2 === 0) spawnDriftSmoke(rt.x + (Math.random() - 0.5) * 14, rt.z + (Math.random() - 0.5) * 14);

        const shake = inReentry ? 0.9 : 0;
        G.camera.position.set(rt.x + 36 + (Math.random() - 0.5) * shake, Math.max(12, cy + 32), rt.z + 36);
        G.camera.lookAt(rt.x, Math.max(5, cy + 24), rt.z);
        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);

        if (sp.t >= dur) {
          cleanupSpaceSceneObjects();
          sp.active = false; sp.phase = "idle";
          const rSq = MP ? Math.max(0, MP.getSquad().findIndex(p => p.name === G.player.name)) : 0;
          G.player.x = rt.x + (rSq % 4) * 3.0 - 3.0; G.player.y = 0; G.player.z = rt.z + 12 + Math.floor(rSq / 4) * 2.5; G.player.rotY = Math.PI; G.player.vy = 0;
          G.player.money += 100000;
          rebuildPlayerCharacterMesh();
          G.playerMesh.visible = true;
          document.getElementById("hud").style.display = "block";
          setCinematicCaption("");
          updateSpaceHudButtons();
          applyStreamingFogBounds();
          refreshControlCluster(); syncPlayerToWorld(); updateHUD();
          playSFX("cash");
          toast("SAFE EARTH RETURN AT XYROX SPACE CENTER GROUND! Moon Mission Bonus: +$100,000!");
        }
        return;
      }
    }

    // 2) PREMIUM 3-STAGE FLIGHT SEQUENCE: BOARDING CABIN WALK -> INDOOR/OUTDOOR CRUISE -> RUNWAY TOUCHDOWN LANDING!
    if (G.flight.active) {
      const fl = G.flight, cab = fl.cabinGroup, pl = fl.planeMesh;
      if (fl.phase === "boarding" && cab) {
        fl.progress += 0.0075;
        const pList = (cab.userData.cabinPassengers && cab.userData.cabinPassengers.length) ? cab.userData.cabinPassengers : [];
        pList.forEach(item => {
          const walkFrac = Math.min(1, Math.max(0, fl.progress * 1.32 - item.idx * 0.08));
          const m = item.mesh;
          m.position.z = item.startZ + (item.seat.z - item.startZ) * Math.min(1, walkFrac / 0.82);
          m.position.x = walkFrac > 0.82 ? ((walkFrac - 0.82) / 0.18) * item.seat.x : 0;
          m.position.y = walkFrac >= 0.96 ? 0.35 : 0;
          const parts = m.userData.parts;
          if (parts) {
            if (walkFrac >= 0.96) {
              parts.leftLeg.rotation.x = -1.42; parts.rightLeg.rotation.x = -1.42;
              parts.leftArm.rotation.x = -0.5; parts.rightArm.rotation.x = -0.5;
            } else {
              const sw = Math.sin(frame * 0.25 + item.idx) * 0.65;
              parts.leftLeg.rotation.x = sw; parts.rightLeg.rotation.x = -sw;
              parts.leftArm.rotation.x = -sw; parts.rightArm.rotation.x = sw;
            }
          }
        });
        G.camera.position.set(0.3, 2.55, 13.0 - fl.progress * 11.2);
        G.camera.lookAt(0, 2.2, -10);
        G.renderer.render(G.scene, G.camera);
        if (fl.progress >= 1.0) {
          fl.phase = "cruise"; fl.progress = 0;
          document.getElementById("flightSub").textContent = "In Flight at 32,000 ft • Tap button below for Indoor Cabin / Outside Plane View!";
          setCinematicCaption("CRUISING TO " + DATA.REGIONS[fl.destRegion].name + " — ENJOY THE VIEW!");
        }
        return;
      }

      if (fl.phase === "cruise") {
        fl.progress += 0.0034;
        if (cab && cab.userData.cabinClouds) {
          cab.userData.cabinClouds.forEach(cl => { cl.position.z += 0.85; if (cl.position.z > 48) cl.position.z = -52; });
        }
        if (fl.viewMode === "indoor" && cab) {
          // Seated Indoor Window-Seat View looking past Cabin Seats & right out the Oval Airplane Window at Clouds & Wing!
          const sway = Math.sin(frame * 0.04) * 0.06;
          G.camera.position.set(1.45, 2.35 + sway, -1.6);
          G.camera.lookAt(8.5, 2.05 + sway * 0.5, -2.8);
        } else if (pl) {
          // Outdoor Cinematic Airliner Sky View!
          pl.position.set(0, 78 + Math.sin(fl.progress * Math.PI) * 20, 140 - fl.progress * 280);
          pl.rotation.set(0, Math.PI, Math.sin(fl.progress * Math.PI * 2) * 0.09);
          G.camera.position.set(pl.position.x + 26, pl.position.y + 9, pl.position.z + 28);
          G.camera.lookAt(pl.position);
        }
        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);

        if (fl.progress >= 1.0) {
          // Transition to Epic Runway Touchdown Landing Animation!
          fl.phase = "landing"; fl.progress = 0; fl.landSmokeDone = false;
          if (cab) cab.visible = false;
          G.exteriorGroup.visible = true;
          if (pl) pl.visible = true;
          const btn = document.getElementById("flightViewToggleBtn");
          if (btn) btn.style.display = "none";
          document.getElementById("flightSub").textContent = "Final Approach — Landing on International Runway!";
          setCinematicCaption("LANDING APPROACH — TOUCHDOWN AT " + DATA.REGIONS[fl.destRegion].name + " AIRPORT!");
        }
        return;
      }

      if (fl.phase === "landing" && pl) {
        fl.progress += 0.0062;
        const isHyperDest = (fl.destRegion === "hyper");
        const rwx = isHyperDest ? -45 : -155;
        const rwStartZ = isHyperDest ? 420 : 510;
        const rwEndZ = isHyperDest ? 225 : 315;
        const t = Math.min(1, fl.progress);

        // Smooth glide slope -> realistic nose-up flare -> runway touchdown at t = 0.62 -> rollout braking!
        const pz = rwStartZ + (rwEndZ - rwStartZ) * t;
        const py = t < 0.62 ? Math.pow(1 - t / 0.62, 1.8) * 58 : 0;
        const flarePitch = (t > 0.45 && t < 0.72) ? Math.sin(((t - 0.45) / 0.27) * Math.PI) * 0.14 : (t < 0.45 ? -0.07 : 0);

        pl.position.set(rwx, py, pz);
        pl.rotation.set(flarePitch, Math.PI, 0);

        // Tire Touchdown Smoke Burst + Sound at exact runway contact!
        if (t >= 0.62 && !fl.landSmokeDone) {
          fl.landSmokeDone = true;
          playSFX("crash");
          for (let s = 0; s < 10; s++) spawnDriftSmoke(rwx + (Math.random() - 0.5) * 6, pz + (Math.random() - 0.5) * 5);
        }
        G.particles.forEach(pt => { pt.mesh.position.x += pt.vx; pt.mesh.position.y += pt.vy; pt.mesh.position.z += pt.vz; if (pt.shrink) pt.mesh.scale.multiplyScalar(0.95); pt.life--; if (pt.life <= 0) (pt.parent || G.exteriorGroup).remove(pt.mesh); });
        G.particles = G.particles.filter(pt => pt.life > 0);

        G.camera.position.set(rwx + 32, Math.max(8, py + 11), pz - 24);
        G.camera.lookAt(rwx, py + 5, pz);
        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);
        if (fl.progress >= 1.0) finishFlightCutscene();
        return;
      }
    }

    // 2B) SELECTIVE PREMIUM SHORT ANIMATIONS (TAXI KEY HANDOVER, AIRPORT LASER SCAN, BUS BOARDING, TAXI PICKUP!)
    if (G.animSeq) {
      const a = G.animSeq;
      a.t++;
      const frac = Math.min(1, a.t / a.duration);

      if (a.type === "taxi_key_handover") {
        // Boss extends arm & hands spinning 3D Golden Car Key across counter -> Player equips Taxi Uniform!
        if (a.bossNpc && a.bossNpc.userData.parts) {
          a.bossNpc.userData.parts.rightArm.rotation.x = -1.35 * Math.sin(Math.min(1, frac * 1.4) * Math.PI / 2);
        }
        if (G.playerMesh && G.playerMesh.userData.parts) {
          G.playerMesh.visible = true;
          G.playerMesh.position.set(0, 0, -1.2); G.playerMesh.rotation.set(0, Math.PI, 0);
          G.playerMesh.userData.parts.rightArm.rotation.x = -1.25 * Math.max(0, (frac - 0.25) * 1.3);
        }
        if (a.keyMesh) {
          const kf = Math.min(1, Math.max(0, (frac - 0.12) / 0.58));
          a.keyMesh.position.set(1.6 * (1 - kf) + 0.5 * kf, 2.55 + Math.sin(kf * Math.PI) * 1.15, -3.1 + kf * 1.8);
          a.keyMesh.rotation.y += 0.22; a.keyMesh.scale.setScalar(1.35);
        }
        if (a.t === Math.floor(a.duration * 0.72)) {
          W3D.setCharacterTaxiUniform(G.playerMesh, true, G.player.outfitColor);
          playSFX("scan_ok");
          setCinematicCaption("TAXI UNIFORM & KEY EQUIPPED — HEADING TO YOUR YELLOW CAB!");
        }
        G.camera.position.set(3.8 - frac * 1.8, 3.2, 2.4 - frac * 1.2);
        G.camera.lookAt(0, 2.5, -2.8);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          if (a.keyMesh) { a.keyMesh.position.set(1.6, 2.55, -3.1); a.keyMesh.scale.setScalar(1); }
          setCinematicCaption("");
          G.animSeq = null;
          startTaxiShiftAfterKeyAnim();
        }
        return;
      }

      if (a.type === "airport_scan") {
        // Walk smoothly under Airport Metal Detector Arch while glowing 3D Laser Beam scans up & down!
        G.player.x = a.startX * (1 - frac);
        G.player.z = 2.6 - frac * 5.2;
        G.player.rotY = Math.PI;
        G.playerMesh.visible = true;
        G.playerMesh.position.set(G.player.x, 0, G.player.z); G.playerMesh.rotation.set(0, Math.PI, 0);
        const p = G.playerMesh.userData.parts;
        if (p) { const sw = Math.sin(a.t * 0.24) * 0.65; p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw; }
        if (G.interiorObj && G.interiorObj.securityScanBar) {
          G.interiorObj.securityScanBar.visible = true;
          G.interiorObj.securityScanBar.position.y = 0.8 + Math.abs(Math.sin(a.t * 0.14)) * 4.2;
          G.interiorObj.securityScanBar.material.color.setHex(frac > 0.75 ? 0x22c55e : 0x38bdf8);
        }
        if (a.t === Math.floor(a.duration * 0.75)) {
          if (G.interiorObj && G.interiorObj.securityLightMat) G.interiorObj.securityLightMat.color.setHex(0x22c55e);
          playSFX("scan_ok");
          setCinematicCaption("SECURITY CHECK PASSED (GREEN) — PROCEED TO GATE A1!");
        }
        G.camera.position.set(6.5, 3.8, 4.5);
        G.camera.lookAt(0, 2.5, 0);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          if (G.interiorObj && G.interiorObj.securityScanBar) G.interiorObj.securityScanBar.visible = false;
          G.airportState.securityCleared = true;
          setCinematicCaption("");
          G.animSeq = null;
          toast(G.player.isVIP ? "VIP FAST-TRACK SECURITY CLEARED! Walk to Gate A1!" : "SECURITY SEARCH PASSED! Walk to Gate A1 to board!");
        }
        return;
      }

      if (a.type === "bus_board") {
        // Crisp 1.4s Bus Boarding Animation: Player walks to bus door & boards -> Bus pulls out smoothly!
        const walkF = Math.min(1, frac * 1.55);
        if (walkF < 1) {
          G.player.x = a.startX + (a.busX - 1.6 - a.startX) * walkF;
          G.player.z = a.startZ + (a.busZ + 2.8 - a.startZ) * walkF;
          G.playerMesh.visible = true;
          G.playerMesh.position.set(G.player.x, 0, G.player.z);
          G.playerMesh.rotation.set(0, Math.atan2(a.busX - a.startX, a.busZ - a.startZ), 0);
          const p = G.playerMesh.userData.parts;
          if (p) { const sw = Math.sin(a.t * 0.3) * 0.65; p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw; }
        } else {
          G.playerMesh.visible = false;
          a.tempBus.position.z += 0.48;
          if (a.tempBus.userData.wheels) a.tempBus.userData.wheels.forEach(w => w.rotation.x += 0.3);
        }
        G.camera.position.set(a.busX + 10, 5.2, a.busZ + 11);
        G.camera.lookAt(a.tempBus.position.x, 2.2, a.tempBus.position.z);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          G.exteriorGroup.remove(a.tempBus);
          G.player.x = a.targetStop.x + 2.5; G.player.y = 0; G.player.z = a.targetStop.z + 2.5;
          G.playerMesh.visible = true;
          setCinematicCaption("");
          G.animSeq = null;
          syncPlayerToWorld(); updateHUD();
          toast(`Arrived at ${a.targetStop.name} via Metro City Bus!`);
        }
        return;
      }

      if (a.type === "mini_inner_door") {
        // === v41.0 SWING INNER MAGIC TREE DOOR OPEN -> WALK THROUGH GLOWING PORTAL -> LAUNCH OZ VORTEX! ===
        const tr = a.treeObj;
        const openF = Math.min(1, frac * 1.75);
        if (tr && tr.innerDoorPivot) tr.innerDoorPivot.rotation.y = -1.45 * openF;
        if (tr && tr.innerPortalSwirl) tr.innerPortalSwirl.rotation.z += 0.09;

        const walkF = Math.max(0, (frac - 0.35) / 0.65);
        const px = a.startX + (a.portalX - a.startX) * walkF;
        const pz = a.startZ + (a.portalZ - a.startZ) * walkF;
        G.player.x = px; G.player.z = pz; G.player.y = 0.08; G.player.rotY = Math.PI;
        if (G.playerMesh) {
          G.playerMesh.visible = true;
          G.playerMesh.position.set(px, 0.08, pz);
          G.playerMesh.rotation.set(0, Math.PI, 0);
          if (BIO && BIO.animateAnimalMesh) BIO.animateAnimalMesh(G.playerMesh, a.t * 0.35, walkF > 0, false, frame);
        }
        // Intimate Macro Camera right inside the glowing hollow tree chamber watching the Magic Door open!
        G.camera.near = 0.04; G.camera.updateProjectionMatrix();
        G.camera.position.set(tr.x, 0.72, tr.z + 1.45 - walkF * 0.65);
        G.camera.lookAt(tr.x, 0.45, tr.z - 0.85);
        G.renderer.render(G.scene, G.camera);

        if (a.t >= a.duration) {
          G.animSeq = null;
          startMiniWorldVortexTravel(true, tr);
        }
        return;
      }

      if (a.type === "mini_vortex") {
        // === v41.0 OZ-STYLE MYSTERIOUS DIMENSIONAL VORTEX TRAVEL ANIMATION ===
        const vObj = a.vortex;
        vObj.uniforms.uTime.value = a.t * 0.045;
        const speedZ = a.entering ? 1.45 : -1.45;
        vObj.shards.forEach((sh, idx) => {
          sh.a += 0.045 * (idx % 2 === 0 ? 1 : -1);
          sh.z += speedZ;
          if (sh.z > 6) sh.z -= 100;
          if (sh.z < -98) sh.z += 100;
          sh.mesh.position.set(Math.cos(sh.a) * sh.r, Math.sin(sh.a) * sh.r, sh.z);
          sh.mesh.rotation.x += 0.08; sh.mesh.rotation.y += 0.09;
        });

        const swirlRoll = Math.sin(frac * Math.PI * 3.5) * 0.35 + frac * Math.PI * 1.4;
        const swayX = Math.sin(a.t * 0.12) * 1.2;
        const swayY = Math.cos(a.t * 0.10) * 1.0;
        G.camera.position.set(swayX, swayY, 2.5 - Math.sin(frac * Math.PI) * 5.0);
        G.camera.lookAt(swayX * 0.3, swayY * 0.3, -45);
        G.camera.rotation.z = swirlRoll;
        G.camera.fov = 65 + Math.sin(frac * Math.PI) * 28;
        G.camera.updateProjectionMatrix();
        G.renderer.render(G.scene, G.camera);

        const fadeEl = document.getElementById("sleepFade");
        if (fadeEl) {
          if (frac > 0.80) {
            fadeEl.innerHTML = `<div style="color:#5eead4;font-size:18px;">${a.entering ? "ARRIVING IN MYSTERIOUS MINIATURE WORLD..." : "EMERGING FROM MYSTERIOUS TREE..."}</div>`;
            fadeEl.style.opacity = String(Math.min(1, (frac - 0.80) / 0.18));
          } else {
            fadeEl.style.opacity = "0";
          }
        }

        if (a.t >= a.duration) {
          G.scene.remove(vObj.group);
          G.exteriorGroup.visible = true;
          G.camera.rotation.z = 0;
          G.camera.fov = getAdaptiveBaseFov();
          G.camera.updateProjectionMatrix();
          if (a.entering) {
            buildRegionWorld("miniworld");
            G.player.x = 0; G.player.z = 2.0; G.player.y = 0; G.player.rotY = 0; G.player.vy = 0;
            if (G.player.animalForm !== "ant_man") { G.player.animalForm = "ant_man"; rebuildPlayerCharacterMesh(); }
          } else {
            const ret = G.miniReturnHome || { region: "xyrox", x: 239, z: -51 };
            buildRegionWorld(ret.region);
            G.player.x = ret.x; G.player.z = ret.z; G.player.y = getExteriorGroundY(ret.x, ret.z); G.player.vy = 0;
            if (G.chunkMgr) G.chunkMgr.warmSpawnChunks(G.player.x, G.player.z);
          }
          if (G.playerMesh) G.playerMesh.visible = true;
          setCinematicCaption("");
          G.animSeq = null;
          if (fadeEl) setTimeout(() => { fadeEl.style.opacity = "0"; }, 220);
          refreshControlCluster(); updateMiniWorldHudUI(); syncPlayerToWorld(); updateHUD();
          toast(a.entering
            ? "Welcome to the MYSTERIOUS MINIATURE JUNGLE! Explore your Survival Hut, Command Ants & Ride Flying Bees!"
            : "Returned safely from the Mysterious Miniature World!");
        }
        return;
      }

      if (a.type === "carjack") {
        // === v41.0 FULL 2-SIDED GTA CARJACKING ANIMATION ===
        // Driver Side: Open Door -> Grab & Yank Citizen Out -> Throw Down on Road -> Climb In & Drive!
        // Passenger Side: Open Pass Door -> Climb In -> Driver Bails Out Opposite Side & Runs -> Hop Across to Driver Seat!
        const cX = a.carX, cY = a.carY, cZ = a.carZ, ry = a.carRotY;
        const cosR = Math.cos(ry), sinR = Math.sin(ry);
        const toWorld = (lx, lz) => ({ x: cX + lx * cosR + lz * sinR, z: cZ - lx * sinR + lz * cosR });
        const ud = (a.vehObj && a.vehObj.mesh && a.vehObj.mesh.userData) ? a.vehObj.mesh.userData : {};
        const doorL = ud.doorL || null;
        const doorR = ud.doorR || null;
        const pParts = G.playerMesh && G.playerMesh.userData ? G.playerMesh.userData.parts : null;
        const dParts = a.driverMesh && a.driverMesh.userData ? a.driverMesh.userData.parts : null;
        const sideW = a.isBus ? 2.55 : 2.15;
        const seatYOff = a.isBus ? 1.55 : 0.45;
        const seatZ = a.isBus ? 3.2 : 0.20;

        G.playerMesh.visible = true;
        G.fpsModel.visible = false;
        a.driverMesh.visible = true;

        if (a.side === "driver") {
          // ---------- DRIVER-SIDE CARJACKING (-X / doorL) ----------
          const doorOut = toWorld(-sideW, seatZ);
          const seatIn  = toWorld(a.isBus ? -0.95 : -0.62, seatZ);

          if (frac < 0.22) {
            // Phase 1: Walk smoothly right up to the driver's door
            const f1 = frac / 0.22;
            const px = a.startPX + (doorOut.x - a.startPX) * f1;
            const pz = a.startPZ + (doorOut.z - a.startPZ) * f1;
            G.playerMesh.position.set(px, getExteriorGroundY(px, pz), pz);
            G.playerMesh.rotation.set(0, Math.atan2(doorOut.x - a.startPX, doorOut.z - a.startPZ), 0);
            if (pParts) {
              const sw = Math.sin(a.t * 0.34) * 0.65;
              pParts.leftLeg.rotation.x = sw; pParts.rightLeg.rotation.x = -sw;
              pParts.leftArm.rotation.x = -sw * 0.8; pParts.rightArm.rotation.x = sw * 0.8;
            }
          } else if (frac < 0.38) {
            // Phase 2: Reach for handle & swing 3D Driver Door wide open!
            const f2 = (frac - 0.22) / 0.16;
            if (!a.doorOpened) { a.doorOpened = true; playSFX("door"); }
            if (doorL && !doorL.detached) doorL.rotation.y = f2 * 1.18;
            G.playerMesh.position.set(doorOut.x, cY, doorOut.z);
            G.playerMesh.rotation.set(0, ry + Math.PI / 2, 0); // Facing inward toward driver seat!
            if (pParts) {
              pParts.leftLeg.rotation.x *= 0.8; pParts.rightLeg.rotation.x *= 0.8;
              pParts.rightArm.rotation.x = -1.25 * f2;
              pParts.leftArm.rotation.x = -0.65 * f2;
            }
          } else if (frac < 0.72) {
            // Phase 3: Grab citizen driver inside & yank/throw them down onto the asphalt road!
            const f3 = (frac - 0.38) / 0.34;
            if (doorL && !doorL.detached) doorL.rotation.y = 1.18;
            const leanBack = Math.sin(f3 * Math.PI);
            const pPull = toWorld(-sideW - leanBack * 0.35, seatZ + 0.25);
            G.playerMesh.position.set(pPull.x, cY, pPull.z);
            G.playerMesh.rotation.set(0, ry + Math.PI / 2 - f3 * 0.65, 0);
            if (pParts) {
              pParts.leftArm.rotation.x = -1.48 + f3 * 0.45;
              pParts.rightArm.rotation.x = -1.48 + f3 * 0.45;
              if (pParts.upperBody) pParts.upperBody.rotation.set(0.18 * (1 - f3), -0.45 * leanBack, 0);
            }

            // Citizen driver gets yanked out (-0.62 -> -3.55) and thrown flat down onto the road!
            const easePull = 1 - Math.pow(1 - f3, 2);
            const dLocX = (a.isBus ? -0.95 : -0.62) + (-3.65 - (a.isBus ? -0.95 : -0.62)) * easePull;
            const dLocZ = seatZ - easePull * 0.85;
            const dW = toWorld(dLocX, dLocZ);
            const fallArcY = f3 < 0.55
              ? (cY + seatYOff + Math.sin((f3 / 0.55) * Math.PI) * 0.45)
              : (cY + seatYOff * (1 - (f3 - 0.55) / 0.45) + 0.24 * ((f3 - 0.55) / 0.45));
            const fallRotX = Math.max(0, (f3 - 0.35) / 0.65) * (Math.PI / 2);
            a.driverMesh.position.set(dW.x, Math.max(getExteriorGroundY(dW.x, dW.z) + 0.22, fallArcY), dW.z);
            a.driverMesh.rotation.order = "YXZ";
            a.driverMesh.rotation.set(fallRotX, ry - Math.PI / 2, Math.sin(f3 * 5) * 0.25);
            if (dParts) {
              dParts.leftArm.rotation.x = -2.35; dParts.rightArm.rotation.x = -2.35;
              dParts.leftLeg.rotation.x = -0.6 + f3 * 0.8; dParts.rightLeg.rotation.x = -0.2 - f3 * 0.4;
            }
            if (f3 >= 0.78 && !a.driverThrownSFX) {
              a.driverThrownSFX = true;
              playSFX("crash");
              spawnHitDustBurst(dW.x, getExteriorGroundY(dW.x, dW.z), dW.z, false);
            }
          } else {
            // Phase 4: Player climbs smoothly into driver seat & slams 3D door shut!
            const f4 = (frac - 0.72) / 0.28;
            const climbF = Math.min(1, f4 * 1.45);
            const pC = toWorld(-sideW + (sideW - (a.isBus ? 0.95 : 0.62)) * climbF, seatZ);
            const hopY = Math.sin(climbF * Math.PI) * 0.35;
            G.playerMesh.position.set(pC.x, cY + seatYOff * climbF + hopY, pC.z);
            G.playerMesh.rotation.set(0, lerpShortAngle(ry + Math.PI / 2, ry, climbF), 0);
            if (pParts) {
              pParts.leftLeg.rotation.x = -1.25 * climbF; pParts.rightLeg.rotation.x = -1.25 * climbF;
              pParts.leftArm.rotation.x = -1.05 * climbF; pParts.rightArm.rotation.x = -1.05 * climbF;
              if (pParts.upperBody) pParts.upperBody.rotation.set(0, 0, 0);
            }
            if (f4 > 0.45) {
              const closeF = (f4 - 0.45) / 0.55;
              if (doorL && !doorL.detached) doorL.rotation.y = 1.18 * (1 - closeF);
              if (!a.doorClosedSFX && closeF > 0.7) { a.doorClosedSFX = true; playSFX("door"); }
            }
          }

          // Dramatic GTA Side-Over-Shoulder Camera on Driver Side!
          const camW = toWorld(-sideW - 5.2, seatZ - 4.4);
          G.camera.position.lerp(G._camTargetVec.set(camW.x, cY + 3.4, camW.z), 0.16);
          G.camera.lookAt(cX, cY + 1.4, cZ);

        } else {
          // ---------- PASSENGER-SIDE CARJACKING (+X / doorR -> Driver Bails Out -X -> Seat-Hop!) ----------
          const passOut = toWorld(sideW, seatZ);
          const passIn  = toWorld(a.isBus ? 0.95 : 0.62, seatZ);
          const drvIn   = toWorld(a.isBus ? -0.95 : -0.62, seatZ);

          if (frac < 0.20) {
            // Phase 1: Walk smoothly to passenger door
            const f1 = frac / 0.20;
            const px = a.startPX + (passOut.x - a.startPX) * f1;
            const pz = a.startPZ + (passOut.z - a.startPZ) * f1;
            G.playerMesh.position.set(px, getExteriorGroundY(px, pz), pz);
            G.playerMesh.rotation.set(0, Math.atan2(passOut.x - a.startPX, passOut.z - a.startPZ), 0);
            if (pParts) {
              const sw = Math.sin(a.t * 0.34) * 0.65;
              pParts.leftLeg.rotation.x = sw; pParts.rightLeg.rotation.x = -sw;
              pParts.leftArm.rotation.x = -sw * 0.8; pParts.rightArm.rotation.x = sw * 0.8;
            }
          } else if (frac < 0.42) {
            // Phase 2: Open Passenger Door (doorR) & climb into passenger seat!
            const f2 = (frac - 0.20) / 0.22;
            if (!a.doorOpened) { a.doorOpened = true; playSFX("door"); }
            const openF = Math.min(1, f2 * 2.0);
            if (doorR && !doorR.detached) doorR.rotation.y = -1.18 * openF;
            const climbF = Math.max(0, (f2 - 0.35) / 0.65);
            const pLocX = sideW - (sideW - (a.isBus ? 0.95 : 0.62)) * climbF;
            const pW = toWorld(pLocX, seatZ);
            G.playerMesh.position.set(pW.x, cY + seatYOff * climbF + Math.sin(climbF * Math.PI) * 0.32, pW.z);
            G.playerMesh.rotation.set(0, lerpShortAngle(ry - Math.PI / 2, ry, climbF), 0);
            if (pParts) {
              pParts.leftLeg.rotation.x = -1.25 * climbF; pParts.rightLeg.rotation.x = -1.25 * climbF;
              pParts.leftArm.rotation.x = -0.95 * climbF; pParts.rightArm.rotation.x = -0.95 * climbF;
            }
          } else if (frac < 0.74) {
            // Phase 3: Terrified driver opens opposite door (doorL), jumps out & sprints away!
            const f3 = (frac - 0.42) / 0.32;
            if (!a.oppDoorOpened) { a.oppDoorOpened = true; playSFX("door"); }
            if (doorL && !doorL.detached) doorL.rotation.y = Math.min(1, f3 * 2.4) * 1.18;
            if (doorR && !doorR.detached) doorR.rotation.y = -1.18 * Math.max(0, 1 - f3 * 2.0);
            G.playerMesh.position.set(passIn.x, cY + seatYOff, passIn.z);
            G.playerMesh.rotation.set(0, ry - 0.35, 0); // Looking toward fleeing driver

            const bailX = (a.isBus ? -0.95 : -0.62) - f3 * 5.2;
            const bailZ = seatZ - f3 * 1.4;
            const dW = toWorld(bailX, bailZ);
            const dGroundY = getExteriorGroundY(dW.x, dW.z);
            const dY = f3 < 0.32 ? (cY + seatYOff * (1 - f3 / 0.32) + Math.sin((f3 / 0.32) * Math.PI) * 0.3) : dGroundY;
            a.driverMesh.position.set(dW.x, Math.max(dGroundY, dY), dW.z);
            a.driverMesh.rotation.set(0, ry - Math.PI / 2 - 0.25, 0);
            if (dParts) {
              const sw = Math.sin(a.t * 0.42) * 0.82;
              dParts.leftLeg.rotation.x = sw; dParts.rightLeg.rotation.x = -sw;
              dParts.leftArm.rotation.x = -2.25; dParts.rightArm.rotation.x = -2.25;
            }
          } else {
            // Phase 4: Player hops/slides smoothly across from Passenger Seat (+0.62) into Driver Seat (-0.62)!
            const f4 = (frac - 0.74) / 0.26;
            const easeHop = f4 * f4 * (3 - 2 * f4);
            const hX = (a.isBus ? 0.95 : 0.62) + ((a.isBus ? -0.95 : -0.62) - (a.isBus ? 0.95 : 0.62)) * easeHop;
            const pW = toWorld(hX, seatZ);
            const hopArc = Math.sin(f4 * Math.PI) * 0.44;
            G.playerMesh.position.set(pW.x, cY + seatYOff + hopArc, pW.z);
            G.playerMesh.rotation.set(0, ry, Math.sin(f4 * Math.PI) * 0.24);
            if (pParts) {
              pParts.leftLeg.rotation.x = -1.25; pParts.rightLeg.rotation.x = -1.25;
              pParts.leftArm.rotation.x = -1.1; pParts.rightArm.rotation.x = -1.1;
            }
            // Keep fleeing driver sprinting further away!
            const runX = (a.isBus ? -0.95 : -0.62) - 5.2 - f4 * 3.8;
            const runZ = seatZ - 1.4 - f4 * 1.2;
            const dW = toWorld(runX, runZ);
            a.driverMesh.position.set(dW.x, getExteriorGroundY(dW.x, dW.z), dW.z);
            if (dParts) {
              const sw = Math.sin(a.t * 0.44) * 0.85;
              dParts.leftLeg.rotation.x = sw; dParts.rightLeg.rotation.x = -sw;
              dParts.leftArm.rotation.x = -2.25; dParts.rightArm.rotation.x = -2.25;
            }
            if (doorL && !doorL.detached) doorL.rotation.y = 1.18 * (1 - f4);
            if (!a.doorClosedSFX && f4 > 0.78) { a.doorClosedSFX = true; playSFX("door"); }
          }

          // Slightly elevated front-right GTA Camera showing BOTH player climbing in & driver bailing out the far side!
          const camW = toWorld(sideW + 3.6, seatZ + 6.4);
          G.camera.position.lerp(G._camTargetVec.set(camW.x, cY + 4.4, camW.z), 0.14);
          G.camera.lookAt(cX, cY + 1.35, cZ);
        }

        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);

        if (a.t >= a.duration) {
          // Reset doors on traffic template mesh & put it on far-away respawn cooldown (ZERO duplicate car!)
          if (doorL) doorL.rotation.y = 0;
          if (doorR) doorR.rotation.y = 0;
          a.vehObj.beingHijacked = false;
          a.vehObj.respawnCooldown = 420;
          a.vehObj.x = -510;
          if (a.vehObj.mesh) a.vehObj.mesh.visible = false;

          // Promote the pulled-out / bailed-out citizen driver into a REAL live fleeing NPC in the city!
          const dPos = a.driverMesh.position.clone();
          G.exteriorGroup.remove(a.driverMesh);
          G.regionContentGroup.add(a.driverMesh);
          G.npcs.push({
            name: a.dName, displayLabel: "", color: a.dColor, gender: a.dGender, glasses: "none", custom: a.dCustom,
            origStatic: false, role: "Carjacked Driver", dialog: "Hey! That's my car!!",
            x: dPos.x, y: getExteriorGroundY(dPos.x, dPos.z), z: dPos.z,
            vx: 0, vy: 0, vz: 0, static: false, ragdoll: 0, hp: 100,
            koTimer: a.side === "driver" ? 42 : 0, // Brief stunned lie on road if pulled & thrown down, then gets up & runs!
            koFallProgress: a.side === "driver" ? 1 : 0,
            fallYaw: ry - Math.PI / 2,
            staggerTimer: 0,
            fleeTimer: 360,
            fleeFromX: cX, fleeFromZ: cZ,
            mesh: a.driverMesh
          });
          if (G.npcs.length > 52) {
            const oldN = G.npcs.shift();
            if (oldN && oldN.mesh) G.regionContentGroup.remove(oldN.mesh);
          }

          // Seamlessly hand full control of THIS EXACT CAR to the player!
          G.player.x = cX; G.player.y = cY; G.player.z = cZ; G.player.rotY = ry;
          G.player.stolenCar = (a.kind === "traffic");
          setCinematicCaption("");
          G.animSeq = null;
          mountVehicle3D(a.vehObj.spec, 1.0);
          addWanted(1, a.isBus ? "Bus Hijacking" : "Carjacking");
          updateHUD();
          toast(a.side === "driver" ? `Pulled ${a.dName} out & took ${a.vehObj.spec.name}!` : `Hopped into Driver Seat of ${a.vehObj.spec.name}!`);
        }
        return;
      }

      if (a.type === "elevator_ride") {
        // Smooth 3-Phase 3D Glass Elevator Animation: Board & Close Doors -> Glide Vertically -> Open Doors & Step Out!
        const el = a.el;
        if (frac < 0.22) {
          const f1 = frac / 0.22;
          G.player.x = el.x; G.player.z = el.entryZ + (el.z - el.entryZ) * f1; G.player.y = a.fromY;
          el.cab.position.y = a.fromY;
          el.doorL.position.x = -1.05 - (1 - f1) * 0.9;
          el.doorR.position.x = 1.05 + (1 - f1) * 0.9;
        } else if (frac < 0.80) {
          const f2 = (frac - 0.22) / 0.58;
          const ease = f2 < 0.5 ? 2 * f2 * f2 : 1 - Math.pow(-2 * f2 + 2, 2) / 2;
          const curY = a.fromY + (a.toY - a.fromY) * ease;
          el.cab.position.y = curY;
          el.doorL.position.x = -1.05; el.doorR.position.x = 1.05;
          G.player.x = el.x; G.player.y = curY + 0.28; G.player.z = el.z;
        } else {
          const f3 = (frac - 0.80) / 0.20;
          if (a.t === Math.floor(a.duration * 0.80)) playSFX("scan_ok");
          el.cab.position.y = a.toY;
          el.doorL.position.x = -1.05 - f3 * 0.95;
          el.doorR.position.x = 1.05 + f3 * 0.95;
          G.player.x = el.x; G.player.y = a.toY; G.player.z = el.z + (el.entryZ - el.z) * f3;
        }
        G.playerMesh.visible = true;
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.playerMesh.rotation.set(0, 0, 0);
        G.camera.position.set(el.x + 6.5, G.player.y + 3.4, el.entryZ + 7.2);
        G.camera.lookAt(el.x, G.player.y + 2.2, el.z);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          el.currentFloor = a.targetIdx;
          G.player.x = el.x; G.player.y = a.toY; G.player.z = el.entryZ;
          setCinematicCaption("");
          G.animSeq = null;
          syncPlayerToWorld(); updateHUD();
          toast(`Arrived at ${a.targetName}!`);
        }
        return;
      }

      if (a.type === "taxi_pickup") {
        // Passenger walks briskly to your Yellow Taxi door & climbs in!
        if (a.pMesh) {
          a.pMesh.position.x = a.startX + (G.player.x - a.startX) * frac;
          a.pMesh.position.z = a.startZ + (G.player.z - a.startZ) * frac;
          a.pMesh.rotation.y = Math.atan2(G.player.x - a.startX, G.player.z - a.startZ);
          const per = a.pMesh.userData.person;
          if (per && per.userData.parts) { const sw = Math.sin(a.t * 0.3) * 0.7; per.userData.parts.leftLeg.rotation.x = sw; per.userData.parts.rightLeg.rotation.x = -sw; }
        }
        G.camera.position.set(G.player.x + 11, 5.2, G.player.z + 11);
        G.camera.lookAt(G.player.x, 1.8, G.player.z);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          if (G.taxiJob.passengerMesh) { G.exteriorGroup.remove(G.taxiJob.passengerMesh); G.taxiJob.passengerMesh = null; }
          G.taxiJob.stage = "dropoff";
          createTaxiDropoffBeacon(G.taxiJob.dropoff);
          setCinematicCaption("");
          G.animSeq = null;
          toast(`${G.taxiJob.passengerName}: "Take me to ${G.taxiJob.dropoff.name}, please!" (Follow Green GPS!)`);
        }
        return;
      }

      if (a.type === "biomorph_faint") {
        // 3-STAGE DRAMATIC FAINTING -> BLACKOUT -> DNA SWAP -> WAKE UP TRANSFORMED ANIMATION!
        const fadeEl = document.getElementById("biomorphFade");
        // Update bio-mist particles even during animation!
        G.particles.forEach(pt => {
          pt.mesh.position.x += pt.vx; pt.mesh.position.y += pt.vy; pt.mesh.position.z += pt.vz;
          if (pt.shrink) pt.mesh.scale.multiplyScalar(0.96);
          pt.life--;
          if (pt.life <= 0) (pt.parent || G.exteriorGroup).remove(pt.mesh);
        });
        G.particles = G.particles.filter(pt => pt.life > 0);

        if (frac < 0.36) {
          // Stage 1: Dizzy sway & dramatic collapse onto the floor!
          const f1 = frac / 0.36;
          const sway = Math.sin(a.t * 0.45) * 0.25 * (1 - f1);
          const fall = Math.pow(f1, 1.8) * (Math.PI / 2);
          G.playerMesh.visible = true;
          G.playerMesh.position.set(G.player.x, Math.max(0.25, G.player.y + (1 - f1) * 0.25), G.player.z);
          G.playerMesh.rotation.order = "YXZ";
          G.playerMesh.rotation.set(fall * 0.35, a.startRotY + sway, fall);
          if (fadeEl) fadeEl.style.opacity = String(Math.min(0.85, f1 * 0.95));
          const camYawA = a.startRotY + Math.PI + f1 * 0.5;
          G.camera.position.set(G.player.x + Math.sin(camYawA) * 7.5, G.player.y + 3.6 - f1 * 1.1, G.player.z + Math.cos(camYawA) * 7.5);
          G.camera.lookAt(G.player.x, G.player.y + 1.2, G.player.z);
        } else if (frac < 0.66) {
          // Stage 2: Full blackout while DNA mutates & 3D mesh swaps seamlessly!
          if (fadeEl) fadeEl.style.opacity = "1";
          if (!a.swapped && frac >= 0.48) {
            a.swapped = true;
            G.player.animalForm = a.targetForm;
            G.player.carriedBy = "";
            if (G.carriedBaby) dropCarriedBaby();
            rebuildPlayerCharacterMesh();
            updateFrozenAndCarryHud();
            sendFastPlayerDelta(true);
            spawnBioMistBurst(G.player.x, G.player.y, G.player.z, a.mistCol, 20, G.inInterior);
            playSFX("cash");
          }
          G.playerMesh.rotation.set(0.25, a.startRotY, Math.PI / 2);
        } else {
          // Stage 3: Screen clears as newly transformed Animal (or restored Human!) stands up!
          const f3 = (frac - 0.66) / 0.34;
          if (fadeEl) fadeEl.style.opacity = String(Math.max(0, 1 - f3 * 1.35));
          const rise = (1 - Math.min(1, f3 * 1.25)) * (Math.PI / 2);
          G.playerMesh.visible = true;
          G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
          G.playerMesh.rotation.order = "YXZ";
          G.playerMesh.rotation.set(rise * 0.2, a.startRotY, rise);
          if (G.player.animalForm) BIO.animateAnimalMesh(G.playerMesh, a.t * 0.2, true, false, a.t);
          // Camera sweeps in FRONT of you so you immediately see your new Animal face & body!
          const frontAng = a.startRotY + (1 - f3) * 0.7;
          const fSpec = G.player.animalForm ? BIO.getSerum(G.player.animalForm) : null;
          const fDist = (fSpec && fSpec.camDist) ? Math.max(1.8, fSpec.camDist * 1.15) : 7.8;
          const fH = (fSpec && fSpec.camHeight) ? fSpec.camHeight : 3.4;
          const fLook = (fSpec && fSpec.camLookY) ? fSpec.camLookY : 1.6;
          if (G.camera.near > 0.05 && G.player.animalForm === "ant_man") { G.camera.near = 0.04; G.camera.updateProjectionMatrix(); }
          G.camera.position.set(G.player.x + Math.sin(frontAng) * fDist, G.player.y + fH, G.player.z + Math.cos(frontAng) * fDist);
          G.camera.lookAt(G.player.x, G.player.y + fLook, G.player.z);
        }

        if (G.skyDome) G.skyDome.position.copy(G.camera.position);
        G.renderer.render(G.scene, G.camera);
        if (a.t >= a.duration) {
          if (fadeEl) fadeEl.style.opacity = "0";
          G.playerMesh.rotation.set(0, G.player.rotY, 0);
          setCinematicCaption("");
          G.animSeq = null;
          syncPlayerToWorld(); updateHUD();
          if (a.targetForm) {
            const si = BIO.getSerum(a.targetForm);
            const hint = (si && si.immobile)
              ? "You are completely immobile! Spin 360° camera — ask a friend to cure you or tap CALL RESCUE MEDIC!"
              : a.targetForm === "eagle" ? "Hold FLY UP / SPACE to soar in the sky!"
              : a.targetForm === "ant_man" ? "Ant-Size Macro Cam Active! Shoot ANT-SIZE Bio-Gun on a car to shrink & drive it!"
              : (si && si.canDrive === false) ? "Cannot drive vehicles in this form — explore on foot!"
              : "Return to HQ LABS for Antidote anytime!";
            toast(`TRANSFORMED INTO ${si ? si.malName : a.targetForm.toUpperCase()}! ${hint}`);
          } else {
            toast("CURED! Welcome back to your Human body!");
          }
        }
        return;
      }
    }

    if (G.paused) { G.renderer.render(G.scene, G.camera); return; }

    if (G.player.shootCooldown > 0) G.player.shootCooldown--;
    if (G.player.danceTimer > 0) G.player.danceTimer--;
    if (G.player.punchTimer > 0) G.player.punchTimer--;
    if (G.damageCooldown > 0) G.damageCooldown--;
    if (G.carDmgCooldown > 0) G.carDmgCooldown--;
    if (G.policeHitCooldown > 0) G.policeHitCooldown--;
    if (G.player.recoilKick > 0.01) G.player.recoilKick *= 0.78; else G.player.recoilKick = 0;
    if (G.player.isDead) {
      if (G.skyDome) G.skyDome.position.copy(G.camera.position);
      G.renderer.render(G.scene, G.camera);
      return;
    }

    const spdMult = G.worldState.settings.speedMultiplier || 1.0;
    let fwd = (G.keys["w"] || G.keys["arrowup"] || G.touchCar.gas) ? 1 : (G.keys["s"] || G.keys["arrowdown"] || G.touchCar.brake) ? -1 : 0;
    let turn = (G.keys["a"] || G.keys["arrowleft"] || G.touchCar.left) ? 1 : (G.keys["d"] || G.keys["arrowright"] || G.touchCar.right) ? -1 : 0;
    if (G.joy.active) { if (Math.abs(G.joy.y) > 0.08) fwd = -G.joy.y; if (Math.abs(G.joy.x) > 0.08) turn = -G.joy.x; }
    // v41.0 Dr. Driving Touch-Rotatable Steering Wheel Input + Smooth Auto-Centering!
    if (G.player.inCar && !G.inInterior && G.player.camMode === 1 && G.player.inCar.cat !== "air") {
      if (G.steerWheel.active) {
        turn = G.steerWheel.turn;
      } else {
        if (Math.abs(turn) > 0.05) {
          // Sync keyboard A/D visually to the touch wheel!
          G.steerWheel.deg += (-turn * 220 - G.steerWheel.deg) * 0.22;
        } else {
          G.steerWheel.deg *= 0.84;
          if (Math.abs(G.steerWheel.deg) < 0.8) G.steerWheel.deg = 0;
        }
        G.steerWheel.turn = -G.steerWheel.deg / 260;
        const wDisc = document.getElementById("drSteerWheelDisc");
        if (wDisc) wDisc.style.transform = `rotate(${G.steerWheel.deg.toFixed(1)}deg)`;
      }
    } else if (G.steerWheel.deg !== 0) {
      G.steerWheel.deg = 0; G.steerWheel.turn = 0; G.steerWheel.active = false;
    }
    const nosActive = !!(G.keys["shift"] || G.touchCar.nos);
    const boost = (nosActive || G.player.sprintLock) ? 1.55 : 1.0;

    if (G.player.jailed) {
      G.player.jailTimer -= 1 / 60; if (G.player.jailTimer <= 0) releaseFromJail();
    } else if (G.posture !== "stand") {
      G.playerMesh.visible = (G.player.camMode !== 1); G.fpsModel.visible = false;
      const p = G.playerMesh.userData.parts;
      if (G.posture === "sit") {
        const sBreath = Math.sin(frame * 0.065) * 0.028;
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.playerMesh.rotation.order = "XYZ";
        G.playerMesh.rotation.set(0, G.player.rotY, 0);
        if (p) {
          p.leftLeg.rotation.x += (-1.45 - p.leftLeg.rotation.x) * 0.22;
          p.rightLeg.rotation.x += (-1.45 - p.rightLeg.rotation.x) * 0.22;
          p.leftArm.rotation.x += ((-0.54 + sBreath) - p.leftArm.rotation.x) * 0.18;
          p.rightArm.rotation.x += ((-0.54 - sBreath) - p.rightArm.rotation.x) * 0.18;
          p.leftArm.rotation.z += (0.10 - p.leftArm.rotation.z) * 0.18;
          p.rightArm.rotation.z += (-0.10 - p.rightArm.rotation.z) * 0.18;
          if (p.upperBody) { p.upperBody.rotation.set(0.05, Math.sin(frame * 0.025) * 0.06, 0); p.upperBody.position.y = 1.18 + sBreath; }
          if (p.headGroup) { p.headGroup.rotation.y = Math.sin(frame * 0.026) * 0.22; p.headGroup.rotation.x = Math.sin(frame * 0.04) * 0.04; }
        }
      } else if (G.posture === "lie") {
        const cp = (frame % 15 === 0 || G.coSleepMoodActive) ? findCoSleepPartner() : G._cachedCoPartner;
        G._cachedCoPartner = cp;
        const hasPartnerInBed = !!(cp && cp.inBed);
        const pKey = hasPartnerInBed ? (cp.partner.name + "|" + (G.coSleepMoodActive ? 1 : 0)) : "solo";
        if (pKey !== G._lastPosturePartnerKey) {
          G._lastPosturePartnerKey = pKey;
          showPostureBar("lie");
        }
        const isMood = G.coSleepMoodActive && hasPartnerInBed;
        const sideSign = (G.player.bedSlot === 0) ? 1 : -1;
        const cuddleX = isMood ? sideSign * 0.42 : (hasPartnerInBed ? sideSign * 0.14 : 0);
        const moodBounce = isMood ? Math.abs(Math.sin(frame * 0.14)) * 0.11 : Math.sin(frame * 0.05) * 0.02;
        const moodRoll = isMood ? (sideSign * 0.46 + Math.sin(frame * 0.14) * 0.12) : (hasPartnerInBed ? sideSign * 0.16 : 0);

        G.playerMesh.position.set(G.player.x + cuddleX, G.player.y + moodBounce, G.player.z + 1.62);
        G.playerMesh.rotation.order = "YXZ";
        G.playerMesh.rotation.set(-Math.PI / 2, G.player.rotY, moodRoll);

        if (p) {
          const breath = Math.sin(frame * (isMood ? 0.14 : 0.06)) * (isMood ? 0.07 : 0.03);
          const legWave = isMood ? Math.sin(frame * 0.14) * 0.24 : 0.04;
          const armHug = isMood ? (-0.78 + Math.sin(frame * 0.14) * 0.20) : (hasPartnerInBed ? -0.35 : -0.14);
          p.leftLeg.rotation.x += (legWave - p.leftLeg.rotation.x) * 0.18;
          p.rightLeg.rotation.x += (-legWave - p.rightLeg.rotation.x) * 0.18;
          p.leftArm.rotation.x += (armHug - p.leftArm.rotation.x) * 0.18;
          p.rightArm.rotation.x += (armHug - p.rightArm.rotation.x) * 0.18;
          p.leftArm.rotation.z += ((isMood ? -sideSign * 0.35 : 0.12) - p.leftArm.rotation.z) * 0.18;
          p.rightArm.rotation.z += ((isMood ? -sideSign * 0.35 : -0.12) - p.rightArm.rotation.z) * 0.18;
          if (p.upperBody) { p.upperBody.position.y = 1.18 + breath; p.upperBody.rotation.set(0, 0, isMood ? Math.sin(frame * 0.14) * 0.08 : 0); }
          if (p.headGroup) { p.headGroup.rotation.y = isMood ? (sideSign * 0.40 + Math.sin(frame * 0.10) * 0.10) : (hasPartnerInBed ? sideSign * 0.22 : Math.sin(frame * 0.03) * 0.08); }
        }

        // Animate Glowing Silk Blanket Ripple, Rose Mood Light Pulse & Continuous Floating Hearts!
        if (isMood) {
          if (G.coSleepLight) {
            G.coSleepLight.intensity = 1.65 + Math.sin(frame * 0.11) * 0.55;
            G.coSleepLight.color.setHSL(0.94 + Math.sin(frame * 0.03) * 0.04, 0.92, 0.58);
          }
          if (G.coSleepBlanket && G.coSleepBlanket.geometry && G.coSleepBlanket.userData.basePos) {
            const posAttr = G.coSleepBlanket.geometry.attributes.position;
            const base = G.coSleepBlanket.userData.basePos;
            for (let k = 0; k < posAttr.count; k++) {
              const bx = base[k * 3], by = base[k * 3 + 1], bz = base[k * 3 + 2];
              const wave = Math.sin(bx * 1.4 + frame * 0.14) * 0.14 + Math.cos(bz * 1.6 - frame * 0.16) * 0.12;
              const centerBump = Math.max(0, 1 - Math.hypot(bx * 0.45, bz * 0.55)) * (0.28 + Math.abs(Math.sin(frame * 0.14)) * 0.18);
              posAttr.setY(k, by + wave * 0.45 + centerBump);
            }
            posAttr.needsUpdate = true;
          }
          if (frame % 26 === 0 && G.player.bedRef) {
            spawnCoSleepHeartBurst(G.player.bedRef.x, G.player.y, G.player.bedRef.z, 3);
          }
        }
      }
      if (Math.hypot(fwd, turn) > 0.65) standUpPosture();
    } else if (G.player.ridingDriver && !G.inInterior) {
      // v41.0 SILKY 60 FPS GLUED MULTI-SEAT PASSENGER MODE (2-BIKE / 4-CAR / 8-BUS)!
      const drv = (G.worldState.players || {})[G.player.ridingDriver];
      const drvRp = G.remotePlayers && G.remotePlayers[G.player.ridingDriver];
      if (G.player.ridingGrace > 0) G.player.ridingGrace--;
      if (!drv || (!drv.inCarName && G.player.ridingGrace <= 0)) {
        exitPassengerRide(false);
      } else {
        const carName = drv.inCarName || (drvRp && drvRp.lastCarName) || "";
        const dSpec = DATA.VEHICLES.find(v => v.name === carName) || DATA.VEHICLES[0];
        const off = getSeatLocalOffset(dSpec, G.player.ridingSeat || 1);
        const hasLiveRp = !!(drvRp && drvRp.group && drvRp.group.visible);
        const baseX = hasLiveRp ? drvRp.group.position.x : (drv.x || 0);
        const baseY = hasLiveRp ? drvRp.group.position.y : Math.max(drv.y || 0, getExteriorGroundY(drv.x || 0, drv.z || 0));
        const baseZ = hasLiveRp ? drvRp.group.position.z : (drv.z || 0);
        const ry = hasLiveRp ? (drvRp.smoothRotY || 0) : (drv.rotY || 0);

        G.player.x = baseX + Math.cos(ry) * off.x + Math.sin(ry) * off.z;
        G.player.y = baseY + off.y;
        G.player.z = baseZ - Math.sin(ry) * off.x + Math.cos(ry) * off.z;
        G.player.rotY = ry;
        G.player._rideBaseX = baseX; G.player._rideBaseY = baseY; G.player._rideBaseZ = baseZ; G.player._rideSpec = dSpec;

        G.playerMesh.visible = (G.player.ridingCamMode !== 1);
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.playerMesh.rotation.set(dSpec.bike ? 0.18 : 0, ry, 0);
        const p = G.playerMesh.userData.parts;
        if (p) {
          p.leftLeg.rotation.x = -1.22; p.rightLeg.rotation.x = -1.22;
          p.leftArm.rotation.x = dSpec.bike ? -1.05 : -0.78;
          p.rightArm.rotation.x = dSpec.bike ? -1.05 : -0.78;
        }
        G.fpsModel.visible = false;
        if (Math.abs(G.player.ridingYawOff || 0) > 0.005) G.player.ridingYawOff *= 0.94;
      }
    } else if (G.miniActivity && G.regionId === "miniworld" && G.miniWorldObj && !G.inInterior) {
      // === v41.0 INTERACTIVE RIDES: FERRIS WHEEL, GIANT SWING, RAINBOW WATER-SLIDE, CANNON & DANDELION PARACHUTE ===
      const act = G.miniActivity;
      const mwA = G.miniWorldObj;
      G.fpsModel.visible = false;
      G.playerMesh.visible = (G.player.camMode !== 1);
      if (G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = false;
      const mp = G.playerMesh.userData && G.playerMesh.userData.parts;

      if (act.type === "ferris" && mwA.ferrisWheel) {
        const fw = mwA.ferrisWheel;
        const gd = fw.gondolas[act.gondolaIdx || 0];
        const a = gd.baseAng + fw.angle;
        G.player.x = fw.x + Math.cos(a) * 11.5;
        G.player.y = 14.5 + Math.sin(a) * 11.5 - 1.28;
        G.player.z = fw.z;
        G.player.rotY = 0;
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.playerMesh.rotation.set(0, 0, 0);
        if (mp) { mp.leftLeg.rotation.x = -1.35; mp.rightLeg.rotation.x = -1.35; mp.leftArm.rotation.x = -0.55; mp.rightArm.rotation.x = -0.55; }
      } else if (act.type === "swing" && mwA.magicSwing) {
        const sw = mwA.magicSwing;
        if (Math.abs(fwd) > 0.1) sw.angVel += fwd * 0.0028;
        sw.angVel += -Math.sin(sw.ang) * 0.0040;
        sw.angVel *= 0.994;
        sw.ang = Math.max(-1.15, Math.min(1.15, sw.ang + sw.angVel));
        sw.pivot.rotation.x = sw.ang;
        const seatY = 11.4 - Math.cos(sw.ang) * 9.32;
        const seatZ = sw.z - Math.sin(sw.ang) * 9.32;
        G.player.x = sw.x; G.player.y = seatY; G.player.z = seatZ; G.player.rotY = 0;
        G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.playerMesh.rotation.order = "YXZ";
        G.playerMesh.rotation.set(sw.ang, 0, 0);
        if (mp) {
          mp.leftLeg.rotation.x = -1.25 - sw.ang * 0.35; mp.rightLeg.rotation.x = -1.25 - sw.ang * 0.35;
          mp.leftArm.rotation.x = -2.35; mp.rightArm.rotation.x = -2.35;
        }
      } else if (act.type === "slide" && mwA.rainbowSlide) {
        const pts = mwA.rainbowSlide.pts;
        act.t += 0.0115;
        if (act.t >= 1.0) {
          playSFX("splash");
          G.player.x = pts[pts.length - 1].x; G.player.y = 0.2; G.player.z = pts[pts.length - 1].z;
          dismountMiniCreature(true);
          toast("SPLASH!! Landed in the Dew Pond from the Rainbow Slide!");
        } else {
          const fIdx = act.t * (pts.length - 1);
          const i0 = Math.floor(fIdx), i1 = Math.min(pts.length - 1, i0 + 1), fr = fIdx - i0;
          const p0 = pts[i0], p1 = pts[i1];
          G.player.x = p0.x + (p1.x - p0.x) * fr;
          G.player.y = p0.y + (p1.y - p0.y) * fr + 0.12;
          G.player.z = p0.z + (p1.z - p0.z) * fr;
          G.player.rotY = Math.atan2(p1.x - p0.x, p1.z - p0.z);
          G.playerMesh.position.set(G.player.x, G.player.y, G.player.z);
          G.playerMesh.rotation.set(-0.35, G.player.rotY, 0);
          if (mp) { mp.leftLeg.rotation.x = -1.35; mp.rightLeg.rotation.x = -1.35; mp.leftArm.rotation.x = -2.4; mp.rightArm.rotation.x = -2.4; }
          if (frame % 3 === 0) {
            const sp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
            sp.position.set(G.player.x, G.player.y, G.player.z); G.exteriorGroup.add(sp);
            G.particles.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.12, vy: 0.1, vz: (Math.random() - 0.5) * 0.12, life: 16, shrink: true });
          }
        }
      } else if (act.type === "cannon_flight") {
        act.t++;
        G.player.x += act.vx; G.player.z += act.vz;
        const maxCR = (mwA.worldRadius || 230) - 8;
        const curCD = Math.hypot(G.player.x, G.player.z);
        if (curCD > maxCR) { G.player.x = (G.player.x / curCD) * maxCR; G.player.z = (G.player.z / curCD) * maxCR; }
        G.player.vy -= 0.011;
        G.player.y += G.player.vy;
        G.player.rotY = Math.atan2(act.vx, act.vz);
        const gy = getExteriorGroundY(G.player.x, G.player.z);
        G.playerMesh.position.set(G.player.x, Math.max(gy, G.player.y), G.player.z);
        G.playerMesh.rotation.order = "YXZ";
        G.playerMesh.rotation.set(Math.max(-0.9, Math.min(0.9, 1.15 - G.player.vy * 1.4)), G.player.rotY, 0);
        if (mp) { mp.leftArm.rotation.x = -2.9; mp.rightArm.rotation.x = -2.9; mp.leftLeg.rotation.x = 0.2; mp.rightLeg.rotation.x = 0.2; }
        if (frame % 2 === 0) {
          const cols = [0xec4899, 0xfacc15, 0x22d3ee, 0x4ade80];
          const tr = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: cols[act.t % 4] }));
          tr.position.set(G.player.x, G.player.y, G.player.z); G.exteriorGroup.add(tr);
          G.particles.push({ mesh: tr, vx: 0, vy: -0.02, vz: 0, life: 22, shrink: true });
        }
        if (G.player.y <= gy && act.t > 12) {
          G.player.y = gy; G.player.vy = 0;
          playSFX("jump");
          dismountMiniCreature(true);
          toast("Safe Flower-Petal Landing!!");
        }
      } else if (act.type === "parachute") {
        const cFX = -Math.sin(G.player.camYaw), cFZ = -Math.cos(G.player.camYaw), cRX = Math.cos(G.player.camYaw), cRZ = -Math.sin(G.player.camYaw);
        let mx = 0, mz = 0;
        if (Math.abs(fwd) > 0.05) { mx += cFX * fwd; mz += cFZ * fwd; }
        if (Math.abs(turn) > 0.05) { mx -= cRX * turn; mz -= cRZ * turn; }
        if (Math.hypot(mx, mz) > 0.05) {
          const ml = Math.hypot(mx, mz);
          G.player.x += (mx / ml) * 0.26; G.player.z += (mz / ml) * 0.26;
          G.player.rotY = lerpShortAngle(G.player.rotY, Math.atan2(mx, mz), 0.15);
        }
        const maxPR = (mwA.worldRadius || 230) - 8;
        const curPD = Math.hypot(G.player.x, G.player.z);
        if (curPD > maxPR) { G.player.x = (G.player.x / curPD) * maxPR; G.player.z = (G.player.z / curPD) * maxPR; }
        G.player.y -= 0.038;
        const gy = getExteriorGroundY(G.player.x, G.player.z);
        G.playerMesh.position.set(G.player.x, Math.max(gy, G.player.y), G.player.z);
        G.playerMesh.rotation.order = "YXZ";
        G.playerMesh.rotation.set(0, G.player.rotY, Math.sin(frame * 0.08) * 0.12);
        if (mp) { mp.leftArm.rotation.x = -2.92; mp.rightArm.rotation.x = -2.92; mp.leftLeg.rotation.x = 0.22; mp.rightLeg.rotation.x = -0.22; }
        if (act.chuteMesh) { act.chuteMesh.position.set(G.player.x, G.player.y + 0.36, G.player.z); act.chuteMesh.rotation.y += 0.03; }
        if (G.player.y <= gy + 0.1) {
          G.player.y = gy;
          dismountMiniCreature(true);
          toast("Landed gently with the Dandelion Parachute!");
        }
      }
    } else if (G.miniMount && G.regionId === "miniworld" && !G.inInterior) {
      // === v41.0 POLISHED RIDEABLE ANT, FLYING BEE & MINIATURE HORSE (PROPER STRADDLE SEATING, BANKING & SMOOTH FLIGHT!) ===
      const mt = G.miniMount;
      const isCarpet = (mt.type === "carpet");
      const isBee = (mt.type === "bee" || isCarpet);
      const isHorse = (mt.type === "horse");
      const maxSpd = isCarpet ? 0.44 : isBee ? 0.36 : isHorse ? 0.30 : 0.25;
      let moveX = 0, moveZ = 0;
      const cFX = -Math.sin(G.player.camYaw), cFZ = -Math.cos(G.player.camYaw), cRX = Math.cos(G.player.camYaw), cRZ = -Math.sin(G.player.camYaw);
      if (Math.abs(fwd) > 0.05) { moveX += cFX * fwd; moveZ += cFZ * fwd; }
      if (Math.abs(turn) > 0.05) { moveX -= cRX * turn; moveZ -= cRZ * turn; }
      const movingM = Math.hypot(moveX, moveZ) > 0.05;
      let targetBank = 0;
      if (movingM) {
        const ml = Math.hypot(moveX, moveZ);
        mt.x += (moveX / ml) * maxSpd * boost;
        mt.z += (moveZ / ml) * maxSpd * boost;
        const targetR = Math.atan2(moveX, moveZ);
        let angDiff = targetR - (mt.rotY || 0);
        while (angDiff > Math.PI) angDiff -= Math.PI * 2;
        while (angDiff < -Math.PI) angDiff += Math.PI * 2;
        targetBank = Math.max(-0.34, Math.min(0.34, -angDiff * (isBee ? 0.65 : 0.32)));
        mt.rotY = lerpShortAngle(mt.rotY || 0, targetR, isBee ? 0.16 : 0.20);
        mt.phase = (mt.phase || 0) + (isHorse ? 0.34 : 0.44);
      }
      mt.bankRoll = (mt.bankRoll || 0) + (targetBank - (mt.bankRoll || 0)) * 0.16;

      // Keep creature inside Miniature Jungle & outside solid hut/mushroom/fruit colliders
      const dRad = Math.hypot(mt.x, mt.z);
      const maxR = (G.miniWorldObj ? G.miniWorldObj.worldRadius : 114) - 4;
      if (dRad > maxR) { mt.x = (mt.x / dRad) * maxR; mt.z = (mt.z / dRad) * maxR; }
      const mPhys = PHYS.solveExterior(mt.x, mt.y || 0, mt.z, 0.48, G.staticAABBs, G.staticCircles, [], G.staticSurfaces, null);
      mt.x = mPhys.x; mt.z = mPhys.z;

      let curBobY = 0;
      let curPitch = 0;
      if (isBee) {
        const upB = (G.keys[" "] || G.keys["q"] || G.touchCar.heliUp);
        const dnB = (G.keys["c"] || G.keys["control"] || G.touchCar.heliDown);
        if (upB) G.player.vy = Math.min(0.44, G.player.vy + 0.055);
        else if (dnB) G.player.vy = Math.max(-0.42, G.player.vy - 0.055);
        else if (movingM && Math.abs(G.player.camPitch) > 0.26) {
          const pitchLift = (-G.player.camPitch) * 0.24;
          G.player.vy += (pitchLift - G.player.vy) * 0.12;
        } else {
          G.player.vy *= 0.84;
        }
        mt.y = Math.max(mPhys.groundY + 0.48, Math.min(68.0, (mt.y || 1.0) + G.player.vy));
        curBobY = Math.sin(frame * 0.15) * 0.065;
        const tPitch = (movingM ? 0.16 : 0.03) - G.player.vy * 1.1;
        mt.pitch = (mt.pitch || 0) + (tPitch - (mt.pitch || 0)) * 0.16;
        curPitch = mt.pitch;
        mt.mesh.position.set(mt.x, mt.y + curBobY, mt.z);
        mt.mesh.rotation.order = "YXZ";
        mt.mesh.rotation.set(curPitch, mt.rotY, mt.bankRoll);
        if (mt.mesh.userData.wingLPiv) {
          const wFlap = Math.sin(frame * 1.25) * 0.72;
          mt.mesh.userData.wingLPiv.rotation.z = wFlap;
          mt.mesh.userData.wingRPiv.rotation.z = -wFlap;
        }
        // Golden glowing pollen sparkle trail when flying on a Bee!
        if (movingM && frame % 5 === 0) {
          const pm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
          pm.position.set(mt.x - Math.sin(mt.rotY) * 0.55, mt.y + 0.35, mt.z - Math.cos(mt.rotY) * 0.55);
          G.exteriorGroup.add(pm);
          G.particles.push({ mesh: pm, vx: (Math.random() - 0.5) * 0.03, vy: -0.02, vz: (Math.random() - 0.5) * 0.03, life: 18, shrink: true });
        }
      } else {
        mt.y = mPhys.groundY;
        curBobY = movingM ? Math.abs(Math.sin(mt.phase)) * (isHorse ? 0.075 : 0.035) : 0;
        curPitch = movingM ? Math.sin(mt.phase) * (isHorse ? 0.06 : 0.03) : 0;
        mt.mesh.position.set(mt.x, mt.y + curBobY, mt.z);
        mt.mesh.rotation.order = "YXZ";
        mt.mesh.rotation.set(curPitch, mt.rotY, mt.bankRoll * 0.65);
        if (mt.type === "ant" && mt.mesh.userData.legs) {
          mt.mesh.userData.legs.forEach(lg => {
            const alt = ((lg.row + (lg.side > 0 ? 1 : 0)) % 2 === 0) ? 1 : -1;
            lg.piv.rotation.y = movingM ? Math.sin(mt.phase) * 0.44 * alt : 0;
          });
        } else if (mt.type === "horse" && mt.mesh.userData.legs) {
          mt.mesh.userData.legs.forEach(lg => {
            const alt = (lg.idx === 0 || lg.idx === 3) ? 1 : -1;
            lg.piv.rotation.x = movingM ? Math.sin(mt.phase) * 0.72 * alt : 0;
          });
        }
      }

      // === EXACT LOCKED SADDLE SEATING & STRADDLE RIDING POSE (ZERO FLOATING / DESYNC!) ===
      const seatYOff = isCarpet ? 0.06 : isHorse ? 0.65 : isBee ? 0.61 : 0.45;
      const seatZOff = isCarpet ? 0.0 : isHorse ? -0.04 : isBee ? -0.09 : 0.02;
      const rX = mt.x + Math.sin(mt.rotY) * seatZOff;
      const rZ = mt.z + Math.cos(mt.rotY) * seatZOff;
      const rY = mt.y + curBobY + seatYOff;
      G.player.x = rX; G.player.y = rY; G.player.z = rZ; G.player.rotY = mt.rotY;

      G.playerMesh.visible = (G.player.camMode !== 1);
      G.playerMesh.position.set(rX, rY, rZ);
      G.playerMesh.rotation.order = "YXZ";
      G.playerMesh.rotation.set(curPitch * 0.85, mt.rotY, mt.bankRoll * 0.85);
      const mp = G.playerMesh.userData && G.playerMesh.userData.parts;
      if (mp) {
        if (isCarpet) {
          if (mp.leftLeg)  { mp.leftLeg.rotation.set(-0.22, 0, 0.24); }
          if (mp.rightLeg) { mp.rightLeg.rotation.set(0.22, 0, -0.24); }
          if (mp.leftArm)  { mp.leftArm.rotation.set(-0.35, 0, 0.72); }
          if (mp.rightArm) { mp.rightArm.rotation.set(-0.35, 0, -0.72); }
          if (mp.upperBody) { mp.upperBody.rotation.set(movingM ? 0.16 : 0.04, 0, 0); }
        } else {
          const legSpread = isBee ? 0.48 : isHorse ? 0.44 : 0.42;
          if (mp.leftLeg)  { mp.leftLeg.rotation.set(-1.02, 0, legSpread); }
          if (mp.rightLeg) { mp.rightLeg.rotation.set(-1.02, 0, -legSpread); }
          if (mp.leftArm)  { mp.leftArm.rotation.set(-1.36, 0, -0.18); }
          if (mp.rightArm) { mp.rightArm.rotation.set(-1.36, 0, 0.18); }
          if (mp.upperBody) { mp.upperBody.rotation.set(isBee ? 0.32 : 0.22, 0, 0); }
        }
      }
      G.fpsModel.visible = false;
    } else if (G.player.inCar && !G.inInterior) {
      // === v13.0 NEXT-GEN DRIVING PHYSICS: SPEED-SENSITIVE STEER, BODY ROLL, SQUAT/DIVE, SPRING SUSPENSION & DRIFT SLIP! ===
      const isAir = G.player.inCar.cat === "air", isBike = !!G.player.inCar.bike;
      const tinyCarMult = (G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5) ? 0.42 : 1.0;
      const maxSpd = G.player.inCar.speed * boost * spdMult * tinyCarMult;
      const prevSpd = G.player.speed;
      const isBraking = (fwd < -0.05 && G.player.speed > 0.06) || G.touchCar.drift;
      const isDrifting = !isAir && (G.touchCar.drift || (Math.abs(turn) > 0.72 && Math.abs(G.player.speed) > 0.88 * tinyCarMult));

      const useManualGear = (G.player.camMode === 1 && !isAir && !isBike);
      if (useManualGear) {
        const gr = G.player.gear || "D";
        if (gr === "P") {
          G.player.speed *= 0.78;
          if (Math.abs(G.player.speed) < 0.01) G.player.speed = 0;
          if (fwd > 0.5 && frame % 90 === 0) toast("Gear is in PARK (P) — Tap D (Drive) or R (Reverse)!");
        } else if (gr === "N") {
          if (fwd < -0.05) G.player.speed *= 0.84;
          else G.player.speed *= 0.982;
        } else if (gr === "R") {
          if (fwd > 0.05) {
            G.player.speed -= fwd * 0.058 * spdMult * tinyCarMult;
            if (frame % 38 === 0) playSFX("scan_ok"); // Realistic reverse beep!
          } else if (fwd < -0.05) {
            G.player.speed *= 0.82;
            if (Math.abs(G.player.speed) < 0.02) G.player.speed = 0;
          } else {
            G.player.speed *= 0.95;
          }
          G.player.speed = Math.max(-maxSpd * 0.45, Math.min(0, G.player.speed));
        } else {
          // D (Drive Forward): GAS accelerates forward, BRAKE brings car to crisp 0 stop!
          if (fwd > 0.05) G.player.speed += fwd * (nosActive ? 0.095 : 0.068) * spdMult * tinyCarMult;
          else if (fwd < -0.05) {
            G.player.speed = Math.max(0, G.player.speed + fwd * 0.12 * spdMult);
          } else {
            G.player.speed *= G.touchCar.drift ? 0.91 : 0.955;
          }
          G.player.speed = Math.max(0, Math.min(maxSpd, G.player.speed));
        }
      } else {
        // Automatic Transmission in 3rd-Person Chase / Bikes / Air!
        if (fwd > 0.05) G.player.speed += fwd * (nosActive ? 0.095 : 0.068) * spdMult * tinyCarMult;
        else if (fwd < -0.05) G.player.speed += fwd * (G.player.speed > 0.05 ? 0.11 : 0.055) * spdMult * tinyCarMult;
        else G.player.speed *= G.touchCar.drift ? 0.91 : 0.955;
        G.player.speed = Math.max(-maxSpd * 0.5, Math.min(maxSpd, G.player.speed));
        if (G.player.speed < -0.08) G.player.gear = "R";
        else if (G.player.speed > 0.08) G.player.gear = "D";
      }

      // Smooth speed-sensitive steering (nimble at low speed, super-planted at 300+ km/h!)
      const spdFactor = Math.min(1, Math.abs(G.player.speed) / Math.max(0.8, maxSpd));
      const turnPower = (isDrifting ? 0.068 : (isBike ? 0.056 : 0.048)) * (1.08 - spdFactor * 0.24);
      const targetSteer = turn * (isBike ? 0.42 : 0.48);
      G.player.steerAngle += (targetSteer - G.player.steerAngle) * 0.24;
      if (Math.abs(G.player.speed) > 0.03 || isAir) G.player.rotY += turn * turnPower * (G.player.speed >= 0 ? 1 : -1);
      G.player.x += Math.sin(G.player.rotY) * G.player.speed;
      G.player.z += Math.cos(G.player.rotY) * G.player.speed;

      // Realistic Bike Lean / 4-Wheeler Cornering Body Roll + Accel Squat / Brake Nose-Dive + Drift Slip Angle!
      const targetLean = isBike ? (-turn * Math.min(0.42, Math.abs(G.player.speed) * 0.34)) : 0;
      G.player.bikeLean += (targetLean - G.player.bikeLean) * 0.16;

      const targetRoll = (!isBike && !isAir) ? (turn * Math.min(0.11, Math.abs(G.player.speed) * 0.075) * (isDrifting ? 1.35 : 1.0)) : 0;
      G.player.bodyRoll += (targetRoll - G.player.bodyRoll) * 0.15;

      const accelDelta = G.player.speed - prevSpd;
      const targetDive = (!isAir) ? Math.max(-0.085, Math.min(0.085, -accelDelta * 1.45 - (nosActive && fwd > 0 ? 0.038 : 0) + (isBraking ? 0.048 : 0))) : 0;
      G.player.bodyDive += (targetDive - G.player.bodyDive) * 0.18;

      const targetSlip = (isDrifting && !isBike) ? (turn * 0.16) : 0;
      G.player.driftSlip += (targetSlip - G.player.driftSlip) * 0.14;

      // SOLID 3D VEHICLE COLLISION + KNOCKABLE LAMPS + REAL VEHICLE CRASH KNOCKBACK + SPIRAL MOUNTAIN PHYSICS!
      if (G.crashCooldown > 0) G.crashCooldown--;
      const isTinyVeh = !!(G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5);
      const vRadius = isTinyVeh ? (isBike ? 0.28 : 0.42) : (isAir ? 3.2 : (isBike ? 1.15 : 2.05));
      const pVx = Math.sin(G.player.rotY) * G.player.speed, pVz = Math.cos(G.player.rotY) * G.player.speed;
      const absSpd = Math.abs(G.player.speed);

      if (!isTinyVeh && !isAir && absSpd > 0.14 && G.chunkMgr && G.chunkMgr.getActiveColliders) {
        const chCols = G.chunkMgr.getActiveColliders();
        for (let li = 0; li < chCols.length; li++) {
          const lc = chCols[li];
          if (!lc.isLamp || lc.knocked) continue;
          if (Math.hypot(G.player.x - lc.x, G.player.z - lc.z) < (vRadius + lc.r + 0.35)) {
            if (G.chunkMgr.knockDownLamp(lc)) {
              const dirLen = Math.max(0.05, Math.hypot(pVx, pVz));
              spawnFallingLampPost(lc.x, lc.z, pVx / dirLen, pVz / dirLen, absSpd);
              G.player.speed *= 0.88;
              G.player.suspVy -= 0.08;
              G.camShake = Math.max(G.camShake, 0.22);
            }
          }
        }
      }

      if (!isTinyVeh && !isPlayerAntSized() && !isAir && absSpd > 0.20 && G.crashCooldown === 0) {
        const playerMass = G.player.inCar.bus ? 1.65 : (G.player.inCar.monster ? 1.85 : (G.player.inCar.shape === "cybertruck" || G.player.inCar.shape === "gwagon") ? 1.35 : isBike ? 0.65 : 1.05);
        let hitAnyVeh = false;
        for (let ti = 0; ti < G.traffic.length; ti++) {
          const t = G.traffic[ti];
          if (t.kTimer > 90) continue;
          if (applyVehicleCrashKnockback(t, G.player.x, G.player.z, pVx, pVz, playerMass, vRadius + 2.25)) {
            hitAnyVeh = true; break;
          }
        }
        if (!hitAnyVeh) {
          for (let si = 0; si < G.streetCars.length; si++) {
            const sc = G.streetCars[si];
            if (sc.stolen || sc.kTimer > 90) continue;
            if (applyVehicleCrashKnockback(sc, G.player.x, G.player.z, pVx, pVz, playerMass, vRadius + 2.25)) {
              hitAnyVeh = true; break;
            }
          }
        }
      }

      const dynCircles = gatherDynamicCircles(isTinyVeh || isPlayerAntSized()).filter(c => !(c.isLamp && absSpd > 0.14 && !isTinyVeh));
      const phys = PHYS.solveExterior(G.player.x, G.player.y, G.player.z, vRadius, G.staticAABBs, dynCircles, DATA.RAMPS, G.staticSurfaces, getRegion().roadLines, G.spiralMountains);
      G.player.x = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, phys.x));
      G.player.z = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, phys.z));

      if (phys.hit) {
        const vx = Math.sin(G.player.rotY) * G.player.speed, vz = Math.cos(G.player.rotY) * G.player.speed;
        const vn = vx * phys.nx + vz * phys.nz;
        if (vn < -0.22 && G.crashCooldown === 0) {
          playSFX("crash");
          spawnImpactSparks(G.player.x - phys.nx * vRadius * 0.6, G.player.y, G.player.z - phys.nz * vRadius * 0.6);
          G.player.suspVy -= 0.09;
          G.camShake = Math.max(G.camShake, Math.min(0.55, Math.abs(vn) * 0.35));
          if (!isTinyVeh && Math.abs(vn) > 0.48) damageDrivenVehicle(Math.round(Math.abs(vn) * 8.5));
          G.crashCooldown = 16;
        }
        if (vn < 0) G.player.speed *= Math.abs(vn) > 0.45 ? -0.22 : 0.48;
      }

      if (isAir) {
        if (G.keys[" "] || G.keys["q"] || G.touchCar.heliUp) G.player.vy = 0.44;
        else if (G.keys["c"] || G.keys["control"] || G.touchCar.heliDown) G.player.vy = -0.40;
        else G.player.vy *= 0.88;
        G.player.y = Math.max(phys.groundY, Math.min(130, G.player.y + G.player.vy));
        if (G.player.y <= phys.groundY + 0.02 && G.player.vy < 0) G.player.vy = 0;
        G.player.carPitch *= 0.85;
      } else {
        if (G.player.wasOnRamp && !phys.onRamp && G.player.y > 1.2 && Math.abs(G.player.speed) > 0.35) {
          G.player.vy = Math.max(G.player.vy, Math.min(0.74, Math.abs(G.player.speed) * 0.46));
        }
        const prevVy = G.player.vy;
        G.player.vy -= 0.025 * (G.worldState.settings.gravityFactor || 1);
        G.player.y += G.player.vy;
        if (G.player.y <= phys.groundY) {
          if (prevVy < -0.16) {
            // Satisfying spring suspension compression upon landing from jump!
            G.player.suspVy += prevVy * 0.38;
            if (prevVy < -0.35) spawnImpactSparks(G.player.x, phys.groundY + 0.2, G.player.z);
          }
          G.player.y = phys.groundY;
          G.player.vy = 0;
        }
        const movingNorth = Math.cos(G.player.rotY) < 0 ? 1 : -1;
        let mtnPitch = 0;
        if (phys.onMountainRoad && G.spiralMountains.length) {
          const sm = G.spiralMountains[0];
          const tangX = Math.cos(Math.atan2(G.player.x - sm.cx, G.player.z - sm.cz));
          const tangZ = -Math.sin(Math.atan2(G.player.x - sm.cx, G.player.z - sm.cz));
          const climbDot = Math.sin(G.player.rotY) * tangX + Math.cos(G.player.rotY) * tangZ;
          mtnPitch = -phys.rampPitch * (climbDot >= 0 ? 1 : -1);
        }
        const targetPitch = phys.onRamp ? (-phys.rampPitch * movingNorth) : phys.onMountainRoad ? mtnPitch : (G.player.y > phys.groundY + 0.4 ? -G.player.vy * 0.45 : 0);
        G.player.carPitch += (targetPitch - G.player.carPitch) * 0.22;
        G.player.wasOnRamp = !!phys.onRamp;

        // Dual Rear-Tire Drift Smoke + Drift Sparks on Aggressive Drifts!
        if (isDrifting && Math.abs(G.player.speed) > 0.62 && G.player.y <= phys.groundY + 0.18 && frame % 2 === 0) {
          const rx = Math.cos(G.player.rotY), rz = -Math.sin(G.player.rotY);
          const bx = G.player.x - Math.sin(G.player.rotY) * 1.75, bz = G.player.z - Math.cos(G.player.rotY) * 1.75;
          if (isBike) spawnDriftSmoke(bx, bz);
          else { spawnDriftSmoke(bx - rx * 1.25, bz - rz * 1.25); spawnDriftSmoke(bx + rx * 1.25, bz + rz * 1.25); }
        }
      }

      if (G.player.inCar && typeof G.player.inCar.hp === "number") {
        const chp = G.player.inCar.hp;
        if (chp <= 14) {
          G.player.inCar.fireTimer = (G.player.inCar.fireTimer || 0) + 1;
          if (frame % 3 === 0) spawnEngineHoodEffect(G.player.x, G.player.y, G.player.z, G.player.rotY, 3);
          if (G.player.inCar.fireTimer >= 240) {
            triggerCarExplosion(G.player.x, G.player.y, G.player.z, true);
            return;
          }
        } else if (chp <= 28) {
          if (frame % 5 === 0) spawnEngineHoodEffect(G.player.x, G.player.y, G.player.z, G.player.rotY, 2);
        } else if (chp <= 42) {
          if (frame % 8 === 0) spawnEngineHoodEffect(G.player.x, G.player.y, G.player.z, G.player.rotY, 1);
        }
      }

      // Damped Spring Suspension Solver (smooth realistic road feel!)
      G.player.suspVy += (-G.player.suspY * 0.22);
      G.player.suspVy *= 0.78;
      G.player.suspY = Math.max(-0.28, Math.min(0.24, G.player.suspY + G.player.suspVy));

      if (G.vehicleMesh) {
        G.vehicleMesh.position.set(G.player.x, G.player.y, G.player.z);
        G.vehicleMesh.rotation.order = "YXZ";
        G.vehicleMesh.rotation.set(G.player.carPitch, G.player.rotY + G.player.driftSlip, G.player.bikeLean);
        const ud = G.vehicleMesh.userData;
        if (ud.bodyGroup) {
          const engVib = Math.abs(G.player.speed) > 0.15 ? Math.sin(frame * 0.48) * 0.028 : Math.sin(frame * 0.18) * 0.008;
          ud.bodyGroup.position.y = G.player.suspY + engVib;
          ud.bodyGroup.rotation.x = G.player.bodyDive;
          ud.bodyGroup.rotation.z = G.player.bodyRoll;
        }
        // Crisp realistic wheel rotation proportional to exact tire radius & speed!
        if (ud.wheels) ud.wheels.forEach(w => { w.rotation.x += G.player.speed * (isBike ? 0.85 : 0.72); });
        if (ud.frontWheels) ud.frontWheels.forEach(fw => { fw.rotation.y = G.player.steerAngle; });
        if (ud.rotor) ud.rotor.rotation.y += 0.58;
        if (ud.tailRotor) ud.tailRotor.rotation.x += 0.72;
        const lightsLit = G.player.headlightsOn || G.isNightCached;
        if (ud.beam) ud.beam.visible = lightsLit;
        if (ud.headGlows) ud.headGlows.forEach(hg => { hg.visible = lightsLit && (G.prefs.cinGlow !== false); });
        if (ud.brakeGlows) ud.brakeGlows.forEach(bg => {
          bg.visible = (isBraking || lightsLit) && (G.prefs.cinGlow !== false);
          const sc = isBraking ? 2.85 : 1.7;
          bg.scale.set(sc, sc, 1);
          bg.material.opacity = isBraking ? 0.92 : 0.42;
        });
        if (ud.flames) ud.flames.forEach(fl => {
          fl.visible = nosActive && Math.abs(G.player.speed) > 0.18;
          fl.scale.set(0.9 + Math.random() * 0.25, 0.9 + Math.random() * 0.25, 0.85 + Math.random() * 0.65);
        });
      }

      if ((isBike || G.player.animalForm) && G.player.camMode !== 1) {
        G.playerMesh.visible = true;
        if (G.player.animalForm === "ant_man") {
          const sc = (G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5) ? 0.16 : 1.0;
          G.playerMesh.scale.setScalar(1.0);
          if (G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = false;
          const drvOff = getSeatLocalOffset(G.player.inCar, 0);
          const ryCar = G.player.rotY;
          const locX = isBike ? 0 : (drvOff.x * sc);
          const locZ = isBike ? (-0.34 * sc) : ((drvOff.z - 0.15) * sc);
          const locY = (isBike ? 0.54 : (G.player.inCar.bus ? 1.62 : 0.42)) * sc;
          const wx = G.player.x + Math.cos(ryCar) * locX + Math.sin(ryCar) * locZ;
          const wz = G.player.z - Math.sin(ryCar) * locX + Math.cos(ryCar) * locZ;
          G.playerMesh.position.set(wx, G.player.y + locY + G.player.suspY * sc, wz);
          G.playerMesh.rotation.order = "YXZ";
          G.playerMesh.rotation.set((isBike ? 0.22 : 0.04) + G.player.carPitch + G.player.bodyDive, ryCar + G.player.driftSlip, G.player.bikeLean + G.player.bodyRoll);
          const ap = G.playerMesh.userData.parts;
          if (ap) {
            ap.leftLeg.rotation.x = -1.36; ap.rightLeg.rotation.x = -1.36;
            ap.leftArm.rotation.x = -1.14 + G.player.steerAngle * 0.28;
            ap.rightArm.rotation.x = -1.14 - G.player.steerAngle * 0.28;
            ap.leftArm.rotation.z = 0.12; ap.rightArm.rotation.z = -0.12;
            if (ap.upperBody) { ap.upperBody.rotation.set(isBike ? 0.22 : 0.08, -G.player.steerAngle * 0.18, 0); ap.upperBody.position.y = 1.18; }
          }
        } else if (G.player.animalForm) {
          const sInfo = BIO.getSerum(G.player.animalForm);
          const isTinyC = !!(G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5);
          const rs = isTinyC ? 1.0 : (sInfo ? sInfo.rideScale : 0.72);
          G.playerMesh.scale.setScalar(rs);
          const seatY = isTinyC ? (isBike ? 0.10 : 0.11) : (isBike ? 0.72 : (G.player.inCar.bus ? 1.85 : 0.92));
          const backOff = isTinyC ? 0.04 : 0.2;
          G.playerMesh.position.set(G.player.x - Math.sin(G.player.rotY) * backOff, G.player.y + seatY + G.player.suspY * (isTinyC ? 0.2 : 1), G.player.z - Math.cos(G.player.rotY) * backOff);
          G.playerMesh.rotation.order = "YXZ";
          G.playerMesh.rotation.set(G.player.carPitch + G.player.bodyDive, G.player.rotY + G.player.driftSlip, G.player.bikeLean + G.player.bodyRoll);
          BIO.animateAnimalMesh(G.playerMesh, frame * 0.14, false, false, frame);
        } else {
          G.playerMesh.scale.setScalar(1);
          G.playerMesh.position.set(G.player.x - Math.sin(G.player.rotY) * 0.35, G.player.y + 0.55 + G.player.suspY, G.player.z - Math.cos(G.player.rotY) * 0.35);
          G.playerMesh.rotation.order = "YXZ";
          G.playerMesh.rotation.set(0.22 + G.player.carPitch + G.player.bodyDive, G.player.rotY, G.player.bikeLean * 1.15);
          const p = G.playerMesh.userData.parts;
          if (p) {
            if (p.upperBody) { p.upperBody.rotation.set(0.18, 0, 0); p.upperBody.position.y = 1.18; }
            p.leftLeg.rotation.x = -1.1; p.rightLeg.rotation.x = -1.1;
            p.leftArm.rotation.x = -1.15 + G.player.steerAngle * 0.25;
            p.rightArm.rotation.x = -1.15 - G.player.steerAngle * 0.25;
          }
        }
      } else { G.playerMesh.scale.setScalar(1); G.playerMesh.visible = false; }
      G.fpsModel.visible = false;
    } else {
      G.playerMesh.scale.setScalar(1);
      if (G.playerMesh.userData && G.playerMesh.userData.antRing) G.playerMesh.userData.antRing.visible = true;
      const aSpec = G.player.animalForm ? BIO.getSerum(G.player.animalForm) : null;
      const isEagle = (G.player.animalForm === "eagle" && !G.inInterior);
      const eagleUp = isEagle && (G.keys[" "] || G.keys["q"] || G.touchCar.heliUp);
      const eagleDown = isEagle && (G.keys["c"] || G.keys["control"] || G.touchCar.heliDown);
      const isEagleFlying = isEagle && (G.player.y > 0.55 || eagleUp);
      const animalSpdMult = aSpec ? (isEagleFlying ? 1.62 : aSpec.speedMult) : 1.0;

      const isImmob = !!(aSpec && aSpec.immobile);
      const spdBuff = (G.miniBuffs && Date.now() < G.miniBuffs.speedUntil) ? 1.78 : 1.0;
      const walkSpd = isImmob ? 0 : (G.inInterior ? 0.28 : 0.44) * boost * spdMult * animalSpdMult * spdBuff;
      let moveX = 0, moveZ = 0;
      const cFX = -Math.sin(G.player.camYaw), cFZ = -Math.cos(G.player.camYaw), cRX = Math.cos(G.player.camYaw), cRZ = -Math.sin(G.player.camYaw);
      if (!isImmob && !G.player.carriedBy) {
        if (Math.abs(fwd) > 0.05) { moveX += cFX * fwd; moveZ += cFZ * fwd; }
        if (Math.abs(turn) > 0.05) { moveX -= cRX * turn; moveZ -= cRZ * turn; }
      }
      if (G.player.carriedBy && G.worldState.players && G.worldState.players[G.player.carriedBy]) {
        const cr = G.worldState.players[G.player.carriedBy];
        const cyaw = cr.rotY || 0;
        G.player.x = (cr.x || 0) + Math.sin(cyaw) * 0.92;
        G.player.y = (cr.y || 0) + 1.38;
        G.player.z = (cr.z || 0) + Math.cos(cyaw) * 0.92;
        G.player.rotY = cyaw + Math.PI / 2;
        G.player.vy = 0;
      }
      const moving = !isImmob && !G.player.carriedBy && Math.hypot(moveX, moveZ) > 0.05;
      const isSprinting = moving && (nosActive || G.player.sprintLock);
      if (moving) {
        const len = Math.hypot(moveX, moveZ);
        G.player.x += (moveX / len) * walkSpd; G.player.z += (moveZ / len) * walkSpd;
        const targetRot = Math.atan2(moveX, moveZ);
        let dAng = targetRot - G.player.rotY;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        G.player.rotY += dAng * 0.24;
        G.player.walkCycle += (isSprinting ? 0.33 : 0.23);
      }
      G.player.moveBlend += ((moving ? (isSprinting ? 1.35 : 1.0) : 0) - G.player.moveBlend) * 0.18;

      const pRad = G.player.animalForm === "elephant" ? 1.45
                 : G.player.animalForm === "ant_man" ? 0.18
                 : (G.player.animalForm === "rat" || G.player.animalForm === "baby_form" || G.player.animalForm === "banana" || G.player.animalForm === "poop") ? 0.42
                 : G.player.animalForm === "kid" ? 0.52
                 : 0.78;
      let groundLevel = 0;
      if (G.inInterior && G.interiorObj) {
        const b = G.interiorObj.bounds;
        const iRes = PHYS.solveInterior(G.player.x, G.player.y, G.player.z, pRad, b.halfW, b.halfD, G.interiorObj.colliders || [], G.interiorObj.stairs || [], G.interiorObj.upperFloors || []);
        G.player.x = iRes.x; G.player.z = iRes.z; groundLevel = iRes.floorY;
      } else {
        const phys = PHYS.solveExterior(G.player.x, G.player.y, G.player.z, pRad, G.staticAABBs, gatherDynamicCircles(isPlayerAntSized()), DATA.RAMPS, G.staticSurfaces, getRegion().roadLines, G.spiralMountains);
        if (G.regionId === "miniworld" && G.miniWorldObj) {
          const mwB = G.miniWorldObj;
          if (mwB.rainbowBridge) {
            const rb = mwB.rainbowBridge;
            if (phys.x >= rb.minX && phys.x <= rb.maxX && phys.z >= rb.zStart - 0.5 && phys.z <= rb.zEnd + 0.5) {
              const rbt = Math.max(0, Math.min(1, (phys.z - rb.zStart) / (rb.zEnd - rb.zStart)));
              const rby = rb.yStart + rbt * (rb.yEnd - rb.yStart);
              if (G.player.y >= rby - 1.5 && rby > phys.groundY) phys.groundY = rby;
            }
          }
          if (mwB.escherStair) {
            const es = mwB.escherStair;
            const edx = phys.x - es.cx, edz = phys.z - es.cz, edist = Math.hypot(edx, edz);
            if (Math.abs(edist - es.r) < 2.2) {
              const eAng = Math.atan2(edx, edz);
              const eNorm = eAng < 0 ? eAng + Math.PI * 2 : eAng;
              let bestEY = -1, bestEDiff = 999;
              for (let turn = 0; turn <= 2; turn++) {
                const t = (eNorm + turn * Math.PI * 2) / (es.turns * Math.PI * 2);
                if (t < -0.02 || t > 1.03) continue;
                const ey = 0.6 + Math.max(0, Math.min(1, t)) * es.maxH;
                const yd = Math.abs(G.player.y - ey);
                if (yd < 2.4 && yd < bestEDiff) { bestEDiff = yd; bestEY = ey; }
              }
              if (bestEY > phys.groundY) phys.groundY = bestEY;
            }
          }
        }
        G.player.x = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, phys.x));
        G.player.z = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, phys.z));
        groundLevel = phys.groundY;
      }

      if (isEagle) {
        // FULL 3D EAGLE FLIGHT: Flap up smoothly, soar/glide gently, dive & land cleanly!
        if (eagleUp) G.player.vy = Math.min(0.46, G.player.vy + 0.065);
        else if (eagleDown) G.player.vy = Math.max(-0.48, G.player.vy - 0.055);
        else if (G.player.y > groundLevel + 0.35) G.player.vy = Math.max(-0.045, G.player.vy * 0.90 - 0.004);
        else G.player.vy -= 0.024;
        G.player.y = Math.min(135, G.player.y + G.player.vy);
      } else if (!G.player.carriedBy) {
        const isUltaLowG = !!(G.regionId === "miniworld" && G.miniWorldObj && G.miniWorldObj.ultaShrine && G.miniWorldObj.ultaShrine.active);
        G.player.vy -= (isInMoonGravity() ? 0.0046 : isUltaLowG ? 0.0085 : 0.024);
        G.player.y += G.player.vy;
      }

      if (!G.player.carriedBy && G.player.y <= groundLevel) {
        if (G.player.wasAirborne && G.player.vy < -0.14) G.player.landSquash = 0.22;
        if (G.player.wasAirborne && G.player.vy < -0.58 && G.player.animalForm !== "eagle" && !isInMoonGravity() && G.regionId !== "miniworld" && !isPlayerAntSized()) {
          damagePlayer(Math.round((Math.abs(G.player.vy) - 0.50) * 95), "Hard Fall");
        }
        G.player.y = groundLevel; G.player.vy = 0; G.player.wasAirborne = false;
      } else if (G.player.y > groundLevel + 0.18) {
        G.player.wasAirborne = true;
      }
      G.player.landSquash *= 0.78;

      const bounceAmp = isPlayerAntSized() ? 0.025 : (isImmob ? 0 : 0.14);
      const strideBounce = (!isImmob && !G.player.wasAirborne && G.player.moveBlend > 0.05) ? Math.abs(Math.sin(G.player.walkCycle)) * bounceAmp * G.player.moveBlend : 0;
      if (G.player.scopeActive) G.player.rotY = G.player.camYaw + Math.PI;
      G.playerMesh.visible = (G.player.camMode !== 1 && !G.player.scopeActive);
      G.fpsModel.visible = (G.player.camMode === 1 && !G.player.scopeActive && !G.inInterior && !G.player.animalForm);
      if (G.fpsModel.visible) G.fpsModel.position.y = moving ? Math.sin(G.player.walkCycle) * 0.028 : Math.sin(frame * 0.06) * 0.008;
      G.playerMesh.position.set(G.player.x, G.player.y + strideBounce - G.player.landSquash * 0.5, G.player.z);
      const eaglePitch = isEagleFlying ? Math.max(-0.32, Math.min(0.32, -G.player.vy * 0.7)) : 0;
      G.playerMesh.rotation.set(eaglePitch, G.player.danceTimer > 0 ? G.player.rotY + frame * 0.18 : G.player.rotY, 0);
      if (G.player.animalForm) {
        BIO.animateAnimalMesh(G.playerMesh, G.player.walkCycle, moving, isEagleFlying, frame);
      }

      const p = G.playerMesh.userData.parts;
      if (p) {
        const hasGun = (G.player.activeWeapon !== "fists" || !!G.player.activeBioGun);
        if (G.player.danceTimer > 0) {
          // v41.0 Multi-Move Stylized Choreography Dance (Groove Sway + Arm Wave + Bounce!)
          const beat = frame * 0.24;
          const phaseIdx = Math.floor(G.player.danceTimer / 60) % 3;
          const legSw = Math.sin(beat) * 0.78;
          p.leftLeg.rotation.x += (legSw - p.leftLeg.rotation.x) * 0.30;
          p.rightLeg.rotation.x += (-legSw - p.rightLeg.rotation.x) * 0.30;
          const armL = phaseIdx === 0 ? (-2.1 + Math.sin(beat * 2) * 0.5) : phaseIdx === 1 ? (-1.2 + Math.cos(beat) * 0.8) : (-2.55 + Math.sin(beat) * 0.3);
          const armR = phaseIdx === 0 ? (-2.1 - Math.sin(beat * 2) * 0.5) : phaseIdx === 1 ? (-1.2 - Math.cos(beat) * 0.8) : (-2.55 - Math.sin(beat) * 0.3);
          p.leftArm.rotation.x += (armL - p.leftArm.rotation.x) * 0.28;
          p.rightArm.rotation.x += (armR - p.rightArm.rotation.x) * 0.28;
          p.leftArm.rotation.z += ((0.45 + Math.sin(beat) * 0.28) - p.leftArm.rotation.z) * 0.25;
          p.rightArm.rotation.z += ((-0.45 + Math.sin(beat) * 0.28) - p.rightArm.rotation.z) * 0.25;
          if (p.upperBody) {
            p.upperBody.rotation.x += ((Math.sin(beat * 2) * 0.12) - p.upperBody.rotation.x) * 0.25;
            p.upperBody.rotation.y += ((Math.sin(beat) * 0.36) - p.upperBody.rotation.y) * 0.25;
            p.upperBody.rotation.z += ((Math.cos(beat) * 0.18) - p.upperBody.rotation.z) * 0.25;
            p.upperBody.position.y = 1.18 + Math.abs(Math.sin(beat)) * 0.14;
          }
          if (p.headGroup) {
            p.headGroup.rotation.z = Math.sin(beat) * 0.16;
            p.headGroup.rotation.y = Math.cos(beat) * 0.22;
          }
        } else if (G.player.wasAirborne) {
          // Fluid Athletic Airborne Pose (responds dynamically to rising vs falling velocity!)
          const rising = G.player.vy > 0.05;
          p.leftLeg.rotation.x += ((rising ? -0.68 : -0.35) - p.leftLeg.rotation.x) * 0.24;
          p.rightLeg.rotation.x += ((rising ? 0.48 : 0.22) - p.rightLeg.rotation.x) * 0.24;
          p.leftArm.rotation.x += ((rising ? -1.15 : -0.65) - p.leftArm.rotation.x) * 0.24;
          p.rightArm.rotation.x += ((hasGun ? -1.18 : (rising ? -0.95 : -0.55)) - p.rightArm.rotation.x) * 0.24;
          p.leftArm.rotation.z += (0.28 - p.leftArm.rotation.z) * 0.22;
          p.rightArm.rotation.z += (-0.28 - p.rightArm.rotation.z) * 0.22;
          if (p.upperBody) {
            p.upperBody.rotation.x += ((rising ? 0.15 : -0.05) - p.upperBody.rotation.x) * 0.22;
            p.upperBody.rotation.y *= 0.85; p.upperBody.rotation.z *= 0.85;
            p.upperBody.position.y = 1.18;
          }
        } else {
          // v41.0 Silky Lerped Idle / Walk / Sprint / Punch / Recoil Animation!
          const sw = Math.sin(G.player.walkCycle) * (isSprinting ? 0.82 : 0.64) * Math.min(1.25, G.player.moveBlend);
          const idleWeight = Math.max(0, 1 - Math.min(1, G.player.moveBlend));
          const breath = Math.sin(frame * 0.068) * 0.036;
          const recoil = G.player.recoilKick || 0;
          const punchFrac = G.player.punchTimer > 0 ? Math.sin((G.player.punchTimer / 16) * Math.PI) : 0;

          p.leftLeg.rotation.x += (sw - p.leftLeg.rotation.x) * 0.32;
          p.rightLeg.rotation.x += (-sw - p.rightLeg.rotation.x) * 0.32;

          let tArmL, tArmR, tArmLZ, tArmRZ;
          if (G.carriedBaby) {
            tArmL = -0.92 + breath * 0.8; tArmR = -0.92 + breath * 0.8;
            tArmLZ = -0.18; tArmRZ = 0.18;
          } else if (punchFrac > 0.02) {
            const isLeftP = (G.player.punchSide === 1);
            tArmL = isLeftP ? (-1.75 * punchFrac) : -0.35;
            tArmR = isLeftP ? -0.35 : (-1.75 * punchFrac);
            tArmLZ = 0.14; tArmRZ = -0.14;
          } else if (hasGun) {
            const isRifle = (G.player.activeWeapon === "ak47" || !!G.player.activeBioGun);
            const isRpg = (G.player.activeWeapon === "rpg");
            const aimBob = Math.sin(G.player.walkCycle) * 0.05 * Math.min(1, G.player.moveBlend);
            if (isRpg) {
              tArmR = -1.60 - recoil * 0.36 + aimBob;
              tArmL = -1.38 - recoil * 0.22 + aimBob;
              tArmRZ = -0.05; tArmLZ = 0.44;
            } else if (isRifle) {
              tArmR = -1.48 - recoil * 0.32 + aimBob;
              tArmL = -1.36 - recoil * 0.24 + aimBob;
              tArmRZ = -0.08; tArmLZ = 0.48;
            } else {
              tArmR = -1.48 - recoil * 0.38 + aimBob;
              tArmL = -1.40 - recoil * 0.30 + aimBob;
              tArmRZ = -0.16; tArmLZ = 0.42;
            }
          } else {
            tArmL = -sw * 1.04 + idleWeight * (breath * 1.5);
            tArmR = sw * 1.04 - idleWeight * (breath * 1.5);
            tArmLZ = isSprinting ? 0.16 : (idleWeight * (0.06 + breath * 0.5));
            tArmRZ = isSprinting ? -0.16 : (idleWeight * (-0.06 - breath * 0.5));
          }
          p.leftArm.rotation.x += (tArmL - p.leftArm.rotation.x) * 0.30;
          p.rightArm.rotation.x += (tArmR - p.rightArm.rotation.x) * 0.32;
          p.leftArm.rotation.z += (tArmLZ - p.leftArm.rotation.z) * 0.22;
          p.rightArm.rotation.z += (tArmRZ - p.rightArm.rotation.z) * 0.22;

          if (p.upperBody) {
            const leanFwd = (isSprinting ? 0.23 : (moving ? 0.08 : 0)) + G.player.landSquash * 0.78 - recoil * 0.18;
            const twistY = Math.sin(G.player.walkCycle) * (isSprinting ? 0.15 : 0.11) * Math.min(1.2, G.player.moveBlend) - punchFrac * 0.42;
            const hipRoll = Math.cos(G.player.walkCycle) * (isSprinting ? 0.055 : 0.032) * Math.min(1.1, G.player.moveBlend);
            p.upperBody.rotation.x += (leanFwd - p.upperBody.rotation.x) * 0.24;
            p.upperBody.rotation.y += (twistY - p.upperBody.rotation.y) * 0.26;
            p.upperBody.rotation.z += (hipRoll - p.upperBody.rotation.z) * 0.22;
            p.upperBody.position.y = 1.18 + breath * idleWeight - G.player.landSquash * 0.35;
          }
          if (p.headGroup) {
            const targetHeadX = isSprinting ? -0.15 : (idleWeight * Math.sin(frame * 0.038) * 0.04);
            const targetHeadY = idleWeight * Math.sin(frame * 0.022) * 0.15;
            p.headGroup.rotation.x += (targetHeadX - p.headGroup.rotation.x) * 0.18;
            p.headGroup.rotation.y += (targetHeadY - p.headGroup.rotation.y) * 0.14;
            p.headGroup.rotation.z *= 0.85;
          }
        }
      }
    }

    // Update Carried Baby NPC cradled smoothly in front of player's arms!
    if (G.carriedBaby && G.carriedBaby.type === "npc" && G.carriedBaby.npc) {
      const bn = G.carriedBaby.npc;
      const bx = G.player.x + Math.sin(G.player.rotY) * 0.92;
      const by = G.player.y + 1.38;
      const bz = G.player.z + Math.cos(G.player.rotY) * 0.92;
      bn.x = bx; bn.z = bz; bn.y = by;
      if (bn.mesh) {
        bn.mesh.visible = true;
        bn.mesh.position.set(bx, by, bz);
        bn.mesh.rotation.set(0, G.player.rotY + Math.PI / 2, 0);
        BIO.animateAnimalMesh(bn.mesh, frame * 0.10, false, false, frame);
      }
    }
    updateRescueMedic(frame);
    if (frame % 10 === 0) updateFrozenAndCarryHud();

    const prEl = document.getElementById("interactPrompt");
    if (G.inInterior && G.interiorObj) {
      if (G.interiorObj.displayCars) G.interiorObj.displayCars.forEach(c => { c.rotation.y += 0.012; });
      G.coSleepHearts.forEach(h => {
        h.mesh.position.y += h.vy; h.mesh.position.x += Math.sin(frame * 0.08 + h.sway) * 0.015; h.mesh.rotation.y += 0.06; h.life--;
        if (h.life <= 0 && G.interiorObj) G.interiorObj.group.remove(h.mesh);
      });
      G.coSleepHearts = G.coSleepHearts.filter(h => h.life > 0);
      syncRemotePlayers3D();
      syncBabies3D(frame);
      G.nearHotspot = null;
      for (const hs of G.interiorObj.hotspots) {
        const hy = hs.y || 0;
        if (Math.abs(G.player.y - hy) < 2.8 && Math.hypot(G.player.x - hs.x, G.player.z - hs.z) < 4.8) { G.nearHotspot = hs; break; }
      }
      if (G.nearHotspot && G.posture === "stand") {
        const icKey = G.nearHotspot.type === "bed" ? "bed" : G.nearHotspot.type === "sit" ? "sit" : G.nearHotspot.type === "exit" || G.nearHotspot.type === "rooftop_exit" ? "exit" : G.nearHotspot.type === "kitchen_cook" ? "kitchen" : G.nearHotspot.type === "elevator" ? "up" : G.nearHotspot.type === "home_work_pc" ? "briefcase" : G.nearHotspot.type === "home_gym" ? "sprint" : G.nearHotspot.type.startsWith("airport") ? "plane" : G.nearHotspot.type === "open_home_editor" ? "wrench" : G.nearHotspot.type === "taxi_hire" ? "taxi" : G.nearHotspot.type.startsWith("lab_") ? "flask" : G.nearHotspot.type.startsWith("space_") || G.nearHotspot.type === "moon_sim_toggle" ? "rocket" : "interact";
        prEl.innerHTML = `<span class="svg-ico">${ICO[icKey]}</span> ${G.nearHotspot.label}`;
        prEl.style.display = "inline-flex";
      } else { prEl.style.display = "none"; }
    } else {
      // === v12.0 GTA SEAMLESS WORLD STREAMER (TIME-SLICED + PREDICTIVE + 3-TIER LOD!) ===
      const headYaw = G.player.inCar ? G.player.rotY : (G.player.camYaw + Math.PI);
      const fwdVecX = Math.sin(headYaw), fwdVecZ = Math.cos(headYaw);
      if (G.chunkMgr) {
        G.streamStats = G.chunkMgr.tick(G.player.x, G.player.z, fwdVecX, fwdVecZ, G.prefs, G.worldState.settings.anwarTowerUnlocked, frame);
        G.activeChunks = G.streamStats.chunks;
      }
      const entityBubbleOn = (G.prefs.entityBubble !== false);
      const entDist = (G.streamStats && G.streamStats.distCfg) ? G.streamStats.distCfg.entityRange : 225;
      const farAttrDist = (G.streamStats && G.streamStats.distCfg) ? (G.streamStats.distCfg.nearDetail + 65) : 320;

      if (G.waypoint && Math.hypot(G.player.x - G.waypoint.x, G.player.z - G.waypoint.z) < 14) { clearGPSWaypoint(); toast("Arrived at GPS Waypoint!"); }

      // Tracers, Cash Drops, Particles
      G.tracers.forEach(tr => {
        const px0 = tr.x, py0 = tr.y, pz0 = tr.z;
        tr.x += tr.vx; tr.y += (tr.vy || 0); tr.z += tr.vz; tr.life--;
        tr.mesh.position.set(tr.x, tr.y, tr.z);

        // 3-Step Swept Raycast Sub-Sampling (ZERO bullet tunneling, 100% accurate Headshot vs Body & Car hits!)
        let hitSomething = false;
        const gunBodyDmg = tr.weapon.id === "ak47" ? 46 : tr.weapon.id === "pistol" ? 34 : 100;
        const gunVehDmg  = getGunVehicleDamage(tr.weapon);

        for (let step = 1; step <= 3 && !hitSomething; step++) {
          const frac = step / 3;
          const sx = px0 + tr.vx * frac;
          const sy = py0 + (tr.vy || 0) * frac;
          const sz = pz0 + tr.vz * frac;

          // 1) Check ALL visible City Citizens (Head Hitbox vs Body Hitbox!)
          for (let ni = 0; ni < G.npcs.length; ni++) {
            const n = G.npcs[ni];
            if (!n.mesh || !n.mesh.visible || (n.koTimer || 0) > 0) continue;
            const ny = n.y || getExteriorGroundY(n.x, n.z);
            const hd = Math.hypot(sx - n.x, sz - n.z);
            // Head hitbox (y: ny+2.30 .. ny+3.65, radius 1.15m) -> INSTANT HEADSHOT SHATTER!
            if (hd < 1.15 && sy >= ny + 2.30 && sy <= ny + 3.65 && !n.animalForm) {
              if (tr.weapon.explosive) spawnExplosion(sx, sy, sz);
              else triggerNpcHeadshotKill(n, px0, pz0);
              hitSomething = true; tr.life = 0; break;
            }
            // Body hitbox (y: ny .. ny+2.50, radius 1.45m)
            if (hd < 1.45 && sy >= ny - 0.1 && sy <= ny + 2.55) {
              if (tr.weapon.explosive) spawnExplosion(sx, sy, sz);
              else damageNpcGrounded(n, gunBodyDmg, "gun", px0, pz0, 0.25);
              hitSomething = true; tr.life = 0; break;
            }
          }
          if (hitSomething) break;

          // 2) Check ALL Shootable Cars & Buses (Per-Gun Weapon Power -> Sparks -> Smoke -> Fire -> Explosion!)
          for (let ti = 0; ti < G.traffic.length; ti++) {
            const t = G.traffic[ti];
            if (!t.mesh || !t.mesh.visible || t.destroyed) continue;
            if (Math.hypot(sx - t.x, sz - t.z) < 2.65 && Math.abs(sy - ((t.y || 0.2) + 1.25)) < 1.95) {
              damageWorldVehicle(t, "traffic", gunVehDmg, sx, sy, sz, tr.weapon);
              hitSomething = true; tr.life = 0; break;
            }
          }
          if (hitSomething) break;

          for (let si = 0; si < G.streetCars.length; si++) {
            const sc = G.streetCars[si];
            if (sc.stolen || !sc.mesh || !sc.mesh.visible || sc.destroyed) continue;
            if (Math.hypot(sx - sc.x, sz - sc.z) < 2.65 && Math.abs(sy - ((sc.y || 0.2) + 1.25)) < 1.95) {
              damageWorldVehicle(sc, "street", gunVehDmg, sx, sy, sz, tr.weapon);
              hitSomething = true; tr.life = 0; break;
            }
          }
          if (hitSomething) break;

          for (let pi = 0; pi < G.parkedMeshes.length; pi++) {
            const pm = G.parkedMeshes[pi];
            if (!pm.mesh || !pm.mesh.visible || pm.destroyed) continue;
            const rP = (pm.tinyScale || 1) < 0.5 ? 0.7 : 2.65;
            if (Math.hypot(sx - pm.data.x, sz - pm.data.z) < rP && Math.abs(sy - 1.25) < 1.95) {
              damageWorldVehicle(pm, "parked", gunVehDmg, sx, sy, sz, tr.weapon);
              hitSomething = true; tr.life = 0; break;
            }
          }
          if (hitSomething) break;

          for (let bi = 0; bi < G.cityBuses.length; bi++) {
            const cb = G.cityBuses[bi];
            if (!cb.mesh || !cb.mesh.visible || cb.destroyed) continue;
            if (Math.hypot(sx - cb.x, sz - cb.z) < 4.2 && Math.abs(sy - 2.1) < 2.6) {
              damageWorldVehicle(cb, "bus", gunVehDmg, sx, sy, sz, tr.weapon);
              hitSomething = true; tr.life = 0; break;
            }
          }
        }

        if (!hitSomething && tr.y <= getExteriorGroundY(tr.x, tr.z) + 0.15) tr.life = 0;
        if (tr.life <= 0) {
          if (tr.weapon.explosive && !hitSomething) spawnExplosion(tr.x, Math.max(0.5, tr.y), tr.z);
          G.exteriorGroup.remove(tr.mesh);
        }
      });
      G.tracers = G.tracers.filter(tr => tr.life > 0);
      G.cashDrops.forEach(cd => {
        cd.x += cd.vx; cd.z += cd.vz; cd.y += cd.vy; cd.vy -= 0.022;
        if (cd.y < 0.35) { cd.y = 0.35; cd.vx *= 0.7; cd.vz *= 0.7; cd.vy = 0; }
        cd.mesh.position.set(cd.x, cd.y, cd.z); cd.mesh.rotation.y += 0.08;
        if (Math.hypot(G.player.x - cd.x, G.player.z - cd.z) < 4.0) { G.player.money += cd.val; playSFX("cash"); cd.collected = true; G.exteriorGroup.remove(cd.mesh); updateHUD(); }
      });
      G.cashDrops = G.cashDrops.filter(cd => !cd.collected);
      // Live 5-Shot Bio-Dart Gun Projectiles (Direct Hit & Splash -> Guaranteed Citizen & Friend Transformation!)
      G.chemProjectiles.forEach(cp => {
        if (cp.lockFriend) {
          const lfPos = getOnlineRemoteFriendPos(cp.lockFriend);
          if (lfPos) {
            const hdx = lfPos.x - cp.x, hdy = (lfPos.y + 1.35) - cp.y, hdz = lfPos.z - cp.z;
            const hlen = Math.max(0.2, Math.hypot(hdx, hdy, hdz));
            cp.vx = (hdx / hlen) * 3.3; cp.vy = (hdy / hlen) * 3.3; cp.vz = (hdz / hlen) * 3.3;
            cp.mesh.rotation.y = Math.atan2(cp.vx, cp.vz);
          }
        }
        cp.x += cp.vx; cp.y += cp.vy; cp.z += cp.vz; cp.life--;
        cp.mesh.position.set(cp.x, cp.y, cp.z);

        let directFriend = "", directNpc = null, directVehicle = null;

        for (const rName in G.remotePlayers) {
          const rp = G.remotePlayers[rName];
          if (!rp || !rp.group || !rp.group.visible) continue;
          const fx = rp.group.position.x, fy = rp.group.position.y, fz = rp.group.position.z;
          const hitR = rp.carMesh ? 4.4 : 3.2;
          if (Math.hypot(fx - cp.x, fz - cp.z) < hitR && Math.abs((fy + 1.35) - cp.y) < 3.4) {
            directFriend = rName;
            break;
          }
        }

        if (!directFriend) {
          for (let i = 0; i < G.npcs.length; i++) {
            const n = G.npcs[i];
            if (n.morphFaint > 0) continue;
            if (cp.chemId === "antidote" && !n.animalForm) continue;
            if (Math.hypot(n.x - cp.x, n.z - cp.z) < 3.4 && Math.abs((n.y || 0) + 1.4 - cp.y) < 3.0) {
              directNpc = n; break;
            }
          }
        }

        if (!directFriend && !directNpc && (cp.chemId === "ant_man" || cp.chemId === "antidote")) {
          const vList = gatherShootableVehicles();
          for (let i = 0; i < vList.length; i++) {
            const v = vList[i];
            if (cp.chemId === "ant_man" && v.tiny) continue;
            if (cp.chemId === "antidote" && !v.tiny) continue;
            const hitR = v.tiny ? 2.4 : 4.6;
            const hitH = v.tiny ? 1.8 : 3.6;
            if (Math.hypot(v.x - cp.x, v.z - cp.z) < hitR && Math.abs(cp.y - (v.tiny ? 0.3 : 1.3)) < hitH) {
              directVehicle = v; break;
            }
          }
        }

        const hitGround = (cp.y <= 0.28 || cp.life <= 0);
        if (directFriend || directNpc || directVehicle || hitGround) {
          G.exteriorGroup.remove(cp.mesh);
          cp.done = true;
          applyBioDartImpact(cp.x, Math.max(0.3, cp.y), cp.z, cp.chemId, cp.color, directNpc, directVehicle, directFriend);
        }
      });
      G.chemProjectiles = G.chemProjectiles.filter(cp => !cp.done);

      G.particles.forEach(pt => { pt.mesh.position.x += pt.vx; pt.mesh.position.y += pt.vy; pt.mesh.position.z += pt.vz; if (pt.shrink) pt.mesh.scale.multiplyScalar(0.95); pt.life--; if (pt.life <= 0) (pt.parent || G.exteriorGroup).remove(pt.mesh); });
      G.particles = G.particles.filter(pt => pt.life > 0);

      // Police Chase
      G.policeCars.forEach(pc => {
        if (!pc.active) return;
        const dx = G.player.x - pc.x, dz = G.player.z - pc.z, dist = Math.hypot(dx, dz);
        if (dist > 4.2) { const pSpd = 0.72 + G.player.wanted * 0.09; pc.x += (dx / dist) * pSpd; pc.z += (dz / dist) * pSpd; const pRes = PHYS.solveExterior(pc.x, 0, pc.z, 2.0, G.staticAABBs, [], []); pc.x = pRes.x; pc.z = pRes.z; pc.rotY = Math.atan2(dx, dz); pc.mesh.position.set(pc.x, 0, pc.z); pc.mesh.rotation.y = pc.rotY; }
        if (pc.mesh.userData.sirens) { const flip = Math.floor(frame / 9) % 2 === 0; pc.mesh.userData.sirens[0].visible = flip; pc.mesh.userData.sirens[1].visible = !flip; }
        if (dist < 16 && G.player.wanted > 0 && G.policeHitCooldown === 0 && !G.player.jailed) {
          G.policeHitCooldown = 65;
          playSFX("shoot");
          damagePlayer(8 + G.player.wanted * 3, "SWAT Tactical Fire");
        }
        if (dist < 5.5 && Math.abs(G.player.speed) < 0.35 && G.player.y < 3 && !G.player.jailed && !G.player.isVIP) sendPlayerToJail("Caught by SWAT!");
      });

      // Traffic & Persistent Parked Vehicle Proximity
      G.nearTrafficCar = null; G.nearParkedCar = null;
      for (let pi = 0; pi < G.parkedMeshes.length; pi++) {
        const pm = G.parkedMeshes[pi];
        if (typeof pm.hp === "number" && pm.hp < 65 && pm.mesh && pm.mesh.visible) {
          const py = getExteriorGroundY(pm.data.x, pm.data.z);
          if (pm.fireTimer > 0) {
            pm.fireTimer--;
            if (frame % 3 === 0) spawnEngineHoodEffect(pm.data.x, py, pm.data.z, pm.data.rotY || 0, 3);
            if (pm.fireTimer === 0) { damageWorldVehicle(pm, "parked", 999, pm.data.x, py + 1, pm.data.z, { explosive: true }); break; }
          } else if (pm.hp <= 35 && frame % 5 === 0) spawnEngineHoodEffect(pm.data.x, py, pm.data.z, pm.data.rotY || 0, 2);
          else if (frame % 9 === 0) spawnEngineHoodEffect(pm.data.x, py, pm.data.z, pm.data.rotY || 0, 1);
        }
      }
      if (!G.player.inCar) {
        for (const pm of G.parkedMeshes) if (Math.hypot(G.player.x - pm.data.x, G.player.z - pm.data.z) < 8) { G.nearParkedCar = pm; break; }
      }
      // === GTA LIVING TRAFFIC BUBBLE (Renders only nearby cars & seamlessly recycles distant traffic ahead!) ===
      const regRoads = getRegion().roadLines || [0];
      G.traffic.forEach(t => {
        if (t.beingHijacked) { t.curSpdF = 0; if (t.mesh) t.mesh.visible = true; return; }
        if (t.respawnCooldown > 0) {
          t.respawnCooldown--;
          if (t.mesh) t.mesh.visible = false;
          if (t.respawnCooldown === 0) {
            const horizR = Math.abs(t.vx) > 0.01;
            const nearLaneR = regRoads.reduce((best, r) => Math.abs(r - (horizR ? G.player.z : G.player.x)) < Math.abs(best - (horizR ? G.player.z : G.player.x)) ? r : best, regRoads[0]);
            const farOff = 210 + Math.random() * 80;
            if (horizR) { t.x = Math.max(-490, Math.min(490, G.player.x + (Math.random() < 0.5 ? 1 : -1) * farOff)); t.z = nearLaneR + 3.4; }
            else { t.x = nearLaneR + 3.4; t.z = Math.max(-490, Math.min(490, G.player.z + (Math.random() < 0.5 ? 1 : -1) * farOff)); }
            t.hp = 100; t.fireTimer = 0; t.kTimer = 0; t.curSpdF = 1.0;
            if (t.mesh) { t.mesh.position.set(t.x, 0.17, t.z); t.mesh.rotation.set(0, Math.atan2(t.vx, t.vz), 0); }
          }
          return;
        }
        // Shot/Damaged Traffic Car Smoke, Fire & Explosion Ticker!
        if (typeof t.hp === "number" && t.hp < 65 && t.mesh && t.mesh.visible) {
          const rotT = t.mesh.rotation.y || Math.atan2(t.vx, t.vz);
          if (t.fireTimer > 0) {
            t.fireTimer--;
            if (frame % 3 === 0) spawnEngineHoodEffect(t.x, t.y || 0.17, t.z, rotT, 3);
            if (t.fireTimer === 0) { damageWorldVehicle(t, "traffic", 999, t.x, 1.0, t.z, { explosive: true }); return; }
          } else if (t.hp <= 35) {
            if (frame % 5 === 0) spawnEngineHoodEffect(t.x, t.y || 0.17, t.z, rotT, 2);
          } else {
            if (frame % 9 === 0) spawnEngineHoodEffect(t.x, t.y || 0.17, t.z, rotT, 1);
          }
        }
        if (t.kTimer > 0) {
          t.kTimer--;
          // Grounded Skid -> Shocked Pause on Footpath -> Smoothly Steer Back & Drive Off!
          t.x += t.kVx; t.z += t.kVz;
          t.kVx *= 0.85; t.kVz *= 0.85;
          t.kSpin *= 0.86; t.kRoll *= 0.82;
          // Keep pushed car outside solid buildings!
          for (let bi = 0; bi < G.staticAABBs.length; bi++) {
            const b = G.staticAABBs[bi];
            const res = PHYS.resolveCircleAABB(t.x, t.z, 2.2, b.minX, b.maxX, b.minZ, b.maxZ);
            if (res) { t.x = res.x; t.z = res.z; t.kVx *= -0.3; t.kVz *= -0.3; break; }
          }
          const gyT = getExteriorGroundY(t.x, t.z);
          t.y = gyT;
          t.mesh.visible = true;
          t.mesh.position.set(t.x, gyT, t.z);
          t.mesh.rotation.y += t.kSpin;
          t.mesh.rotation.z = t.kRoll;
          if (Math.hypot(t.kVx, t.kVz) > 0.08 && frame % 3 === 0) spawnDriftSmoke(t.x, t.z);
          if (t.kTimer < 38) {
            // Smoothly steer back toward original lane heading before pulling away!
            const targetYaw = Math.atan2(t.vx, t.vz);
            t.mesh.rotation.y = lerpShortAngle(t.mesh.rotation.y, targetYaw, 0.14);
            t.curSpdF = 0.25;
          }
          if (t.kTimer === 0) {
            t.mesh.rotation.z = 0;
            t.mesh.rotation.y = Math.atan2(t.vx, t.vz);
            t.curSpdF = 0.20; // Accelerates smoothly back into traffic!
          }
          return;
        }

        const tSpdLen = Math.hypot(t.vx, t.vz) || 0.001;
        const tDirX = t.vx / tSpdLen, tDirZ = t.vz / tSpdLen;
        let blockedAhead = false;
        let hardStop = false;

        // 1) Brake smoothly for walking player in front!
        if (!G.player.inCar && !G.player.ridingDriver && !G.inInterior && !isPlayerAntSized() && G.player.y < 2.2) {
          const pdx = G.player.x - t.x, pdz = G.player.z - t.z;
          const fwdD = pdx * tDirX + pdz * tDirZ;
          const latD = Math.abs(pdx * (-tDirZ) + pdz * tDirX);
          if (fwdD > 1.5 && fwdD < 15.5 && latD < 3.3) {
            blockedAhead = true;
            if (fwdD < 5.5) hardStop = true;
            if (fwdD < 3.2 && (t.curSpdF === undefined ? 1 : t.curSpdF) > 0.62) {
              damagePlayer(18, "Hit by Oncoming Traffic");
            }
          }
        }

        // 2) Brake smoothly for player's DRIVEN CAR stopped/slow in front!
        const pDrvTiny = !!(G.player.inCar && G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5);
        if (!blockedAhead && G.player.inCar && !pDrvTiny && !G.inInterior && G.player.y < 2.5) {
          const cdx = G.player.x - t.x, cdz = G.player.z - t.z;
          const fwdD = cdx * tDirX + cdz * tDirZ;
          const latD = Math.abs(cdx * (-tDirZ) + cdz * tDirX);
          if (fwdD > 2.0 && fwdD < 16.0 && latD < 3.5) {
            blockedAhead = true;
            if (fwdD < 8.5) hardStop = true;
          }
        }

        // 3) QUEUE BEHIND ANY OTHER TRAFFIC CAR AHEAD (ZERO CAR-ON-CAR STACKING OR CLIPPING!)
        for (let oi = 0; oi < G.traffic.length; oi++) {
          const ot = G.traffic[oi];
          if (ot === t) continue;
          const odx = ot.x - t.x, odz = ot.z - t.z;
          const fwdD = odx * tDirX + odz * tDirZ;
          const latD = Math.abs(odx * (-tDirZ) + odz * tDirX);
          if (fwdD > 0.1 && fwdD < 15.0 && latD < 3.2) {
            blockedAhead = true;
            if (fwdD < 8.6) hardStop = true;
            // Hard anti-overlap separation: if trailing car got within 7.2m, push it cleanly back behind bumper!
            if (fwdD < 7.2) {
              const pushBack = 7.2 - fwdD;
              t.x -= tDirX * pushBack;
              t.z -= tDirZ * pushBack;
              t.curSpdF = 0;
            }
          }
        }

        // 4) Queue behind City Buses & Parked Cars in the same lane!
        if (!blockedAhead) {
          for (let bi = 0; bi < G.cityBuses.length; bi++) {
            const cb = G.cityBuses[bi];
            const bdx = cb.x - t.x, bdz = cb.z - t.z;
            const fwdD = bdx * tDirX + bdz * tDirZ;
            const latD = Math.abs(bdx * (-tDirZ) + bdz * tDirX);
            if (fwdD > 1.0 && fwdD < 18.0 && latD < 3.8) { blockedAhead = true; if (fwdD < 10.5) hardStop = true; break; }
          }
        }
        if (!blockedAhead) {
          for (let pi = 0; pi < G.parkedMeshes.length; pi++) {
            const pm = G.parkedMeshes[pi];
            if ((pm.tinyScale || 1) < 0.5) continue;
            const pdx = pm.data.x - t.x, pdz = pm.data.z - t.z;
            const fwdD = pdx * tDirX + pdz * tDirZ;
            const latD = Math.abs(pdx * (-tDirZ) + pdz * tDirX);
            if (fwdD > 1.0 && fwdD < 14.0 && latD < 3.2) { blockedAhead = true; if (fwdD < 8.0) hardStop = true; break; }
          }
        }

        if (t.curSpdF === undefined) t.curSpdF = 1.0;
        if (hardStop) {
          t.curSpdF = 0;
          t.stopWait = (t.stopWait || 0) + 1;
          if (t.stopWait === 60) playSFX("horn");
        } else if (blockedAhead) {
          t.curSpdF = Math.max(0, t.curSpdF - 0.16);
          t.stopWait = (t.stopWait || 0) + 1;
          if (t.stopWait === 60) playSFX("horn");
        } else {
          t.curSpdF = Math.min(1.0, t.curSpdF + 0.045);
          t.stopWait = 0;
        }

        const tSpdSc = ((t.tinyScale && t.tinyScale < 0.5) ? 0.35 : 1.0) * t.curSpdF;
        t.x += t.vx * tSpdSc; t.z += t.vz * tSpdSc;
        if (t.x > 520) t.x = -520; if (t.z > 520) t.z = -520;
        let td = Math.hypot(G.player.x - t.x, G.player.z - t.z);
        if (entityBubbleOn && td > entDist + 85 && frame % 12 === 0) {
          const horiz = Math.abs(t.vx) > 0.01;
          const nearLane = regRoads.reduce((best, r) => Math.abs(r - (horiz ? G.player.z : G.player.x)) < Math.abs(best - (horiz ? G.player.z : G.player.x)) ? r : best, regRoads[0]);
          const aheadOff = 150 + Math.random() * 65;
          if (horiz) { t.x = Math.max(-490, Math.min(490, G.player.x + (Math.random() < 0.7 ? fwdVecX : -1) * aheadOff)); t.z = nearLane + 3.4; }
          else { t.x = nearLane + 3.4; t.z = Math.max(-490, Math.min(490, G.player.z + (Math.random() < 0.7 ? fwdVecZ : -1) * aheadOff)); }
          td = Math.hypot(G.player.x - t.x, G.player.z - t.z);
        }
        const vis = !entityBubbleOn || td < entDist;
        t.mesh.visible = vis;
        if (vis) {
          t.mesh.position.set(t.x, 0.17, t.z);
          if (t.mesh.userData && t.mesh.userData.brakeGlows) {
            t.mesh.userData.brakeGlows.forEach(bg => { bg.visible = blockedAhead || G.isNightCached; });
          }
          if (t.mesh.userData && t.mesh.userData.wheels && tSpdSc > 0.02) {
            t.mesh.userData.wheels.forEach(w => { w.rotation.x += tSpdLen * tSpdSc * 0.72; });
          }
          if (!G.player.inCar && !G.nearParkedCar && td < 9) G.nearTrafficCar = t;
        }
      });

      G.fallingProps.forEach(fp => {
        fp.life--;
        if (!fp.settled) {
          fp.x += fp.vx; fp.z += fp.vz;
          fp.y += fp.vy; fp.vy -= 0.022;
          const gy = getExteriorGroundY(fp.x, fp.z);
          if (fp.y < gy + 0.18) { fp.y = gy + 0.18; fp.vy = Math.abs(fp.vy) > 0.08 ? -fp.vy * 0.30 : 0; fp.vx *= 0.78; fp.vz *= 0.78; }
          if (fp.isDebris) {
            fp.tilt += fp.tiltVel;
            fp.fallYaw += fp.tiltVel * 0.7;
            if (fp.y <= gy + 0.22 && Math.abs(fp.vy) < 0.04 && Math.hypot(fp.vx, fp.vz) < 0.025) {
              fp.settled = true;
              fp.mesh.rotation.set(0.08, fp.fallYaw, 0.06);
            } else {
              fp.mesh.rotation.set(fp.tilt, fp.fallYaw, fp.tilt * 0.5);
            }
            fp.mesh.position.set(fp.x, fp.y, fp.z);
          } else {
            fp.tiltVel += 0.008;
            fp.tilt += fp.tiltVel;
            if (fp.tilt >= Math.PI / 2) {
              fp.tilt = Math.PI / 2;
              if (Math.abs(fp.tiltVel) > 0.05) { fp.tiltVel = -fp.tiltVel * 0.25; spawnImpactSparks(fp.x + Math.sin(fp.fallYaw) * 6.5, gy + 0.3, fp.z + Math.cos(fp.fallYaw) * 6.5); }
              else { fp.tiltVel = 0; fp.settled = true; }
            }
            fp.mesh.position.set(fp.x, fp.y, fp.z);
            fp.mesh.rotation.set(fp.tilt, fp.fallYaw, 0);
          }
        }
        if (fp.life <= 0) G.exteriorGroup.remove(fp.mesh);
      });
      G.fallingProps = G.fallingProps.filter(fp => fp.life > 0);

      G.burningWrecks.forEach(bw => {
        bw.timer--;
        if (!bw.exploded) {
          if (frame % 3 === 0) spawnEngineHoodEffect(bw.x, bw.y, bw.z, bw.rotY, 3);
          if (bw.timer <= 0) {
            bw.exploded = true;
            G.exteriorGroup.remove(bw.mesh);
            triggerCarExplosion(bw.x, bw.y, bw.z, false);
          }
        }
      });
      G.burningWrecks = G.burningWrecks.filter(bw => !bw.exploded);

      // === GTA LIVING PEDESTRIAN BUBBLE (Renders & animates nearby people, recycles distant walkers ahead!) ===
      G.npcs.forEach(n => {
        if (n.morphFaint > 0) {
          n.morphFaint--;
          n.mesh.visible = true;
          if (n.morphFaint > 35) {
            // NPC wobbles and faints onto the road!
            const fFall = Math.min(1, (82 - n.morphFaint) / 28);
            n.mesh.rotation.set(fFall * 0.25, n.mesh.rotation.y, fFall * (Math.PI / 2));
          } else if (n.morphFaint === 35) {
            // Swap NPC 3D mesh cleanly into Detailed Animal (or back to Human)!
            G.regionContentGroup.remove(n.mesh);
            n.animalForm = n.pendingMorph || "";
            if (n.animalForm) {
              const nsInfo = BIO.getSerum(n.animalForm);
              n.mesh = BIO.createDetailedAnimalMesh(n.animalForm, n.displayLabel !== undefined ? n.displayLabel : n.name, false, {
                outfitColor: n.color || "#38bdf8", gender: n.gender || "male", glasses: n.glasses || "none", custom: n.custom || null
              });
              if (nsInfo && nsInfo.immobile) {
                n.static = true; n.vx = 0; n.vz = 0;
              } else {
                n.static = false;
                const spBase = (nsInfo && nsInfo.speedMult) ? Math.max(0.05, Math.min(0.16, 0.12 * nsInfo.speedMult)) : 0.12;
                n.vx = (Math.random() > 0.5 ? 1 : -1) * spBase;
                n.vz = (Math.random() > 0.5 ? 1 : -1) * spBase * 0.7;
              }
            } else {
              // Restore the EXACT SAME original citizen (exact gender, outfit/hoodie/dress, hair, shoes, glasses, label & static/walker state)!
              n.mesh = W3D.createDudeCharacter(
                n.color || "#38bdf8",
                n.displayLabel !== undefined ? n.displayLabel : n.name,
                false,
                n.glasses || "none",
                n.gender || "male",
                n.custom || null
              );
              n.static = !!n.origStatic;
              if (n.static) { n.vx = 0; n.vz = 0; }
              else if (Math.hypot(n.vx, n.vz) < 0.05) {
                const angR = Math.random() * Math.PI * 2;
                n.vx = Math.cos(angR) * 0.12; n.vz = Math.sin(angR) * 0.12;
              }
            }
            const ngY = getExteriorGroundY(n.x, n.z);
            n.y = ngY;
            n.carriedByPlayer = false;
            n.mesh.position.set(n.x, ngY, n.z);
            G.regionContentGroup.add(n.mesh);
            spawnBioMistBurst(n.x, 0.2, n.z, n.morphColor || 0x4ade80, 12, false);
          } else {
            // Newly transformed Animal NPC rises back up!
            const fRise = n.morphFaint / 35;
            n.mesh.rotation.set(fRise * 0.2, n.mesh.rotation.y, fRise * (Math.PI / 2));
            if (n.morphFaint === 0) { n.mesh.rotation.order = "XYZ"; n.mesh.rotation.set(0, n.mesh.rotation.y, 0); n.mesh.position.y = getExteriorGroundY(n.x, n.z); }
          }
          return;
        }
        if (n.koTimer > 0) {
          n.koTimer--;
          n.x += (n.slideVx || 0); n.z += (n.slideVz || 0);
          n.slideVx = (n.slideVx || 0) * 0.80;
          n.slideVz = (n.slideVz || 0) * 0.80;
          const kgy = getExteriorGroundY(n.x, n.z);
          n.koFallProgress = Math.min(1, (n.koFallProgress || 0) + (n.headPopped ? 0.24 : 0.16));
          n.y = kgy + 0.24 * n.koFallProgress;
          n.mesh.visible = true;
          let twitchZ = 0;
          if (n.twitchTimer > 0) {
            n.twitchTimer--;
            twitchZ = Math.sin(n.twitchTimer * 1.45) * 0.26 * (n.twitchTimer / 26);
            const pts = n.mesh.userData && n.mesh.userData.parts;
            if (pts) {
              const tw = Math.sin(n.twitchTimer * 1.6) * 0.65;
              if (pts.leftArm) pts.leftArm.rotation.x = -1.2 + tw;
              if (pts.rightArm) pts.rightArm.rotation.x = -1.2 - tw;
              if (pts.leftLeg) pts.leftLeg.rotation.x = tw * 0.5;
              if (pts.rightLeg) pts.rightLeg.rotation.x = -tw * 0.5;
            }
          }
          n.mesh.position.set(n.x, n.y, n.z);
          n.mesh.rotation.order = "YXZ";
          n.mesh.rotation.set(n.koFallProgress * (Math.PI / 2), n.fallYaw || 0, twitchZ);
          if (n.koTimer === 0) {
            n.hp = 100; n.hostile = false; n.punchAnim = 0; n.twitchTimer = 0;
            if (n.headPopped && n.mesh.userData && n.mesh.userData.parts && n.mesh.userData.parts.headGroup) {
              n.mesh.userData.parts.headGroup.visible = true;
              n.headPopped = false;
            }
            n.mesh.rotation.order = "XYZ"; n.mesh.rotation.set(0, 0, 0);
            n.y = kgy; n.mesh.position.y = kgy;
          }
          return;
        }
        if (n.staggerTimer > 0) {
          n.staggerTimer--;
          n.x += (n.slideVx || 0); n.z += (n.slideVz || 0);
          n.slideVx = (n.slideVx || 0) * 0.78;
          n.slideVz = (n.slideVz || 0) * 0.78;
          const sgy = getExteriorGroundY(n.x, n.z);
          n.y = sgy;
          n.mesh.visible = true;
          n.mesh.position.set(n.x, sgy, n.z);
          n.mesh.rotation.order = "YXZ";
          n.mesh.rotation.set(-0.34 * (n.staggerTimer / 22), n.fallYaw || n.mesh.rotation.y, 0);
          if (n.staggerTimer === 0) { n.mesh.rotation.order = "XYZ"; n.mesh.rotation.x = 0; }
          return;
        }
        let nd = Math.hypot(G.player.x - n.x, G.player.z - n.z);
        if (!n.static && entityBubbleOn && nd > entDist + 65 && frame % 16 === 0) {
          // Silently recycle distant citizen ahead of player so nearby streets ALWAYS feel alive!
          const ang = Math.atan2(fwdVecZ, fwdVecX) + (Math.random() - 0.5) * 2.2;
          const rDist = 115 + Math.random() * 65;
          n.x = Math.max(-480, Math.min(480, G.player.x + Math.cos(ang) * rDist));
          n.z = Math.max(-480, Math.min(480, G.player.z + Math.sin(ang) * rDist));
          nd = Math.hypot(G.player.x - n.x, G.player.z - n.z);
        }
        const nVis = !entityBubbleOn || nd < (entDist - 25);
        n.mesh.visible = nVis;
        if (!nVis) return;

        const isDrvTinyCar = !!(G.player.inCar && G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5);
        if (G.player.inCar && Math.abs(G.player.speed) > 0.28) {
          if (isDrvTinyCar && n.animalForm !== "ant_man") {
            // Tiny Ant-Sized car gently bounces off a normal citizen's shoe — ZERO death, ZERO wanted stars, ZERO HP loss!
            if (nd < 0.85) {
              const bx = (G.player.x - n.x) / (nd || 0.1), bz = (G.player.z - n.z) / (nd || 0.1);
              G.player.x = n.x + bx * 0.90; G.player.z = n.z + bz * 0.90;
              G.player.speed *= -0.25;
            }
          } else if (nd < (isDrvTinyCar ? 0.95 : 3.4)) {
            damageNpcGrounded(n, 100, "car", G.player.x, G.player.z, Math.abs(G.player.speed));
            return;
          }
        }
        if (n.carriedByPlayer) return;
        if (!n.static) {
          const nsInfo = n.animalForm ? BIO.getSerum(n.animalForm) : null;
          if (nsInfo && nsInfo.immobile) {
            n.static = true; n.vx = 0; n.vz = 0;
            n.mesh.position.set(n.x, getExteriorGroundY(n.x, n.z), n.z);
            BIO.animateAnimalMesh(n.mesh, 0, false, false, frame);
          } else {
            // Check if player is currently pointing a Gun at this citizen -> HANDS UP SURRENDER!
            const pHasGunOut = isHoldingAimableGun();
            let aimedAtMe = false;
            if (pHasGunOut && !n.animalForm && !(n.fleeTimer > 0) && nd < (G.player.scopeActive ? 34 : 24)) {
              const pUseCam = (G.player.scopeActive || G.player.camMode === 1);
              const aimYaw = pUseCam ? G.player.camYaw : (G.player.rotY + Math.PI);
              const aDirX = -Math.sin(aimYaw), aDirZ = -Math.cos(aimYaw);
              const cDirX = -Math.sin(G.player.camYaw), cDirZ = -Math.cos(G.player.camYaw);
              const dToN = Math.max(0.01, nd);
              const nxP = (n.x - G.player.x) / dToN, nzP = (n.z - G.player.z) / dToN;
              const aimDot = Math.max(nxP * aDirX + nzP * aDirZ, nxP * cDirX + nzP * cDirZ);
              if (aimDot > 0.72 || nd < 5.0) {
                aimedAtMe = true;
                n.hostile = false; // Drops fists & surrenders if you pull a gun!
              }
            }

            if (n.fleeTimer > 0) {
              // === v41.0 PANIC FLEE SPRINT AWAY FROM GUNSHOTS! ===
              n.fleeTimer--;
              const fx = n.x - (n.fleeFromX !== undefined ? n.fleeFromX : G.player.x);
              const fz = n.z - (n.fleeFromZ !== undefined ? n.fleeFromZ : G.player.z);
              const fLen = Math.hypot(fx, fz) || 0.01;
              const fleeSpd = (typeof n.hp === "number" && n.hp < 50) ? 0.21 : 0.27;
              n.vx = (fx / fLen) * fleeSpd;
              n.vz = (fz / fLen) * fleeSpd;
              n.x += n.vx; n.z += n.vz;
              for (let bi = 0; bi < G.staticAABBs.length; bi++) {
                const b = G.staticAABBs[bi];
                const res = PHYS.resolveCircleAABB(n.x, n.z, 0.72, b.minX, b.maxX, b.minZ, b.maxZ);
                if (res) { n.x = res.x; n.z = res.z; n.x += res.nz * 0.22; n.z -= res.nx * 0.22; break; }
              }
              const nyBase = getExteriorGroundY(n.x, n.z);
              n.y = nyBase;
              n.mesh.position.set(n.x, nyBase, n.z);
              n.mesh.rotation.y = Math.atan2(n.vx, n.vz);
              if (n.animalForm) {
                const isNpcEagle = (n.animalForm === "eagle");
                n.mesh.position.y = isNpcEagle ? (nyBase + 5.5) : nyBase;
                BIO.animateAnimalMesh(n.mesh, frame * 0.30, true, isNpcEagle, frame);
              } else {
                const p = n.mesh.userData.parts;
                if (p) {
                  const ph = frame * 0.32 + (n.x * 0.12);
                  const sw = Math.sin(ph) * 0.85;
                  p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw;
                  // Panicked fleeing arm wave above shoulders!
                  if (p.leftArm) p.leftArm.rotation.x = -2.25 + Math.sin(ph) * 0.35;
                  if (p.rightArm) p.rightArm.rotation.x = -2.25 - Math.sin(ph) * 0.35;
                  if (p.upperBody) { p.upperBody.rotation.set(0.22, Math.sin(ph) * 0.15, 0); p.upperBody.position.y = 1.18 + Math.abs(Math.sin(ph)) * 0.08; }
                }
              }
            } else if (aimedAtMe) {
              // === v41.0 SCARED HANDS-UP SURRENDER WHEN GUN POINTED AT CITIZEN! ===
              n.handsUp = true;
              const nyBase = getExteriorGroundY(n.x, n.z);
              n.y = nyBase;
              n.mesh.position.set(n.x, nyBase, n.z);
              n.mesh.rotation.y = Math.atan2(G.player.x - n.x, G.player.z - n.z);
              const p = n.mesh.userData.parts;
              if (p) {
                const shiver = Math.sin(frame * 0.55 + n.x) * 0.06;
                p.leftLeg.rotation.x *= 0.8; p.rightLeg.rotation.x *= 0.8;
                if (p.leftArm) { p.leftArm.rotation.x += (-2.88 - p.leftArm.rotation.x) * 0.25; p.leftArm.rotation.z = 0.26 + shiver; }
                if (p.rightArm) { p.rightArm.rotation.x += (-2.88 - p.rightArm.rotation.x) * 0.25; p.rightArm.rotation.z = -0.26 - shiver; }
                if (p.upperBody) { p.upperBody.rotation.set(-0.08, shiver * 0.7, 0); p.upperBody.position.y = 1.18; }
              }
            } else if (n.hostile && !G.player.isDead && !G.inInterior && !G.player.inCar) {
              const toPx = G.player.x - n.x, toPz = G.player.z - n.z;
              const pDist = Math.hypot(toPx, toPz) || 0.01;
              if (pDist > 52) {
                n.hostile = false;
              } else {
                const hurtSlow = (typeof n.hp === "number" && n.hp < 50) ? 0.72 : 1.0;
                const chaseSpd = 0.23 * hurtSlow;
                if (n.attackCooldown > 0) n.attackCooldown--;
                if (n.punchAnim > 0) n.punchAnim--;
                if (pDist > 2.35) {
                  n.vx = (toPx / pDist) * chaseSpd;
                  n.vz = (toPz / pDist) * chaseSpd;
                  n.x += n.vx; n.z += n.vz;
                } else if (n.attackCooldown === 0) {
                  n.attackCooldown = 44;
                  n.punchAnim = 18;
                  n.punchSide = 1 - (n.punchSide || 0);
                  playSFX("crash");
                  damagePlayer(11, `${n.name} Beat You Up`);
                }
                for (let bi = 0; bi < G.staticAABBs.length; bi++) {
                  const b = G.staticAABBs[bi];
                  const res = PHYS.resolveCircleAABB(n.x, n.z, 0.72, b.minX, b.maxX, b.minZ, b.maxZ);
                  if (res) { n.x = res.x; n.z = res.z; break; }
                }
                const nyBase = getExteriorGroundY(n.x, n.z);
                n.y = nyBase;
                n.mesh.position.set(n.x, nyBase, n.z);
                n.mesh.rotation.y = Math.atan2(toPx, toPz);
                const p = n.mesh.userData.parts;
                if (p && !n.animalForm) {
                  const injuredHunch = (typeof n.hp === "number" && n.hp < 50) ? 0.24 : 0.08;
                  if (n.punchAnim > 0) {
                    const pf = Math.sin((n.punchAnim / 18) * Math.PI);
                    if (p.leftArm) p.leftArm.rotation.x = n.punchSide === 1 ? (-1.75 * pf) : -0.85;
                    if (p.rightArm) p.rightArm.rotation.x = n.punchSide === 1 ? -0.85 : (-1.75 * pf);
                    if (p.upperBody) p.upperBody.rotation.set(injuredHunch + 0.14, (n.punchSide === 1 ? 0.35 : -0.35) * pf, 0);
                  } else if (pDist > 2.35) {
                    const ph = frame * 0.24 + (n.x * 0.1);
                    const sw = Math.sin(ph) * 0.72;
                    p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw;
                    if (p.leftArm) p.leftArm.rotation.x = -0.95 - sw * 0.35;
                    if (p.rightArm) p.rightArm.rotation.x = -0.95 + sw * 0.35;
                    if (p.upperBody) { p.upperBody.rotation.set(injuredHunch + 0.12, Math.sin(ph) * 0.12, 0); p.upperBody.position.y = 1.18 + Math.abs(Math.sin(ph)) * 0.06; }
                  } else {
                    p.leftLeg.rotation.x = -0.18; p.rightLeg.rotation.x = 0.18;
                    if (p.leftArm) p.leftArm.rotation.x = -1.15;
                    if (p.rightArm) p.rightArm.rotation.x = -1.15;
                    if (p.upperBody) p.upperBody.rotation.set(injuredHunch, Math.sin(frame * 0.15) * 0.1, 0);
                  }
                } else if (n.animalForm) {
                  BIO.animateAnimalMesh(n.mesh, frame * 0.24, pDist > 2.35, false, frame);
                }
              }
            } else {
              if (n.hostile && (G.player.isDead || nd > 52)) n.hostile = false;
              const spdCap = (nsInfo && nsInfo.speedMult) ? Math.min(0.16, 0.13 * nsInfo.speedMult) : 0.14;
              n.x += n.vx; n.z += n.vz; if (Math.random() < 0.01) { n.vx = (Math.random() - 0.5) * spdCap; n.vz = (Math.random() - 0.5) * spdCap; }
              for (let bi = 0; bi < G.staticAABBs.length; bi++) {
                const b = G.staticAABBs[bi];
                const res = PHYS.resolveCircleAABB(n.x, n.z, 0.72, b.minX, b.maxX, b.minZ, b.maxZ);
                if (res) { n.x = res.x; n.z = res.z; n.vx = -n.vx; n.vz = -n.vz; break; }
              }
              const nyBase = getExteriorGroundY(n.x, n.z);
              n.y = nyBase;
              n.mesh.position.set(n.x, nyBase, n.z); n.mesh.rotation.y = Math.atan2(n.vx, n.vz);
              if (n.animalForm) {
                const isNpcEagle = (n.animalForm === "eagle");
                n.mesh.position.y = isNpcEagle ? (nyBase + 4.5 + Math.sin(frame * 0.06 + n.x) * 1.4) : nyBase;
                BIO.animateAnimalMesh(n.mesh, frame * 0.16, true, isNpcEagle, frame);
              } else {
                const p = n.mesh.userData.parts;
                if (p) {
                  const ph = frame * 0.13 + (n.x * 0.2);
                  const sw = Math.sin(ph) * 0.56;
                  p.leftLeg.rotation.x = sw; p.rightLeg.rotation.x = -sw;
                  if (p.leftArm) { p.leftArm.rotation.x = -sw * 0.85; p.leftArm.rotation.z *= 0.82; }
                  if (p.rightArm) { p.rightArm.rotation.x = sw * 0.85; p.rightArm.rotation.z *= 0.82; }
                  if (p.upperBody) { p.upperBody.rotation.set(0, Math.sin(ph) * 0.09, 0); p.upperBody.position.y = 1.18 + Math.abs(Math.sin(ph)) * 0.05; }
                }
              }
            }
          }
        } else if (n.animalForm) {
          n.mesh.position.y = getExteriorGroundY(n.x, n.z);
          BIO.animateAnimalMesh(n.mesh, 0, false, false, frame);
        } else if (isHoldingAimableGun() && nd < 22) {
          const aimYawS = (G.player.scopeActive || G.player.camMode === 1) ? G.player.camYaw : (G.player.rotY + Math.PI);
          const adx = -Math.sin(aimYawS), adz = -Math.cos(aimYawS);
          const dotS = ((n.x - G.player.x) * adx + (n.z - G.player.z) * adz) / Math.max(0.1, nd);
          const p = n.mesh.userData && n.mesh.userData.parts;
          if (p) {
            if (dotS > 0.72 || nd < 5.0) {
              n.mesh.rotation.y = Math.atan2(G.player.x - n.x, G.player.z - n.z);
              const sh = Math.sin(frame * 0.55) * 0.06;
              if (p.leftArm) { p.leftArm.rotation.x += (-2.88 - p.leftArm.rotation.x) * 0.25; p.leftArm.rotation.z = 0.25 + sh; }
              if (p.rightArm) { p.rightArm.rotation.x += (-2.88 - p.rightArm.rotation.x) * 0.25; p.rightArm.rotation.z = -0.25 - sh; }
            } else {
              if (p.leftArm) { p.leftArm.rotation.x *= 0.85; p.leftArm.rotation.z *= 0.85; }
              if (p.rightArm) { p.rightArm.rotation.x *= 0.85; p.rightArm.rotation.z *= 0.85; }
            }
          }
        }
      });

      G.treasures.forEach(tr => {
        if (tr.found) return;
        const trd = Math.hypot(G.player.x - tr.x, G.player.z - tr.z);
        tr.mesh.visible = (!entityBubbleOn || trd < entDist);
        if (!tr.mesh.visible) return;
        tr.mesh.rotation.y += 0.04;
        if (trd < 5.5) { tr.found = true; tr.mesh.visible = false; G.player.money += tr.reward; playSFX("cash"); syncPlayerToWorld(); updateHUD(); toast(`Diamond Treasure! +$${tr.reward.toLocaleString()}`); }
      });
      G.fountains.forEach(f => {
        const fd = Math.hypot(G.player.x - f.position.x, G.player.z - f.position.z);
        f.visible = (!entityBubbleOn || fd < farAttrDist);
        if (f.visible && f.userData.spire) f.userData.spire.rotation.y += 0.03;
      });

      // === SMART DISTANCE-CULLED LIVE ANIMATIONS (ZERO GPU COST WHEN OUT OF VIEW!) ===
      Object.values(G.buildingMeshes).forEach(bm => {
        if (bm.visible && bm.userData) {
          if (bm.userData.radar) bm.userData.radar.rotation.y += 0.045;
          if (bm.userData.roofCar) bm.userData.roofCar.rotation.y += 0.016;
        }
      });

      if (G.parkObj) {
        const pd = Math.hypot(G.player.x - G.parkObj.position.x, G.player.z - G.parkObj.position.z);
        G.parkObj.visible = (!entityBubbleOn || pd < farAttrDist + 50);
        if (G.parkObj.visible && G.parkObj.userData.wheelRotor) {
          G.parkObj.userData.wheelRotor.rotation.z += 0.008;
          const rot = G.parkObj.userData.wheelRotor.rotation.z;
          G.parkObj.userData.gondolas.forEach(g => { g.rotation.z = -rot; });
        }
      }

      if (G.zooObj) {
        const zd = Math.hypot(G.player.x - G.zooObj.position.x, G.player.z - G.zooObj.position.z);
        G.zooObj.visible = (!entityBubbleOn || zd < farAttrDist);
        if (G.zooObj.visible && G.zooObj.userData.animals) {
          G.zooObj.userData.animals.forEach(a => {
            a.angle += a.speed;
            const nx = a.cx + Math.cos(a.angle) * a.rad;
            const nz = a.cz + Math.sin(a.angle) * a.rad;
            const dx = nx - a.mesh.position.x, dz = nz - a.mesh.position.z;
            a.mesh.position.x = nx; a.mesh.position.z = nz;
            a.mesh.position.y = 0.46 + Math.abs(Math.sin(a.angle * 8)) * 0.08;
            a.mesh.rotation.y = Math.atan2(dx, dz);
            if (BIO && BIO.animateAnimalMesh) BIO.animateAnimalMesh(a.mesh, a.angle * 16, true, false, frame);
          });
        }
      }

      if (G.turfObj && G.turfObj.group) {
        const tfd = Math.hypot(G.player.x - G.turfObj.bounds.cx, G.player.z - G.turfObj.bounds.cz);
        const tfVis = (!entityBubbleOn || tfd < farAttrDist);
        G.turfObj.group.visible = tfVis;
        if (G.soccerBall && G.soccerBall.mesh) G.soccerBall.mesh.visible = tfVis;
      }

      // Live City Transit Buses & Proximity (Culled cleanly beyond bubble!)
      G.nearCityBus = null;
      G.cityBuses.forEach(cb => {
        if (cb.beingHijacked) { cb.curSpdF = 0; if (cb.mesh) cb.mesh.visible = true; return; }
        if (cb.respawnCooldown > 0) {
          cb.respawnCooldown--;
          if (cb.mesh) cb.mesh.visible = false;
          if (cb.respawnCooldown === 0) {
            cb.hp = 180; cb.fireTimer = 0; cb.curSpdF = 1.0;
            cb.x = Math.abs(cb.vx) > 0.01 ? -400 : cb.x;
            cb.z = Math.abs(cb.vz) > 0.01 ? -400 : cb.z;
          }
          return;
        }
        const bSpd = Math.hypot(cb.vx, cb.vz) || 0.001;
        const bDx = cb.vx / bSpd, bDz = cb.vz / bSpd;
        let busBlocked = false;
        if (!G.inInterior && G.player.y < 2.5) {
          const pdx = G.player.x - cb.x, pdz = G.player.z - cb.z;
          const fwdD = pdx * bDx + pdz * bDz;
          const latD = Math.abs(pdx * (-bDz) + pdz * bDx);
          if (fwdD > 3.5 && fwdD < 19.0 && latD < 4.2) busBlocked = true;
        }
        if (!busBlocked) {
          for (let ti = 0; ti < G.traffic.length; ti++) {
            const t = G.traffic[ti];
            const tdx = t.x - cb.x, tdz = t.z - cb.z;
            const fwdD = tdx * bDx + tdz * bDz;
            const latD = Math.abs(tdx * (-bDz) + tdz * bDx);
            if (fwdD > 2.5 && fwdD < 17.5 && latD < 3.8) { busBlocked = true; break; }
          }
        }
        if (cb.curSpdF === undefined) cb.curSpdF = 1.0;
        cb.curSpdF = busBlocked ? Math.max(0, cb.curSpdF - 0.12) : Math.min(1.0, cb.curSpdF + 0.05);
        cb.x += cb.vx * cb.curSpdF; cb.z += cb.vz * cb.curSpdF;
        if (cb.x > 420) cb.x = -420; if (cb.x < -420) cb.x = 420;
        if (cb.z > 420) cb.z = -420; if (cb.z < -420) cb.z = 420;
        const cbd = Math.hypot(G.player.x - cb.x, G.player.z - cb.z);
        cb.mesh.visible = (!entityBubbleOn || cbd < entDist + 35);
        if (cb.mesh.visible) {
          cb.mesh.position.set(cb.x, 0.17, cb.z);
          if (cb.mesh.userData && cb.mesh.userData.wheels && cb.curSpdF > 0.05) cb.mesh.userData.wheels.forEach(w => w.rotation.x += 0.22 * cb.curSpdF);
          if (!G.player.inCar && cbd < 11) G.nearCityBus = cb;
        }
      });

      // GTA-Style Street-Parked Cars Proximity & Distance Culling
      G.nearStreetCar = null;
      for (const sc of G.streetCars) {
        if (sc.stolen) { sc.mesh.visible = false; continue; }
        if (typeof sc.hp === "number" && sc.hp < 65 && sc.mesh && sc.mesh.visible) {
          if (sc.fireTimer > 0) {
            sc.fireTimer--;
            if (frame % 3 === 0) spawnEngineHoodEffect(sc.x, sc.y || getExteriorGroundY(sc.x, sc.z), sc.z, sc.rotY || 0, 3);
            if (sc.fireTimer === 0) { damageWorldVehicle(sc, "street", 999, sc.x, 1.0, sc.z, { explosive: true }); continue; }
          } else if (sc.hp <= 35) {
            if (frame % 5 === 0) spawnEngineHoodEffect(sc.x, sc.y || getExteriorGroundY(sc.x, sc.z), sc.z, sc.rotY || 0, 2);
          } else if (frame % 9 === 0) {
            spawnEngineHoodEffect(sc.x, sc.y || getExteriorGroundY(sc.x, sc.z), sc.z, sc.rotY || 0, 1);
          }
        }
        if (sc.kTimer > 0) {
          sc.kTimer--;
          sc.x += sc.kVx; sc.z += sc.kVz;
          sc.kVx *= 0.84; sc.kVz *= 0.84; sc.kSpin *= 0.85; sc.kRoll *= 0.82;
          for (let bi = 0; bi < G.staticAABBs.length; bi++) {
            const b = G.staticAABBs[bi];
            const res = PHYS.resolveCircleAABB(sc.x, sc.z, 2.2, b.minX, b.maxX, b.minZ, b.maxZ);
            if (res) { sc.x = res.x; sc.z = res.z; sc.kVx *= -0.3; sc.kVz *= -0.3; break; }
          }
          const sgy = getExteriorGroundY(sc.x, sc.z);
          sc.y = sgy;
          sc.mesh.position.set(sc.x, sgy, sc.z);
          sc.mesh.rotation.y += sc.kSpin; sc.rotY = sc.mesh.rotation.y;
          sc.mesh.rotation.z = sc.kRoll;
          if (sc.kTimer === 0) sc.mesh.rotation.z = 0;
        }
        const scd = Math.hypot(G.player.x - sc.x, G.player.z - sc.z);
        sc.mesh.visible = (!entityBubbleOn || scd < entDist);
        if (!G.player.inCar && !G.nearParkedCar && !G.nearStreetCar && scd < 8.5) G.nearStreetCar = sc;
      }

      // Bus Stop Proximity & Distance Culling
      G.nearBusStop = null;
      for (const bs of G.busStops) {
        const bsd = Math.hypot(G.player.x - bs.x, G.player.z - bs.z);
        if (bs.mesh) bs.mesh.visible = (!entityBubbleOn || bsd < entDist + 20);
        if (!G.nearBusStop && bsd < 9.0) G.nearBusStop = bs;
      }

      // Live Taxi Career & Turn-by-Turn GPS Direction HUD!
      updateTaxiJobAndGPS(frame);
      updateNavGPS(frame);

      // Interactive 3D Football Turf Physics & GOAL Scoring!
      if (G.soccerBall && G.turfObj) {
        const sb = G.soccerBall, tb = G.turfObj.bounds;
        if (sb.goalCooldown > 0) sb.goalCooldown--;
        const bdx = sb.x - G.player.x, bdz = sb.z - G.player.z, bdist = Math.hypot(bdx, bdz);
        if (!G.player.inCar && bdist < 2.25) {
          const len = Math.max(0.15, bdist);
          const kickPow = (nosActive || G.player.sprintLock) ? 0.92 : 0.56;
          sb.vx = (bdx / len) * kickPow;
          sb.vz = (bdz / len) * kickPow;
          sb.vy = Math.max(sb.vy, 0.16);
          if (MP && frame % 4 === 0) MP.broadcastTurfBall(sb, G.turfScore);
          if (frame % 10 === 0) playSFX("jump");
        }
        sb.x += sb.vx; sb.z += sb.vz;
        sb.vy -= 0.022; sb.y += sb.vy;
        if (sb.y < 1.25) { sb.y = 1.25; sb.vy = Math.abs(sb.vy) > 0.08 ? -sb.vy * 0.55 : 0; }
        sb.vx *= 0.965; sb.vz *= 0.965;

        // Check Goal Nets (West Goal = AWAY, East Goal = HOME!)
        const relX = sb.x - tb.cx, relZ = sb.z - tb.cz;
        if (sb.goalCooldown === 0 && Math.abs(relZ) < tb.goalHalfZ && Math.abs(relX) > tb.goalX - 0.5) {
          const isEast = relX > 0;
          if (isEast) G.turfScore.home++; else G.turfScore.away++;
          sb.goalCooldown = 90;
          G.player.money += 500;
          playSFX("cash");
          spawnCashFountain(sb.x, sb.z, 4);
          toast(`GOAL!! SCORE: HOME ${G.turfScore.home} - ${G.turfScore.away} AWAY (+$500 Bonus!)`);
          updateHUD();
          sb.x = tb.cx; sb.y = 2.2; sb.z = tb.cz; sb.vx = 0; sb.vy = 0; sb.vz = 0;
          if (MP) MP.broadcastTurfBall(sb, G.turfScore);
        } else {
          // Bounce off Turf Perimeter Walls cleanly!
          if (relX > tb.halfW)  { sb.x = tb.cx + tb.halfW;  sb.vx = -Math.abs(sb.vx) * 0.72; }
          if (relX < -tb.halfW) { sb.x = tb.cx - tb.halfW;  sb.vx =  Math.abs(sb.vx) * 0.72; }
          if (relZ > tb.halfD)  { sb.z = tb.cz + tb.halfD;  sb.vz = -Math.abs(sb.vz) * 0.72; }
          if (relZ < -tb.halfD) { sb.z = tb.cz - tb.halfD;  sb.vz =  Math.abs(sb.vz) * 0.72; }
        }
        sb.mesh.position.set(sb.x, sb.y, sb.z);
        sb.mesh.rotation.x += sb.vz * 0.35; sb.mesh.rotation.z -= sb.vx * 0.35;
      }

      // Animate Mysterious Portal Trees beside homes & detect proximity!
      G.nearMysteriousTree = null;
      G.nearMysteriousInnerDoor = null;
      if (G.regionId !== "moon" && G.regionId !== "miniworld") {
        const allTrees = (G.mysteriousTrees || []).concat(G.regionId === "xyrox" ? (G.customMysteriousTrees || []) : []);
        for (let ti = 0; ti < allTrees.length; ti++) {
          const mt = allTrees[ti];
          if (mt.fireflies) mt.fireflies.rotation.y += 0.012;
          if (mt.ring) mt.ring.rotation.z += 0.025;
          if (mt.innerPortalSwirl) mt.innerPortalSwirl.rotation.z += 0.03;
          if (!G.player.inCar) {
            // Check if Ant-Size player has walked INSIDE the tree hollow right up to the Inner Magic Door!
            const dInner = mt.innerDoorPos ? Math.hypot(G.player.x - mt.innerDoorPos.x, G.player.z - mt.innerDoorPos.z) : 99;
            if (isPlayerAntSized() && dInner < 1.35) {
              G.nearMysteriousInnerDoor = mt;
            } else {
              const dEntry = Math.hypot(G.player.x - mt.doorPos.x, G.player.z - mt.doorPos.z);
              if (dEntry < (isPlayerAntSized() ? 2.4 : 4.8)) G.nearMysteriousTree = mt;
            }
          }
        }
      }

      // === v41.0 LIVE MYSTERIOUS MINIATURE JUNGLE WORLD SIMULATION (ANTS, BEES, HORSES, HUT DOOR & PROMPTS!) ===
      G.nearMiniCreature = null; G.nearMiniHutDoor = false; G.nearMiniHutBed = false; G.nearMiniReturn = false;
      if (G.regionId === "miniworld" && G.miniWorldObj) {
        const mw = G.miniWorldObj;
        G.clouds.forEach(c => { c.visible = false; });
        if (G.weatherMesh) G.weatherMesh.visible = false;
        if (mw.skyUni) mw.skyUni.uTime.value = G.shaderTime;
        if (mw.miniSky) mw.miniSky.position.copy(G.camera.position);
        if (mw.spores) { mw.spores.rotation.y += 0.0008; mw.spores.position.y = Math.sin(frame * 0.02) * 0.45; }
        if (mw.retSwirl) mw.retSwirl.rotation.z += 0.04;
        if (mw.retRing) mw.retRing.rotation.z -= 0.025;

        // Smoothly swing Survival Hut 3D Wooden Door Open/Closed!
        if (mw.hut && mw.hut.doorPivot) {
          const targetAng = mw.hut.doorOpen ? -1.35 : 0.0;
          mw.hut.doorAngle += (targetAng - mw.hut.doorAngle) * 0.16;
          mw.hut.doorPivot.rotation.y = mw.hut.doorAngle;
        }

        // Clamp on-foot player inside miniature jungle boundary
        const pdM = Math.hypot(G.player.x, G.player.z);
        if (pdM > mw.worldRadius - 3) {
          G.player.x = (G.player.x / pdM) * (mw.worldRadius - 3);
          G.player.z = (G.player.z / pdM) * (mw.worldRadius - 3);
        }

        // 1) COMMANDABLE & RIDEABLE ANT ARMY AI (FOLLOW / GUARD HUT / GATHER / STAY)
        const antCmd = mw.antCommand || "follow";
        mw.ants.forEach((ant, idx) => {
          if (G.miniMount === ant) return;
          let tx = ant.x, tz = ant.z, moveSpd = 0.0;
          if (antCmd === "follow") {
            const angOff = (G.player.rotY + Math.PI) + ((idx - 2.5) * 0.42);
            const rOff = 1.65 + (idx % 2) * 0.85;
            tx = G.player.x + Math.sin(angOff) * rOff;
            tz = G.player.z + Math.cos(angOff) * rOff;
            if (Math.hypot(tx - ant.x, tz - ant.z) > 0.65) moveSpd = 0.14;
          } else if (antCmd === "guard") {
            const gAng = frame * 0.012 + (idx / mw.ants.length) * Math.PI * 2;
            tx = mw.hut.x + Math.cos(gAng) * 3.8;
            tz = mw.hut.z + Math.sin(gAng) * 3.8;
            moveSpd = 0.085;
          } else if (antCmd === "gather") {
            if (!ant.gatherTarget || Math.hypot(ant.gatherTarget.x - ant.x, ant.gatherTarget.z - ant.z) < 0.9) {
              if (ant.gatherTarget && ant.carryingNectar) {
                ant.carryingNectar = false;
                if (frame % 2 === 0) { G.player.money += 250; updateHUD(); toast(`${ant.name} delivered Glowing Nectar (+$250)!`); }
                const ra = Math.random() * Math.PI * 2, rr = 12 + Math.random() * 24;
                ant.gatherTarget = { x: Math.cos(ra) * rr, z: Math.sin(ra) * rr };
              } else {
                ant.carryingNectar = true;
                ant.gatherTarget = { x: mw.hut.x + (idx - 2.5) * 0.5, z: mw.hut.z + 2.2 };
              }
            }
            tx = ant.gatherTarget.x; tz = ant.gatherTarget.z;
            moveSpd = 0.12;
          }
          if (moveSpd > 0.005) {
            const adx = tx - ant.x, adz = tz - ant.z, al = Math.hypot(adx, adz) || 0.01;
            ant.x += (adx / al) * moveSpd;
            ant.z += (adz / al) * moveSpd;
            ant.rotY = lerpShortAngle(ant.rotY || 0, Math.atan2(adx, adz), 0.18);
            ant.phase += 0.36;
          }
          ant.y = getExteriorGroundY(ant.x, ant.z);
          ant.mesh.position.set(ant.x, ant.y, ant.z);
          ant.mesh.rotation.set(0, ant.rotY, 0);
          if (ant.mesh.userData.legs) {
            ant.mesh.userData.legs.forEach(lg => {
              const alt = ((lg.row + (lg.side > 0 ? 1 : 0)) % 2 === 0) ? 1 : -1;
              lg.piv.rotation.y = moveSpd > 0.005 ? Math.sin(ant.phase) * 0.42 * alt : 0;
            });
          }
          if (!G.miniMount && !G.nearMiniCreature && Math.hypot(G.player.x - ant.x, G.player.z - ant.z) < 2.2) {
            G.nearMiniCreature = ant;
          }
        });

        // 2) HOVERING RIDEABLE 3D JUNGLE BEES (Fluttering Wings + Accessible Low Hover!)
        mw.bees.forEach((bee, idx) => {
          if (G.miniMount === bee) return;
          bee.phase += 0.022;
          const bx = bee.homeX + Math.cos(bee.phase + idx) * 2.6;
          const bz = bee.homeZ + Math.sin(bee.phase * 1.2 + idx) * 2.6;
          const dx = bx - bee.x, dz = bz - bee.z;
          bee.x = bx; bee.z = bz;
          bee.y = 0.78 + Math.sin(frame * 0.11 + idx * 2) * 0.22;
          if (Math.hypot(dx, dz) > 0.005) bee.rotY = lerpShortAngle(bee.rotY, Math.atan2(dx, dz), 0.14);
          bee.mesh.position.set(bee.x, bee.y, bee.z);
          bee.mesh.rotation.set(0.06, bee.rotY, 0);
          if (bee.mesh.userData.wingLPiv) {
            const wf = Math.sin(frame * 1.15 + idx) * 0.68;
            bee.mesh.userData.wingLPiv.rotation.z = wf;
            bee.mesh.userData.wingRPiv.rotation.z = -wf;
          }
          if (!G.miniMount && !G.nearMiniCreature && Math.hypot(G.player.x - bee.x, G.player.z - bee.z) < 2.6) {
            G.nearMiniCreature = bee;
          }
        });

        // 3) MINIATURE MYSTICAL JUNGLE HORSES
        mw.horses.forEach((hr, idx) => {
          if (G.miniMount === hr) return;
          if (Math.random() < 0.015) {
            const a = Math.random() * Math.PI * 2;
            hr.vx = Math.cos(a) * 0.045; hr.vz = Math.sin(a) * 0.045;
          }
          hr.x += hr.vx; hr.z += hr.vz;
          if (Math.hypot(hr.x, hr.z) > 45) { hr.vx = -hr.x * 0.002; hr.vz = -hr.z * 0.002; }
          hr.rotY = lerpShortAngle(hr.rotY || 0, Math.atan2(hr.vx, hr.vz), 0.12);
          hr.phase += 0.22;
          hr.y = getExteriorGroundY(hr.x, hr.z);
          hr.mesh.position.set(hr.x, hr.y, hr.z);
          hr.mesh.rotation.set(0, hr.rotY, 0);
          if (hr.mesh.userData.legs) {
            hr.mesh.userData.legs.forEach(lg => {
              const alt = (lg.idx === 0 || lg.idx === 3) ? 1 : -1;
              lg.piv.rotation.x = Math.sin(hr.phase) * 0.45 * alt;
            });
          }
          if (!G.miniMount && !G.nearMiniCreature && Math.hypot(G.player.x - hr.x, G.player.z - hr.z) < 2.4) {
            G.nearMiniCreature = hr;
          }
        });

        // 4) Ambient Crawling Beetles & Ladybugs
        mw.beetles.forEach(bt => {
          bt.x += bt.vx; bt.z += bt.vz;
          if (Math.random() < 0.02) { const a = Math.random() * Math.PI * 2; bt.vx = Math.cos(a) * 0.025; bt.vz = Math.sin(a) * 0.025; }
          if (Math.hypot(bt.x, bt.z) > 38) { bt.vx = -bt.vx; bt.vz = -bt.vz; }
          bt.mesh.position.set(bt.x, 0.02, bt.z);
          bt.mesh.rotation.y = Math.atan2(bt.vx, bt.vz);
        });

        // v41.0 Time-Slow Factor from the Giant Golden Hourglass of Time!
        const timeMul = (mw.hourglass && mw.hourglass.slowMo) ? 0.24 : 1.0;

        // 5) ANIMATE COLOSSAL PEACEFUL GENTLE-GIANT MONSTERS (NEVER ATTACK PLAYER!)
        if (mw.gentleGiants) {
          mw.gentleGiants.forEach(gg => {
            gg.angle += gg.speed * timeMul;
            gg.phase += 0.042 * timeMul;
            const nx = Math.cos(gg.angle) * gg.orbitR;
            const nz = Math.sin(gg.angle) * gg.orbitR;
            const heading = Math.atan2(nx - gg.mesh.position.x, nz - gg.mesh.position.z);
            if (gg.type === "jelly") {
              const jy = gg.baseY + Math.sin(gg.phase * 0.9) * 2.4;
              gg.mesh.position.set(nx, jy, nz);
              gg.mesh.rotation.y += 0.005;
              const pulse = 1 + Math.sin(gg.phase * 1.3) * 0.09;
              if (gg.mesh.userData.bell) gg.mesh.userData.bell.scale.set(pulse, 1 / pulse, pulse);
              if (gg.mesh.userData.tentacles) {
                gg.mesh.userData.tentacles.forEach((tn, ti) => { tn.rotation.x = Math.sin(gg.phase * 1.4 + ti) * 0.18; });
              }
            } else {
              gg.mesh.position.set(nx, 0, nz);
              gg.mesh.rotation.y = lerpShortAngle(gg.mesh.rotation.y, heading, 0.06);
              const u = gg.mesh.userData || {};
              if (gg.type === "golem") {
                const sw = Math.sin(gg.phase) * 0.36;
                if (u.leftLeg) u.leftLeg.rotation.x = sw;
                if (u.rightLeg) u.rightLeg.rotation.x = -sw;
                if (u.leftArm) u.leftArm.rotation.x = -sw * 0.85;
                if (u.rightArm) u.rightArm.rotation.x = sw * 0.85;
                if (u.chestCore) u.chestCore.rotation.y += 0.04;
                // Gentle atmospheric tremor when standing close to the 22m Moss Golem!
                const dG = Math.hypot(G.player.x - nx, G.player.z - nz);
                if (dG < 18 && Math.abs(Math.sin(gg.phase)) < 0.04) G.camShake = Math.max(G.camShake, 0.06);
              } else if (gg.type === "stag" && u.legs) {
                u.legs.forEach(lg => {
                  const alt = (lg.idx === 0 || lg.idx === 3) ? 1 : -1;
                  lg.piv.rotation.x = Math.sin(gg.phase * 1.2) * 0.42 * alt;
                });
              }
            }
          });
        }

        // 6) ANIMATE MYSTERIOUS CENTER SPIRE, FLOATING RUNE STONES & TICKING GIANT POCKET WATCH!
        if (mw.spire) {
          mw.spire.crystal.rotation.y += 0.018;
          mw.spire.crystal.position.y = 10.5 + Math.sin(frame * 0.03) * 0.85;
          mw.spire.ring1.rotation.z += 0.015; mw.spire.ring1.rotation.x += 0.008;
          mw.spire.ring2.rotation.y -= 0.016; mw.spire.ring2.rotation.z -= 0.010;
          mw.spire.floatingRunes.forEach(fr => {
            fr.mesh.position.y = fr.baseY + Math.sin(frame * 0.025 + fr.phase) * 0.75;
          });
        }
        if (mw.pocketWatch) {
          const tNow = G.shaderTime;
          mw.pocketWatch.secHand.rotation.y = -tNow * 0.9;
          mw.pocketWatch.minHand.rotation.y = -tNow * 0.06;
          mw.pocketWatch.hourHand.rotation.y = -tNow * 0.005;
        }

        // 7) ANTI-GRAVITY ZERO-G LEVITATION ZONES & BOUNCY TRAMPOLINE MUSHROOMS!
        if (G.miniBounceCd > 0) G.miniBounceCd--;
        if (G.miniHealCd > 0) G.miniHealCd--;
        if (mw.zeroGRings) {
          mw.zeroGRings.forEach(zg => {
            zg.ring.rotation.z += 0.03;
            if (!G.miniMount && Math.hypot(G.player.x - zg.x, G.player.z - zg.z) < zg.r) {
              G.player.vy = Math.min(0.18, (G.player.vy || 0) + 0.042);
              if (G.player.y > 10.5) G.player.vy *= 0.5;
            }
          });
        }
        if (mw.bounceShrooms) {
          mw.bounceShrooms.forEach(bs => {
            if (!G.miniMount && G.miniBounceCd === 0 && Math.hypot(G.player.x - bs.x, G.player.z - bs.z) < bs.r && G.player.y < bs.y + 1.4) {
              G.player.vy = 0.52;
              G.miniBounceCd = 28;
              playSFX("jump");
              if (bs.capMesh) { bs.capMesh.scale.y = 0.65; setTimeout(() => { if (bs.capMesh) bs.capMesh.scale.y = 1.0; }, 160); }
              toast("BOUNCY MUSHROOM LAUNCH!!");
            }
          });
        }

        // 8) MYSTIC HEALING CRYSTAL WELL, PLAYFUL PHANTOM WISPS & SHOOTING STAR SPORES!
        if (mw.wellPos && G.miniHealCd === 0 && Math.hypot(G.player.x - mw.wellPos.x, G.player.z - mw.wellPos.z) < 2.3) {
          if (G.player.hp < 100 || G.player.stamina < 100) {
            G.player.hp = 100; G.player.stamina = 100; G.player.hunger = 100;
            G.miniHealCd = 180;
            playSFX("scan_ok"); updateHUD();
            toast("Mystic Crystal Well restored 100% Life & Energy!");
          }
        }
        if (mw.wisps) {
          mw.wisps.forEach((wp, wi) => {
            wp.phase += 0.04;
            const dW = Math.hypot(G.player.x - wp.x, G.player.z - wp.z);
            if (dW < 4.5 && dW > 0.1) {
              wp.x += ((wp.x - G.player.x) / dW) * 0.14;
              wp.z += ((wp.z - G.player.z) / dW) * 0.14;
            } else {
              wp.x += Math.cos(wp.phase * 0.6 + wi) * 0.03;
              wp.z += Math.sin(wp.phase * 0.6 + wi) * 0.03;
            }
            wp.mesh.position.set(wp.x, 1.3 + Math.sin(wp.phase) * 0.55, wp.z);
          });
        }
        if (mw.shootingStars) {
          mw.shootingStars.forEach(ss => {
            ss.mesh.position.x += ss.vx; ss.mesh.position.y += ss.vy; ss.mesh.position.z += ss.vz;
            if (ss.mesh.position.y < 14) {
              ss.mesh.position.set((Math.random() - 0.5) * 150, 52 + Math.random() * 35, (Math.random() - 0.5) * 150);
            }
          });
        }

        // 9) MYSTERY RELICS & SECRET FAIRY MIRROR PORTAL PROXIMITY + RETURN / HUT CHECKS!
        G.nearMiniRelic = null; G.nearMiniMirror = null;
        if (mw.mysteryRelics) {
          mw.mysteryRelics.forEach(rl => {
            if (rl.found) return;
            rl.gem.rotation.y += 0.04;
            rl.gem.position.y = Math.sin(frame * 0.08) * 0.14;
            if (!G.nearMiniRelic && Math.hypot(G.player.x - rl.x, G.player.z - rl.z) < 2.2) G.nearMiniRelic = rl;
          });
        }
        if (mw.mirrorPortals) {
          mw.mirrorPortals.forEach(mp => {
            if (mp.glass) mp.glass.rotation.z += 0.03;
            if (!G.nearMiniMirror && Math.hypot(G.player.x - mp.x, G.player.z - mp.z) < 2.3) G.nearMiniMirror = mp;
          });
        }
        // 10) === ANIMATE ALL 10 NEW v41.0 MAGICAL & MYSTERIOUS WONDERS! ===
        // 10A. Floating Crystal Sky-Islands + Cozy Hut Ember Flicker
        if (mw.skyIslands) {
          mw.skyIslands.forEach(isl => {
            isl.cry.rotation.y += 0.03 * timeMul;
            isl.cry.position.y = 2.0 + Math.sin(frame * 0.05 + isl.phase) * 0.35;
          });
        }
        if (mw.hut && mw.hut.emberFlame) {
          mw.hut.emberFlame.rotation.y += 0.08;
          mw.hut.emberFlame.scale.setScalar(0.88 + Math.sin(frame * 0.28) * 0.18);
        }

        // 10B. 7 Musical Singing Glow-Mushrooms (Walk or jump near to play Pentatonic Chimes!)
        if (mw.musicalMushrooms) {
          mw.musicalMushrooms.forEach(mm => {
            if (mm.cd > 0) mm.cd--;
            mm.capMat.emissiveIntensity += (0.45 - mm.capMat.emissiveIntensity) * 0.08;
            if (mm.cd === 0 && Math.hypot(G.player.x - mm.x, G.player.z - mm.z) < 1.35) {
              mm.cd = 42;
              mm.capMat.emissiveIntensity = 1.9;
              mm.cap.scale.set(1.22, 0.78, 1.22);
              setTimeout(() => { if (mm.cap) mm.cap.scale.set(1, 1, 1); }, 180);
              playMagicalChime(mm.freq, 0.55);
            }
          });
        }

        // 10C. Giant Golden Hourglass Flip Animation + Secret Cave Waterfall + Openable Treasure Chest
        if (mw.hourglass) {
          mw.hourglass.curFlip += (mw.hourglass.targetFlip - mw.hourglass.curFlip) * 0.12;
          mw.hourglass.body.rotation.z = mw.hourglass.curFlip;
          mw.hourglass.body.rotation.y += 0.008 * timeMul;
        }
        if (mw.waterfall && mw.waterfall.tex) {
          mw.waterfall.tex.offset.y += 0.018 * timeMul;
        }
        if (mw.treasureChest) {
          const tc = mw.treasureChest;
          const tAng = tc.opened ? -1.45 : 0;
          tc.lidAng += (tAng - tc.lidAng) * 0.14;
          tc.lidPivot.rotation.x = tc.lidAng;
          if (tc.glow) tc.glow.scale.setScalar(tc.opened ? 0.01 : (0.9 + Math.sin(frame * 0.12) * 0.2));
        }

        // 10D. Whispering Face Tree Glow Pulse + Lantern Mood Ring Rotation
        if (mw.faceTree && mw.faceTree.mouth) {
          mw.faceTree.mouth.scale.y = 0.8 + Math.abs(Math.sin(frame * 0.06)) * 0.55;
        }
        if (mw.lanternCircle && mw.lanternCircle.ring) {
          mw.lanternCircle.ring.rotation.z += 0.02 * timeMul;
        }

        // 10E. Floating Giant Iridescent Soap Bubbles (Pop & Upward Boost!)
        if (mw.giantBubbles) {
          mw.giantBubbles.forEach(bb => {
            if (bb.respCd > 0) {
              bb.respCd--;
              if (bb.respCd === 0) { bb.y = 1.1; bb.mesh.visible = true; }
              return;
            }
            bb.y += 0.028 * timeMul;
            bb.phase += 0.03 * timeMul;
            if (bb.y > 16.5) bb.y = 1.1;
            const bx = bb.x + Math.sin(bb.phase) * 0.8, bz = bb.z + Math.cos(bb.phase) * 0.8;
            bb.mesh.position.set(bx, bb.y, bz);
            const distB = Math.hypot(G.player.x - bx, G.player.z - bz);
            if (distB < bb.r + 0.55 && Math.abs(G.player.y - bb.y) < bb.r + 0.65) {
              bb.mesh.visible = false;
              bb.respCd = 160;
              playMagicalChime(987.77, 0.25);
              if (!G.miniMount) G.player.vy = 0.36;
              for (let k = 0; k < 6; k++) {
                const sp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: k % 2 === 0 ? 0x38bdf8 : 0xf472b6 }));
                sp.position.set(bx, bb.y, bz); G.exteriorGroup.add(sp);
                G.particles.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.22, vy: Math.random() * 0.22, vz: (Math.random() - 0.5) * 0.22, life: 20, shrink: true });
              }
            }
          });
        }

        // 10F. Fluttering Giant Enchanted Butterfly Swarm
        if (mw.butterflies) {
          mw.butterflies.forEach(bf => {
            bf.angle += bf.speed * timeMul;
            bf.phase += 0.22 * timeMul;
            const bx = Math.cos(bf.angle) * bf.r, bz = Math.sin(bf.angle) * bf.r;
            const by = bf.baseY + Math.sin(bf.phase * 0.35) * 1.1;
            bf.mesh.rotation.y = Math.atan2(bx - bf.mesh.position.x, bz - bf.mesh.position.z);
            bf.mesh.position.set(bx, by, bz);
            const flap = Math.sin(bf.phase * 2.2) * 0.88;
            if (bf.mesh.userData.wL) { bf.mesh.userData.wL.rotation.z = flap; bf.mesh.userData.wR.rotation.z = -flap; }
          });
        }

        // 10G. Giant Glowing Dandelion Puffball Seed Launchers
        if (mw.dandelions) {
          mw.dandelions.forEach(dn => {
            if (dn.cd > 0) dn.cd--;
            if (dn.cd === 0 && Math.hypot(G.player.x - dn.x, G.player.z - dn.z) < 4.8) {
              dn.cd = 95;
              playMagicalChime(1174.66, 0.35);
              for (let s = 0; s < 10; s++) {
                const sm = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
                sm.position.set(dn.x + (Math.random() - 0.5) * 2.5, 11.2, dn.z + (Math.random() - 0.5) * 2.5);
                G.exteriorGroup.add(sm);
                G.particles.push({ mesh: sm, vx: (Math.random() - 0.5) * 0.14, vy: -0.025 + Math.random() * 0.04, vz: (Math.random() - 0.5) * 0.14, life: 95, shrink: false });
              }
            }
          });
        }

        // 10I. === ANIMATE ALL 11 NEW v41.0 SURREAL "ULTA-PULTA" WONDERS & GLARE! ===
        const ultaOn = !!(mw.ultaShrine && mw.ultaShrine.active);
        if (mw.godRays) {
          mw.godRays.forEach(gr => {
            gr.mat.opacity = gr.baseOp * (0.75 + Math.sin(frame * 0.025 + gr.phase) * 0.35) * (ultaOn ? 1.45 : 1.0);
          });
        }
        if (mw.upsideDownForest) {
          mw.upsideDownForest.forEach(uf => {
            uf.group.position.y = uf.baseY + Math.sin(frame * 0.022 * timeMul + uf.phase) * (ultaOn ? 1.8 : 0.85);
            uf.group.rotation.y += 0.0018 * timeMul;
          });
        }
        if (mw.upsideDownHouse) {
          mw.upsideDownHouse.group.position.y = mw.upsideDownHouse.baseY + Math.sin(frame * 0.028 * timeMul) * (ultaOn ? 1.6 : 0.75);
          mw.upsideDownHouse.orbitFurniture.rotation.y += 0.012 * timeMul * (ultaOn ? 2.0 : 1.0);
          mw.upsideDownHouse.orbitFurniture.rotation.z = Math.sin(frame * 0.02) * 0.14;
        }
        if (mw.reverseWaterfall) {
          const rw = mw.reverseWaterfall;
          rw.tex.offset.y -= 0.028 * timeMul;
          if (Math.hypot(G.player.x - rw.x, G.player.z - rw.z) < rw.r && G.player.y < rw.topY) {
            if (G.miniMount && G.miniMount.type === "bee") {
              G.miniMount.y = Math.min(rw.topY + 1.5, G.miniMount.y + 0.25);
            } else if (!G.miniMount) {
              G.player.vy = Math.min(0.28, (G.player.vy || 0) + 0.055);
            }
          }
        }
        if (mw.rubikCube) {
          const rc = mw.rubikCube;
          if (rc.cd > 0) rc.cd--;
          const spR = (rc.scrambleT > 0) ? 0.14 : 0.008 * timeMul;
          if (rc.scrambleT > 0) rc.scrambleT--;
          rc.pivot.rotation.y += spR;
          rc.pivot.rotation.x = Math.sin(frame * 0.016) * 0.35;
          rc.layers[0].rotation.y += spR * 1.8;
          rc.layers[2].rotation.y -= spR * 2.1;
          rc.pivot.position.y = 14.5 + Math.sin(frame * 0.03) * 1.1;
        }
        if (mw.chessPieces) {
          mw.chessPieces.forEach(cp => {
            cp.timer--;
            if (cp.timer <= 0) {
              cp.timer = 140 + Math.floor(Math.random() * 140);
              const sqX = (Math.floor(Math.random() * 6) - 2.5) * 2.75;
              const sqZ = (Math.floor(Math.random() * 6) - 2.5) * 2.75;
              cp.targetX = cp.baseX + sqX;
              cp.targetZ = cp.baseZ + sqZ;
            }
            cp.curX += (cp.targetX - cp.curX) * 0.025 * timeMul;
            cp.curZ += (cp.targetZ - cp.curZ) * 0.025 * timeMul;
            const movingC = Math.hypot(cp.targetX - cp.curX, cp.targetZ - cp.curZ) > 0.2;
            const hoverC = movingC ? (1.2 + Math.sin(frame * 0.12 + cp.phase) * 0.35) : (0.65 + Math.sin(frame * 0.05 + cp.phase) * 0.12);
            cp.mesh.position.set(cp.curX, hoverC, cp.curZ);
            if (movingC) cp.mesh.rotation.y += 0.04 * timeMul;
          });
        }
        if (mw.skyWhale) {
          const sw = mw.skyWhale;
          sw.angle += sw.speed * timeMul;
          sw.phase += 0.045 * timeMul;
          const wx = Math.cos(sw.angle) * sw.orbitR;
          const wz = Math.sin(sw.angle) * sw.orbitR;
          const wy = sw.baseY + Math.sin(sw.phase * 0.5) * 4.5;
          const wHead = Math.atan2(wx - sw.mesh.position.x, wz - sw.mesh.position.z);
          sw.mesh.position.set(wx, wy, wz);
          sw.mesh.rotation.y = lerpShortAngle(sw.mesh.rotation.y, wHead, 0.04);
          if (sw.mesh.userData.tailPiv) sw.mesh.userData.tailPiv.rotation.x = Math.sin(sw.phase * 1.4) * 0.32;
          if (sw.mesh.userData.finL) {
            sw.mesh.userData.finL.rotation.z = -0.18 + Math.sin(sw.phase) * 0.22;
            sw.mesh.userData.finR.rotation.z =  0.18 - Math.sin(sw.phase) * 0.22;
          }
        }
        if (mw.prismStargate) {
          const sg = mw.prismStargate;
          if (sg.boostCd > 0) sg.boostCd--;
          sg.r1.rotation.z += 0.022 * timeMul;
          sg.r2.rotation.x += 0.028 * timeMul; sg.r2.rotation.y -= 0.018 * timeMul;
          sg.r3.rotation.y += 0.036 * timeMul;
          if (sg.boostCd === 0 && Math.hypot(G.player.x - sg.x, G.player.z - sg.z) < 4.5 && Math.abs(G.player.y - sg.y) < 4.8) {
            sg.boostCd = 95;
            playSFX("vortex");
            playMagicalChime(1046.5, 0.6);
            if (G.miniMount) {
              G.miniMount.x += Math.sin(G.miniMount.rotY || 0) * 8.5;
              G.miniMount.z += Math.cos(G.miniMount.rotY || 0) * 8.5;
            } else {
              G.player.vy = 0.45;
            }
            toast("COSMIC PRISM STARGATE WARP BOOST!!");
          }
        }
        if (mw.harpStrings) {
          mw.harpStrings.forEach(hs => {
            if (hs.cd > 0) hs.cd--;
            hs.mesh.scale.x += (1.0 - hs.mesh.scale.x) * 0.15;
            if (hs.cd === 0 && Math.hypot(G.player.x - hs.wx, G.player.z - hs.wz) < 2.2) {
              hs.cd = 32;
              hs.mesh.scale.x = 3.2;
              playMagicalChime(hs.freq, 0.72);
            }
          });
        }
        if (mw.ultaShrine) {
          mw.ultaShrine.pyr.rotation.y += (ultaOn ? 0.08 : 0.02) * timeMul;
          mw.ultaShrine.pyr.position.y = 4.2 + Math.sin(frame * 0.06) * 0.55;
          mw.ultaShrine.ring.rotation.z -= (ultaOn ? 0.06 : 0.018);
          mw.ultaShrine.ring.rotation.x = Math.PI / 2 + Math.sin(frame * 0.04) * (ultaOn ? 0.55 : 0.12);
        }
        if (mw.lolliPops) {
          mw.lolliPops.forEach(lp => { lp.head.rotation.y += 0.014 * timeMul; });
        }

        // 10J. === v41.0 ANIMATE FERRIS WHEEL, SWING, MAGIC CARPET, SHOCKWAVES & DETECT ALL INTERACTIVE WONDERS! ===
        if (mw.ferrisWheel) {
          mw.ferrisWheel.angle += 0.0085 * timeMul;
          mw.ferrisWheel.wheelPivot.rotation.z = mw.ferrisWheel.angle;
          mw.ferrisWheel.gondolas.forEach(gd => { gd.group.rotation.z = -mw.ferrisWheel.angle; });
        }
        if (mw.magicSwing && (!G.miniActivity || G.miniActivity.type !== "swing")) {
          mw.magicSwing.ang = Math.sin(frame * 0.025 * timeMul) * 0.14;
          mw.magicSwing.pivot.rotation.x = mw.magicSwing.ang;
        }
        if (mw.magicCarpet && G.miniMount !== mw.magicCarpet) {
          mw.magicCarpet.y = 0.45 + Math.sin(frame * 0.06) * 0.16;
          mw.magicCarpet.mesh.position.set(mw.magicCarpet.x, mw.magicCarpet.y, mw.magicCarpet.z);
          mw.magicCarpet.mesh.rotation.set(Math.sin(frame * 0.04) * 0.06, mw.magicCarpet.rotY, Math.cos(frame * 0.04) * 0.06);
          if (!G.miniMount && !G.nearMiniCreature && Math.hypot(G.player.x - mw.magicCarpet.x, G.player.z - mw.magicCarpet.z) < 2.6) {
            G.nearMiniCreature = mw.magicCarpet;
          }
        }
        if (mw.pocketWatch) {
          if (mw.pocketWatch.cd > 0) mw.pocketWatch.cd--;
          if (mw.pocketWatch.spinBoost > 0) {
            mw.pocketWatch.spinBoost--;
            mw.pocketWatch.secHand.rotation.y -= 0.45;
            mw.pocketWatch.minHand.rotation.y -= 0.18;
            mw.pocketWatch.hourHand.rotation.y -= 0.08;
          }
        }
        if (mw.giantTeacup && mw.giantTeacup.cd > 0) mw.giantTeacup.cd--;
        if (mw.pondLotus && mw.pondLotus.cd > 0) mw.pondLotus.cd--;
        if (mw.chessBoardCenter && mw.chessBoardCenter.cd > 0) mw.chessBoardCenter.cd--;
        if (mw.petalCannon && mw.petalCannon.cd > 0) mw.petalCannon.cd--;
        if (mw.fishingPier && mw.fishingPier.cd > 0) mw.fishingPier.cd--;
        if (mw.lolliPops) mw.lolliPops.forEach(lp => { if (lp.cd > 0) lp.cd--; });
        if (mw.gentleGiants) mw.gentleGiants.forEach(gg => { if (gg.greetCd > 0) gg.greetCd--; });
        if (mw.chessPieces) {
          mw.chessPieces.forEach(cp => {
            if (cp.leapBoost > 0) {
              cp.leapBoost--;
              cp.mesh.position.y = 0.65 + Math.sin((cp.leapBoost / 38) * Math.PI) * 5.2;
            }
          });
        }

        // Expanding Crystal Symphony 3D Shockwave Rings
        if (G.miniShockwaves && G.miniShockwaves.length) {
          G.miniShockwaves.forEach(sw => {
            sw.life--;
            sw.scale += 0.62;
            sw.mesh.scale.setScalar(sw.scale);
            sw.mesh.material.opacity = Math.max(0, (sw.life / 68) * 0.85);
            if (sw.life <= 0) G.exteriorGroup.remove(sw.mesh);
          });
          G.miniShockwaves = G.miniShockwaves.filter(sw => sw.life > 0);
        }

        // Proximity detection for ALL 6 New Rides/Activities + ALL 9 Newly Interactive Existing Landmarks!
        G.nearMiniFerris = !!(mw.ferrisWheel && Math.hypot(G.player.x - mw.ferrisWheel.boardX, G.player.z - mw.ferrisWheel.boardZ) < 3.6);
        G.nearMiniSwing  = !!(mw.magicSwing && Math.hypot(G.player.x - mw.magicSwing.boardX, G.player.z - mw.magicSwing.boardZ) < 3.4);
        G.nearMiniSlide  = !!(mw.rainbowSlide && Math.hypot(G.player.x - mw.rainbowSlide.entryX, G.player.z - mw.rainbowSlide.entryZ) < 3.4);
        G.nearMiniCannon = !!(mw.petalCannon && Math.hypot(G.player.x - mw.petalCannon.x, G.player.z - mw.petalCannon.z) < 4.4);
        G.nearMiniFishing = !!(mw.fishingPier && Math.hypot(G.player.x - mw.fishingPier.x, G.player.z - mw.fishingPier.z) < 2.8);
        G.nearMiniSpire  = !!(mw.spire && Math.hypot(G.player.x - mw.spire.x, G.player.z - mw.spire.z) < 8.6);
        G.nearMiniWatch  = !!(mw.pocketWatch && Math.hypot(G.player.x - mw.pocketWatch.x, G.player.z - mw.pocketWatch.z) < 6.8);
        G.nearMiniTeacup = !!(mw.giantTeacup && Math.hypot(G.player.x - mw.giantTeacup.x, G.player.z - mw.giantTeacup.z) < 5.6);
        G.nearMiniChess  = !!(mw.chessBoardCenter && Math.hypot(G.player.x - mw.chessBoardCenter.x, G.player.z - mw.chessBoardCenter.z) < 11.8);
        G.nearMiniLotus  = !!(mw.pondLotus && Math.hypot(G.player.x - mw.pondLotus.x, G.player.z - mw.pondLotus.z) < 3.4);
        G.nearMiniFruit  = null;
        if (mw.giantFruits) {
          for (let fi = 0; fi < mw.giantFruits.length; fi++) {
            const fr = mw.giantFruits[fi];
            if (Math.hypot(G.player.x - fr.x, G.player.z - fr.z) < 7.8) { G.nearMiniFruit = fr; break; }
          }
        }
        G.nearMiniDandelion = null;
        if (mw.dandelions) {
          for (let di = 0; di < mw.dandelions.length; di++) {
            if (Math.hypot(G.player.x - mw.dandelions[di].x, G.player.z - mw.dandelions[di].z) < 3.6) { G.nearMiniDandelion = mw.dandelions[di]; break; }
          }
        }
        G.nearMiniLollipop = null;
        if (mw.lolliPops) {
          for (let li = 0; li < mw.lolliPops.length; li++) {
            if (Math.hypot(G.player.x - mw.lolliPops[li].x, G.player.z - mw.lolliPops[li].z) < 3.6) { G.nearMiniLollipop = mw.lolliPops[li]; break; }
          }
        }
        G.nearMiniGiant = null;
        if (mw.gentleGiants) {
          for (let gi = 0; gi < mw.gentleGiants.length; gi++) {
            const gg = mw.gentleGiants[gi];
            if (gg.type !== "jelly" && Math.hypot(G.player.x - gg.mesh.position.x, G.player.z - gg.mesh.position.z) < 13.5) {
              G.nearMiniGiant = gg; break;
            }
          }
        }

        G.nearMiniRubik = !!(mw.rubikCube && Math.hypot(G.player.x - mw.rubikCube.x, G.player.z - mw.rubikCube.z) < 6.0);
        G.nearMiniUlta  = !!(mw.ultaShrine && Math.hypot(G.player.x - mw.ultaShrine.x, G.player.z - mw.ultaShrine.z) < 5.5);

        // 10H. Proximity checks for Hourglass, Crystal Cave Treasure Chest, Whispering Face Tree & Lantern Mood Circle!
        G.nearMiniHourglass = !!(mw.hourglass && Math.hypot(G.player.x - mw.hourglass.x, G.player.z - mw.hourglass.z) < 5.0);
        G.nearMiniChest     = !!(mw.treasureChest && !mw.treasureChest.opened && Math.hypot(G.player.x - mw.treasureChest.x, G.player.z - mw.treasureChest.z) < 2.6);
        G.nearMiniFaceTree  = !!(mw.faceTree && Math.hypot(G.player.x - mw.faceTree.x, G.player.z - mw.faceTree.z) < 5.0);
        G.nearMiniLanterns  = !!(mw.lanternCircle && Math.hypot(G.player.x - mw.lanternCircle.x, G.player.z - mw.lanternCircle.z) < 3.0);

        if (Math.hypot(G.player.x - mw.retPos.x, G.player.z - mw.retPos.z) < 2.1) G.nearMiniReturn = true;
        if (Math.hypot(G.player.x - mw.hut.bedPos.x, G.player.z - mw.hut.bedPos.z) < 1.15) G.nearMiniHutBed = true;
        if (Math.hypot(G.player.x - mw.hut.doorPos.x, G.player.z - mw.hut.doorPos.z) < 1.55) G.nearMiniHutDoor = true;
      }

      if (G.regionId === "moon" || G.regionId === "miniworld") {
        G.clouds.forEach(c => { c.visible = false; });
        if (G.weatherMesh) G.weatherMesh.visible = false;
        if (G.moonObj && G.moonObj.moonDish) G.moonObj.moonDish.rotation.y += 0.008;
      } else {
        G.clouds.forEach(c => { c.visible = true; c.position.x += 0.06; if (c.position.x > 460) c.position.x = -460; });
        const wth = G.worldState.settings.weather, isWet = (wth === "rain" || wth === "storm");
        G.weatherMesh.visible = (isWet || wth === "snow");
      }
      const wth = G.worldState.settings.weather, isWet = (G.regionId !== "moon") && (wth === "rain" || wth === "storm");
      if (G.roadMaterials && G.roadMaterials.length) { const rr = isWet ? 0.18 : 0.72, rm = isWet ? 0.56 : 0.16; for (let i = 0; i < G.roadMaterials.length; i++) { G.roadMaterials[i].roughness = rr; G.roadMaterials[i].metalness = rm; } }
      if (G.weatherMesh.visible) { G.weatherMesh.position.set(G.player.x, G.player.y - (frame % 25) * (wth === "snow" ? 0.15 : 0.65), G.player.z); G.weatherMesh.material.color.setHex(wth === "snow" ? 0xffffff : 0x93c5fd); }

      syncRemotePlayers3D();
      syncBabies3D(frame);

      if (G.worldState.settings.autoTime && G.prefs.autoDayNight) G.worldState.settings.timeOfDay = (G.worldState.settings.timeOfDay + 0.0026) % 24;
      updateRegionSky();
      const snapX = Math.round(G.player.x * 0.5) * 2.0;
      const snapZ = Math.round(G.player.z * 0.5) * 2.0;
      const skyU = (G.skyDome && G.skyDome.userData && G.skyDome.userData.uniforms) ? G.skyDome.userData.uniforms : null;
      if (skyU && G.regionId !== "moon" && G.regionId !== "miniworld") {
        const sd = skyU.uSunDir.value;
        const sunElev = Math.max(0.36, sd.y);
        G.sunLight.position.set(snapX + sd.x * 168, sunElev * 195, snapZ + sd.z * 168);
      } else {
        G.sunLight.position.set(snapX + 95, 165, snapZ - 65);
      }
      G.sunLight.target.position.set(snapX, 0, snapZ);

      if (STR && STR.updateGrassUniforms && skyU) {
        const fogN = G.scene.fog ? G.scene.fog.near : 180;
        const fogF = G.scene.fog ? G.scene.fog.far : 480;
        STR.updateGrassUniforms(G.shaderTime, G.scene.fog ? G.scene.fog.color : null, skyU.uSunColor.value, skyU.uNightFactor.value, fogN, fogF);
      }

      const hr = G.worldState.settings.timeOfDay, isNight = (hr < 6 || hr > 19.5 || G.regionId === "hyper");
      if (isNight !== G.isNightCached) {
        G.isNightCached = isNight;
        if (G.chunkMgr && G.chunkMgr.setLodNightMode) G.chunkMgr.setLodNightMode(isNight);
        Object.values(G.buildingMeshes).forEach(bm => {
          if (bm.userData && bm.userData.wallMat) {
            const wm = bm.userData.wallMat;
            wm.map = isNight ? bm.userData.nightTex : bm.userData.dayTex;
            wm.emissive = new THREE.Color(isNight ? 0x7c5312 : 0x000000);
            wm.emissiveMap = isNight ? bm.userData.nightTex : null;
            wm.emissiveIntensity = isNight ? 0.58 : 0.0;
            wm.needsUpdate = true;
            if (bm.userData.neonStrip && !bm.userData.keepNeon) bm.userData.neonStrip.visible = isNight;
          }
        });
      }

      // Exterior Prompts
      G.nearBuilding = null; G.nearCustomHouse = null; G.nearNpc = null;
      if (!G.nearCarryBaby || G.nearCarryBaby.type === "npc") G.nearCarryBaby = null;
      if (!G.carriedBaby && !G.player.inCar && !isPlayerImmobile() && !isPlayerAntSized() && G.player.animalForm !== "baby_form") {
        for (const n of G.npcs) {
          if (n.animalForm === "baby_form" && !n.carriedByPlayer && n.ragdoll === 0 && n.morphFaint === 0 && Math.hypot(G.player.x - n.x, G.player.z - n.z) < 5.5) {
            G.nearCarryBaby = { type: "npc", npc: n, label: n.name || "Baby Citizen" };
            break;
          }
        }
      }
      for (const b of getRegion().buildings) {
        if (Math.abs(G.player.x - b.x) < b.w / 2 + 7.5 && Math.abs(G.player.z - b.z) < b.d / 2 + 8.5) { G.nearBuilding = b; break; }
      }
      if (!G.nearBuilding && G.regionId === "xyrox") {
        for (const ch of (G.worldState.customCitizens || [])) if (Math.hypot(G.player.x - ch.x, G.player.z - ch.z) < 13) { G.nearCustomHouse = ch; break; }
      }
      if (!G.nearBuilding && !G.nearCustomHouse) {
        for (const n of G.npcs) if (n.ragdoll === 0 && Math.hypot(G.player.x - n.x, G.player.z - n.z) < 7) { G.nearNpc = n; break; }
      }
      if (G.regionId === "moon" && G.moonObj) {
        if (G.moonObj.earthRise) G.moonObj.earthRise.rotation.y += 0.0012;
        if (G.moonObj.galaxy) G.moonObj.galaxy.rotation.z += 0.0005;
      }
      if (G.nearFrozenFriend) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.flask}</span> RESCUE &amp; CURE ${G.nearFrozenFriend.name} (${G.nearFrozenFriend.formName})`;
        prEl.style.display = "inline-flex";
      } else if (G.nearCarryBaby && !G.carriedBaby) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.baby}</span> PICK UP &amp; CARRY BABY: ${G.nearCarryBaby.label}`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMysteriousInnerDoor) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP ACT: OPEN INNER MAGIC DOOR -> MYSTERIOUS WORLD!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMysteriousTree) {
        const antOk = isPlayerAntSized();
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> ${antOk ? "WALK INSIDE TREE HOLLOW -> OPEN INNER MAGIC DOOR!" : "TINY TREE HOLLOW — DRINK ANT-SIZE AT HQ LABS FIRST!"}`;
        prEl.style.display = "inline-flex";
      } else if (G.miniActivity) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.exit}</span> TAP ACT / DISMOUNT: HOP OFF RIDE`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniFerris) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: RIDE ENCHANTED FAIRY FERRIS WHEEL!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniSwing) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: RIDE GIANT GLOWING MAGIC SWING!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniSlide) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: SLIDE DOWN RAINBOW CRYSTAL WATER-SLIDE!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniCannon) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.rocket}</span> TAP ACT: LAUNCH FROM FLOWER-PETAL SKY CANNON!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniFishing) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: CAST MAGICAL FISHING LINE (+$$$ CATCH!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniSpire) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: UNLEASH OBELISK CRYSTAL SYMPHONY!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniWatch) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP ACT: WIND GIANT POCKET WATCH (TIME SPIN +$1,000!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniTeacup) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.flask}</span> TAP ACT: SIP FAIRY NECTAR TEA (HEAL + SPEED/JUMP!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniChess) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: COMMAND WIZARD'S CHESS GAMBIT (+$1,500!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniDandelion) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.up}</span> TAP ACT: GRAB DANDELION PARACHUTE & GLIDE!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniLollipop) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: TASTE GIANT LOLLIPOP (SUGAR RUSH!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniLotus) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: MAKE A MAGICAL LOTUS WISH!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniFruit) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: TASTE ${G.nearMiniFruit.name.toUpperCase()} (MAGICAL BUFF!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniGiant) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.multi}</span> TAP ACT: GREET ${G.nearMiniGiant.name.toUpperCase()} (TITAN BLESSING!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniUlta) {
        const uAct = G.miniWorldObj && G.miniWorldObj.ultaShrine && G.miniWorldObj.ultaShrine.active;
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: ${uAct ? "STOP ULTA-PULTA REALITY SURGE" : "ACTIVATE ULTA-PULTA REALITY SURGE!"}`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniRubik) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP ACT: SCRAMBLE COSMIC MAGIC CUBE (+$2,500!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniChest) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: OPEN FAIRY TREASURE CHEST (+$5,000!)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniHourglass) {
        const isSl = G.miniWorldObj && G.miniWorldObj.hourglass && G.miniWorldObj.hourglass.slowMo;
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP ACT: ${isSl ? "RESTORE NORMAL TIME" : "FLIP HOURGLASS (MYSTIC SLOW-MO!)"}`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniFaceTree) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.multi}</span> TAP ACT: TALK TO WHISPERING GUARDIAN TREE`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniLanterns) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.light}</span> TAP ACT: SHIFT MAGICAL SKY ATMOSPHERE!`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniReturn) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.exit}</span> TAP ACT: RETURN THROUGH VORTEX -> HOME TREE`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniRelic && !G.nearMiniRelic.found) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.star}</span> TAP ACT: COLLECT MYSTERY RELIC (${G.nearMiniRelic.title})`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniMirror) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP ACT: STEP THROUGH SECRET FAIRY MIRROR (WARP)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniHutBed && !G.miniMount) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.bed}</span> TAP ACT: SLEEP IN SURVIVAL HUT BED (100% HP)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniHutDoor && !G.miniMount) {
        const isO = G.miniWorldObj && G.miniWorldObj.hut && G.miniWorldObj.hut.doorOpen;
        prEl.innerHTML = `<span class="svg-ico">${ICO.home}</span> TAP ACT: ${isO ? "CLOSE SURVIVAL HUT DOOR" : "OPEN SURVIVAL HUT DOOR"}`;
        prEl.style.display = "inline-flex";
      } else if (G.nearMiniCreature && !G.miniMount) {
        const cVerb = (G.nearMiniCreature.type === "bee" || G.nearMiniCreature.type === "carpet") ? "FLY ON" : "RIDE";
        prEl.innerHTML = `<span class="svg-ico">${ICO.interact}</span> TAP CAR / ACT: ${cVerb} ${G.nearMiniCreature.name.toUpperCase()}`;
        prEl.style.display = "inline-flex";
      } else if (G.regionId === "moon" && G.moonObj && Math.hypot(G.player.x - G.moonObj.returnPos.x, G.player.z - G.moonObj.returnPos.z) < 9.5) {
        prEl.innerHTML = `<span class="svg-ico">${ICO.rocket}</span> BOARD SPACESHIP -> RETURN TO EARTH (SPACE CENTER)`;
        prEl.style.display = "inline-flex";
      } else if (G.nearBusStop) { prEl.innerHTML = `<span class="svg-ico">${ICO.bus}</span> BUS STOP: ${G.nearBusStop.name} (RIDE / DRIVE BUS)`; prEl.style.display = "inline-flex"; }
      else if (G.nearParkedCar && !G.player.inCar) { const isT = (G.nearParkedCar.tinyScale || G.nearParkedCar.data.tinyScale || 1) < 0.5; prEl.innerHTML = `<span class="svg-ico">${ICO[G.nearParkedCar.spec.bike ? "bike" : "car"]}</span> TAP CAR: ${isT ? "DRIVE ANT-SIZED " : "ENTER "}${G.nearParkedCar.data.name}`; prEl.style.display = "inline-flex"; }
      else if (G.nearStreetCar && !G.player.inCar) { const isT = (G.nearStreetCar.tinyScale || 1) < 0.5; prEl.innerHTML = `<span class="svg-ico">${ICO[G.nearStreetCar.spec.bus ? "bus" : G.nearStreetCar.spec.bike ? "bike" : "car"]}</span> TAP CAR: ${isT ? "DRIVE ANT-SIZED " : (G.player.isVIP ? "DRIVE " : "STEAL ")}${G.nearStreetCar.spec.name}`; prEl.style.display = "inline-flex"; }
      else if (G.nearCityBus && !G.player.inCar) { const isT = (G.nearCityBus.tinyScale || 1) < 0.5; prEl.innerHTML = `<span class="svg-ico">${ICO.bus}</span> TAP CAR: ${isT ? "DRIVE ANT-SIZED " : "BOARD / DRIVE "}${G.nearCityBus.spec.name}`; prEl.style.display = "inline-flex"; }
      else if (G.nearBuilding) { prEl.innerHTML = `<span class="svg-ico">${ICO[G.nearBuilding.type === "airport" ? "plane" : G.nearBuilding.type === "taxi_hq" ? "taxi" : G.nearBuilding.type === "hq_labs" ? "flask" : G.nearBuilding.type === "space_center" ? "rocket" : "interact"]}</span> ENTER: ${G.nearBuilding.name}`; prEl.style.display = "inline-flex"; }
      else if (G.nearCustomHouse) { prEl.innerHTML = `<span class="svg-ico">${ICO.home}</span> ENTER: ${G.nearCustomHouse.houseName}`; prEl.style.display = "inline-flex"; }
      else if (G.nearFriendVehicle && !G.player.inCar && !G.player.ridingDriver) { prEl.innerHTML = `<span class="svg-ico">${ICO.passenger}</span> TAP ACT / CAR: RIDE WITH ${G.nearFriendVehicle.name} (${G.nearFriendVehicle.maxSeats}-SEAT)`; prEl.style.display = "inline-flex"; }
      else if (G.nearNpc) { prEl.innerHTML = `<span class="svg-ico">${ICO.multi}</span> TALK: ${G.nearNpc.name}`; prEl.style.display = "inline-flex"; }
      else if (G.nearTrafficCar && !G.player.inCar) { const isT = (G.nearTrafficCar.tinyScale || 1) < 0.5; prEl.innerHTML = `<span class="svg-ico">${ICO.car}</span> ${isT ? "TAP CAR: DRIVE ANT-SIZED CAR" : "TAP CAR: CARJACK (PULL DRIVER OUT)"}`; prEl.style.display = "inline-flex"; }
      else { prEl.style.display = "none"; }
    }

    // 3D Camera (v41.0 FULL FREE 360° SKY-LOOK ORBIT + DEDICATED CINEMATIC RIDE CAMERAS!)
    const camMorph = getPlayerMorphSpec();
    const isTinyCarCam = !!(G.player.inCar && G.player.inCar.tinyScale && G.player.inCar.tinyScale < 0.5);
    const isAntCam = (isTinyCarCam || G.player.animalForm === "ant_man");
    const isMiniWorldNow = (G.regionId === "miniworld" && !G.inInterior);
    const isIndoorCamNow = !!(G.player.inCar && !G.inInterior && G.player.camMode === 1);
    const desiredNear = isMiniWorldNow ? 0.08 : (isAntCam || isIndoorCamNow) ? 0.05 : (camMorph && camMorph.camNear ? Math.max(0.16, camMorph.camNear) : 0.85);
    const desiredFar  = isMiniWorldNow ? 680 : isAntCam ? 480 : 1150;
    if (Math.abs(G.camera.near - desiredNear) > 0.01 || Math.abs(G.camera.far - desiredFar) > 5) {
      G.camera.near = desiredNear;
      G.camera.far = desiredFar;
      G.camera.updateProjectionMatrix();
    }

    const eyeH = G.posture === "lie" ? 2.4 : G.posture === "sit" ? 2.1
      : isTinyCarCam ? 0.42
      : G.player.inCar ? 2.5
      : (camMorph && camMorph.camLookY) ? Math.max(0.42, camMorph.camLookY * 1.24)
      : 3.05;
    if (G.posture === "lie" && G.coSleepMoodActive && G.inInterior && G.player.bedRef) {
      const bRef = G.player.bedRef;
      const orbitYaw = G.player.camYaw + Math.sin(frame * 0.008) * 0.55;
      const bDist = 5.4;
      const bY = G.player.y + 2.55 + Math.sin(frame * 0.014) * 0.28 + G.player.camPitch * 2.5;
      G._camTargetVec.set(bRef.x + Math.sin(orbitYaw) * bDist, bY, bRef.z + Math.cos(orbitYaw) * bDist);
      G.camera.position.lerp(G._camTargetVec, 0.08);
      G.camera.lookAt(bRef.x, G.player.y + 0.55, bRef.z - 0.6);
    } else if (G.player.ridingDriver && !G.inInterior) {
      const dSpec = G.player._rideSpec || DATA.VEHICLES[0];
      const rx = (G.player._rideBaseX !== undefined) ? G.player._rideBaseX : G.player.x;
      const ry = (G.player._rideBaseY !== undefined) ? G.player._rideBaseY : G.player.y;
      const rz = (G.player._rideBaseZ !== undefined) ? G.player._rideBaseZ : G.player.z;
      const drvYaw = G.player.rotY || 0;
      const rMode = G.player.ridingCamMode || 0;

      if (rMode === 1) {
        const seatEyeY = dSpec.bus ? 1.55 : dSpec.bike ? 1.72 : 1.38;
        const lookYaw = drvYaw + (G.player.ridingYawOff || 0);
        const lP = -G.player.camPitch * 0.85;
        G.camera.position.set(G.player.x + Math.sin(drvYaw) * 0.25, G.player.y + seatEyeY, G.player.z + Math.cos(drvYaw) * 0.25);
        G.camera.lookAt(
          G.player.x + Math.sin(lookYaw) * Math.cos(lP) * 28,
          G.player.y + seatEyeY + Math.sin(lP) * 28,
          G.player.z + Math.cos(lookYaw) * Math.cos(lP) * 28
        );
      } else if (rMode === 2) {
        G._camTargetVec.set(rx - Math.sin(drvYaw) * 24 + 10, ry + 32, rz - Math.cos(drvYaw) * 24 + 10);
        G.camera.position.lerp(G._camTargetVec, 0.14);
        G.camera.lookAt(rx, ry + 2.0, rz);
      } else {
        const isLand = (G.camera.aspect > 1.25);
        const landScale = isLand ? 0.86 : 1.0;
        const dist = (dSpec.bus ? 19.5 : dSpec.cat === "air" ? 18.5 : dSpec.bike ? 9.4 : 14.8) * landScale;
        const height = (dSpec.bus ? 7.8 : dSpec.cat === "air" ? 7.0 : dSpec.bike ? 4.4 : 6.0) * landScale;
        const chaseYaw = drvYaw + Math.PI + (G.player.ridingYawOff || 0);
        const camX = rx + Math.sin(chaseYaw) * dist;
        const camZ = rz + Math.cos(chaseYaw) * dist;
        const camFloor = getExteriorGroundY(camX, camZ);
        G._camTargetVec.set(camX, Math.max(camFloor + 0.5, ry + height + G.player.camPitch * 7), camZ);
        G.camera.position.lerp(G._camTargetVec, 0.18);
        G.camera.lookAt(rx + Math.sin(drvYaw) * 4.0, ry + (dSpec.bus ? 3.2 : 2.15), rz + Math.cos(drvYaw) * 4.0);
      }
    } else if (G.player.scopeActive && isHoldingAimableGun()) {
      const scEyeY = isPlayerAntSized() ? 0.38 : (G.player.animalForm === "kid" ? 1.85 : 2.95);
      const syaw = G.player.camYaw;
      const spitch = -G.player.camPitch * 0.72;
      const scCos = Math.cos(spitch);
      const sx = G.player.x - Math.sin(syaw) * 0.35;
      const sy = G.player.y + scEyeY;
      const sz = G.player.z - Math.cos(syaw) * 0.35;
      G.camera.position.set(sx, sy, sz);
      G.camera.lookAt(sx - Math.sin(syaw) * scCos * 40, sy + Math.sin(spitch) * 40, sz - Math.cos(syaw) * scCos * 40);
    } else if (G.player.camMode === 1) {
      if (G.player.inCar && !G.inInterior) {
        const vc = G.player.inCar;
        const isBikeC = !!vc.bike;
        const scC = isTinyCarCam ? 0.16 : 1.0;
        const ryC = G.player.rotY;
        const drvOff = getSeatLocalOffset(vc, 0);
        const customEyeY = vc.bus ? 3.15
          : vc.monster ? 2.95
          : vc.cat === "air" ? 2.35
          : vc.cat === "boat" ? 2.65
          : vc.shape === "f1" ? 1.12
          : (vc.shape === "bugatti" || vc.shape === "lambo" || vc.shape === "ferrari" || vc.shape === "porsche") ? 1.32
          : (vc.shape === "rolls" || vc.shape === "gwagon" || vc.shape === "cybertruck") ? 1.82
          : isBikeC ? (vc.bikeStyle === "scooter" ? 1.65 : vc.bikeStyle === "cruiser" ? 1.56 : 1.46)
          : 1.56;
        const cxOff = (isBikeC || vc.shape === "f1" || vc.cat === "air" || vc.cat === "boat") ? 0 : (drvOff.x * 0.72 * scC);
        const czOff = isBikeC ? (0.08 * scC) : vc.bus ? (3.55 * scC) : ((drvOff.z + 0.35) * scC);
        const cyOff = customEyeY * scC;
        const camPx = G.player.x + Math.cos(ryC) * cxOff + Math.sin(ryC) * czOff;
        const camPz = G.player.z - Math.sin(ryC) * cxOff + Math.cos(ryC) * czOff;
        const camPy = G.player.y + cyOff + G.player.suspY * scC;
        G.player._ckWorldPos = { x: camPx, y: camPy, z: camPz, ry: ryC };

        const lookYaw = ryC + (G.player.indoorLookYaw || 0);
        const lookPitch = -G.player.carPitch + (G.player.indoorLookPitch !== undefined ? G.player.indoorLookPitch : -0.05);
        const lCos = Math.cos(lookPitch);
        G.camera.position.set(camPx, camPy, camPz);
        G.camera.lookAt(camPx + Math.sin(lookYaw) * lCos * 34, camPy + Math.sin(lookPitch) * 34, camPz + Math.cos(lookYaw) * lCos * 34);
      } else {
        // v41.0 TRUE SPHERICAL 1ST-PERSON VIEW (Look straight up +70° into the sky & down -62° cleanly!)
        const fpPitch = Math.max(-1.12, Math.min(1.22, -G.player.camPitch));
        const fpCos = Math.cos(fpPitch);
        G.camera.position.set(G.player.x, G.player.y + eyeH, G.player.z);
        G.camera.lookAt(
          G.player.x - Math.sin(G.player.camYaw) * fpCos * 30,
          G.player.y + eyeH + Math.sin(fpPitch) * 30,
          G.player.z - Math.cos(G.player.camYaw) * fpCos * 30
        );
      }
    } else if (G.player.camMode === 2 && !G.inInterior) {
      if (isMiniWorldNow) {
        // v41.0 WIDE SCENIC WONDERLAND ORBIT CAMERA (Free 360° swipe + up/down view of rides, giants & sky!)
        const pYaw = G.player.camYaw;
        const pPitch = Math.max(-0.55, Math.min(1.05, G.player.camPitch + 0.38));
        const pDist = G.miniActivity ? 16.5 : 13.5;
        const pH = Math.cos(pPitch) * pDist;
        const pY = Math.max(getExteriorGroundY(G.player.x, G.player.z) + 1.2, G.player.y + 2.2 + Math.sin(pPitch) * pDist);
        G._camTargetVec.set(G.player.x + Math.sin(pYaw) * pH, pY, G.player.z + Math.cos(pYaw) * pH);
        G.camera.position.lerp(G._camTargetVec, 0.14);
        const pLookUp = Math.max(0, -G.player.camPitch) * 14.0;
        G.camera.lookAt(G.player.x, G.player.y + 1.2 + pLookUp, G.player.z);
      } else {
        G._camTargetVec.set(G.player.x, G.player.y + 100, G.player.z + 60);
        G.camera.position.lerp(G._camTargetVec, 0.1);
        G.camera.lookAt(G.player.x, G.player.y, G.player.z);
      }
    } else {
      const isLand = (G.camera.aspect > 1.25);
      const landScale = isLand ? 0.86 : 1.0;
      let dist, baseElev, lookY, camLerp = 0.16;
      let yaw = (G.player.inCar && !G.inInterior) ? (G.player.rotY + Math.PI) : G.player.camYaw;

      if (G.miniActivity && isMiniWorldNow) {
        // === v41.0 DEDICATED CINEMATIC RIDE CAMERAS (FULL FREE 360° ORBIT & UP/DOWN SKY LOOK!) ===
        const at = G.miniActivity.type;
        if (at === "ferris") {
          dist = 8.4 * landScale; baseElev = 0.18; lookY = 0.45; camLerp = 0.14;
        } else if (at === "swing") {
          dist = 7.4 * landScale; baseElev = 0.16; lookY = 0.55; camLerp = 0.15;
        } else if (at === "slide") {
          G.player.camYaw = lerpShortAngle(G.player.camYaw, G.player.rotY + Math.PI, 0.045);
          yaw = G.player.camYaw;
          dist = 4.6 * landScale; baseElev = 0.28; lookY = 0.40; camLerp = 0.18;
        } else if (at === "cannon_flight") {
          G.player.camYaw = lerpShortAngle(G.player.camYaw, G.player.rotY + Math.PI, 0.05);
          yaw = G.player.camYaw;
          dist = 7.2 * landScale; baseElev = 0.22; lookY = 0.35; camLerp = 0.16;
        } else {
          dist = 4.9 * landScale; baseElev = 0.22; lookY = 0.55; camLerp = 0.16;
        }
      } else if (isTinyCarCam) {
        dist = (G.player.inCar.bike ? 2.15 : 2.85) * landScale; baseElev = 0.30; lookY = 0.38; camLerp = 0.20;
      } else if (G.player.inCar) {
        dist = (G.player.inCar.bus ? 19.2 : G.player.inCar.bike ? 9.2 : 14.8) * landScale;
        baseElev = 0.34; lookY = G.player.inCar.bus ? 3.2 : 2.15; camLerp = 0.15;
      } else if (G.miniMount) {
        const isFlyM = (G.miniMount.type === "bee" || G.miniMount.type === "carpet");
        dist = (isFlyM ? 4.6 : 3.3) * landScale;
        baseElev = isFlyM ? 0.22 : 0.28;
        lookY = isFlyM ? 0.52 : 0.55;
        camLerp = 0.18;
      } else if (isMiniWorldNow) {
        dist = 2.65 * landScale; baseElev = 0.24; lookY = 0.44; camLerp = 0.20;
      } else if (camMorph && camMorph.camDist) {
        dist = (G.inInterior ? Math.min(7.0, camMorph.camDist) : camMorph.camDist) * landScale;
        baseElev = 0.34; lookY = camMorph.camLookY || 1.2; camLerp = isPlayerAntSized() ? 0.20 : 0.15;
      } else {
        dist = (G.inInterior ? 7.0 : 9.8) * landScale;
        baseElev = 0.36; lookY = 2.15; camLerp = 0.15;
      }

      // === TRUE SPHERICAL 3D ORBIT + SKY-LOOK ELEVATION (SWIPE UP TO GAZE STRAIGHT AT SKY-WHALE & GIANTS!) ===
      const rawPitch = G.player.camPitch;
      const orbitPitch = Math.max(-0.92, Math.min(1.18, baseElev + rawPitch));
      const horizDist = Math.max(dist * 0.28, dist * Math.cos(orbitPitch));
      const camX = G.player.x + Math.sin(yaw) * horizDist;
      const camZ = G.player.z + Math.cos(yaw) * horizDist;
      const camFloor = G.inInterior ? 0 : getExteriorGroundY(camX, camZ);
      const rawCamY = G.player.y + lookY + dist * Math.sin(orbitPitch);
      const safeCamY = Math.max(camFloor + (isMiniWorldNow || isPlayerAntSized() ? 0.20 : 0.42), rawCamY);

      // When looking UP (rawPitch < 0) and camera sits near ground, tilt the look-target UP smoothly into the sky!
      const skyTiltFactor = Math.max(0, -rawPitch);
      const lookTargetY = G.player.y + lookY + skyTiltFactor * dist * 1.75;
      const fwdLook = skyTiltFactor > 0.05 ? (skyTiltFactor * dist * 0.65) : 0;

      G._camTargetVec.set(camX, safeCamY, camZ);
      G.camera.position.lerp(G._camTargetVec, camLerp);
      G.camera.lookAt(
        G.player.x - Math.sin(yaw) * fwdLook,
        lookTargetY,
        G.player.z - Math.cos(yaw) * fwdLook
      );
    }

    // Dynamic Speed Camera FOV Kick (Based on Adaptive Landscape/Portrait Base FOV!)
    const baseFov = getAdaptiveBaseFov();
    const scopeFov = G.player.activeBioGun ? 38 : (G.player.activeWeapon === "ak47" ? 30 : G.player.activeWeapon === "rpg" ? 36 : 42);
    const targetFov = G.player.scopeActive
      ? scopeFov
      : (G.prefs.dynamicFov !== false && G.player.inCar && !G.inInterior)
        ? (baseFov + Math.min(14, Math.abs(G.player.speed) * 6.5 + (nosActive ? 4.5 : 0)))
        : baseFov;
    if (Math.abs((G.player.curFov || baseFov) - targetFov) > 0.08) {
      G.player.curFov = (G.player.curFov || baseFov) + (targetFov - (G.player.curFov || baseFov)) * 0.12;
      G.camera.fov = G.player.curFov;
      G.camera.updateProjectionMatrix();
    }

    const showCockpit = !!(G.player.inCar && !G.inInterior && G.player.camMode === 1 && G.cockpitMesh);
    if (G.cockpitMesh) G.cockpitMesh.visible = showCockpit;
    if (showCockpit) {
      const ck = G.cockpitMesh;
      const ckUd = ck.userData || {};
      const ckScale = isTinyCarCam ? 0.16 : 1.0;
      ck.scale.setScalar(ckScale);
      const vibY = (Math.abs(G.player.speed) > 0.1 ? Math.sin(frame * 0.55) * 0.008 : Math.sin(frame * 0.18) * 0.003) * ckScale;
      const wp = G.player._ckWorldPos || { x: G.player.x, y: G.player.y + 1.56, z: G.player.z, ry: G.player.rotY };
      ck.position.set(wp.x, wp.y + vibY, wp.z);
      ck.rotation.order = "YXZ";
      ck.rotation.set(-G.player.carPitch - G.player.bodyDive * 0.45, wp.ry + Math.PI, -G.player.bikeLean - G.player.bodyRoll * 0.45);

      if (ckUd.steeringPivot) {
        const mode = ckUd.steerMode || "wheel";
        if (mode === "bar") ckUd.steeringPivot.rotation.y = G.player.steerAngle * 0.72;
        else if (mode === "stick") {
          ckUd.steeringPivot.rotation.z = -G.player.steerAngle * 0.65;
          ckUd.steeringPivot.rotation.x = Math.max(-0.35, Math.min(0.35, -(G.player.vy || 0) * 0.75));
        } else {
          // 1:1 smooth 3D Steering Wheel & Driver Hands synced with Dr. Driving Touch Wheel!
          const wheelRad = G.steerWheel.active ? (-G.steerWheel.deg * Math.PI / 180) : (G.player.steerAngle * 3.8);
          ckUd.steeringPivot.rotation.z += (wheelRad - ckUd.steeringPivot.rotation.z) * 0.35;
        }
      }

      // === v41.0 LIVE 3D BRAKE & GAS PEDALS + ANIMATED DRIVER FOOT PRESSING THEM! ===
      const pressingGas   = !!(G.keys["w"] || G.keys["arrowup"] || G.touchCar.gas);
      const pressingBrake = !!(G.keys["s"] || G.keys["arrowdown"] || G.touchCar.brake || G.touchCar.drift);
      if (ckUd.gasPedalPivot) {
        const targetGasRot = pressingGas ? -0.44 : 0.0;
        ckUd.gasPedalPivot.rotation.x += (targetGasRot - ckUd.gasPedalPivot.rotation.x) * 0.28;
      }
      if (ckUd.brakePedalPivot) {
        const targetBrkRot = pressingBrake ? -0.42 : 0.0;
        ckUd.brakePedalPivot.rotation.x += (targetBrkRot - ckUd.brakePedalPivot.rotation.x) * 0.28;
      }
      if (ckUd.rightFootPivot) {
        // Right leg & shoe physically shifts left to Brake Pedal (-0.07) or right to Gas Pedal (+0.13) & pushes down!
        const targetFootX = pressingBrake ? -0.06 : 0.13;
        const targetFootRotX = (pressingBrake || pressingGas) ? 0.22 : 0.0;
        const targetFootZ = (pressingBrake || pressingGas) ? -0.49 : -0.42;
        ckUd.rightFootPivot.position.x += (targetFootX - ckUd.rightFootPivot.position.x) * 0.26;
        ckUd.rightFootPivot.position.z += (targetFootZ - ckUd.rightFootPivot.position.z) * 0.26;
        ckUd.rightFootPivot.rotation.x += (targetFootRotX - ckUd.rightFootPivot.rotation.x) * 0.26;
      }
      // Smoothly animate 3D Gear Shifter Stick between P / R / N / D!
      if (ckUd.gearStickPivot) {
        const gAng = { P: -0.36, R: -0.14, N: 0.06, D: 0.30 }[G.player.gear || "D"] || 0.30;
        ckUd.gearStickPivot.rotation.x += (gAng - ckUd.gearStickPivot.rotation.x) * 0.25;
      }
      // Smoothly sweep 3D Windshield Wipers when ON!
      if (ckUd.wiperPivotL && ckUd.wiperPivotR) {
        if (G.player.wipersOn) {
          G.player.wiperPhase = (G.player.wiperPhase || 0) + 0.095;
          const sweep = -1.35 + ((Math.sin(G.player.wiperPhase) * 0.5 + 0.5) * 1.45);
          ckUd.wiperPivotL.rotation.z = sweep;
          ckUd.wiperPivotR.rotation.z = sweep;
        } else {
          ckUd.wiperPivotL.rotation.z += (-1.35 - ckUd.wiperPivotL.rotation.z) * 0.15;
          ckUd.wiperPivotR.rotation.z += (-1.35 - ckUd.wiperPivotR.rotation.z) * 0.15;
        }
      }
      // Live Sweeping 3D Speedometer & RPM Needles + Animated 3D Radio Equalizer Bars!
      const spdFrac = Math.min(1, Math.abs(G.player.speed || 0) / Math.max(0.6, G.player.inCar.speed || 1.4));
      if (ckUd.speedoNeedle) ckUd.speedoNeedle.rotation.z = 1.9 - spdFrac * 3.8;
      if (ckUd.rpmNeedle) {
        const rpmFrac = Math.min(1, 0.14 + (spdFrac * 0.85) % 0.72 + (nosActive ? 0.25 : 0));
        ckUd.rpmNeedle.rotation.z = 1.9 - rpmFrac * 3.6;
      }
      if (ckUd.radioScreenMat) ckUd.radioScreenMat.color.setHex(G.player.radioOn ? 0x0ea5e9 : 0x0f172a);
      if (ckUd.radioEqBars && ckUd.radioEqBars.length) {
        for (let eb = 0; eb < ckUd.radioEqBars.length; eb++) {
          const bar = ckUd.radioEqBars[eb];
          bar.scale.y = G.player.radioOn ? (0.25 + Math.abs(Math.sin(frame * 0.22 + eb * 1.15)) * 0.85) : 0.12;
        }
      }

      // Blinking Turn Signal / Hazard Lamps + Headlight Indicator on 3D Dashboard!
      const blinkOn = (Math.floor(frame / 18) % 2 === 0);
      if (G.player.turnSignal && frame % 18 === 1) playSFX("jump"); // Crisp indicator tick!
      if (ckUd.dashIndL) ckUd.dashIndL.visible = blinkOn && (G.player.turnSignal === "left" || G.player.turnSignal === "hazard");
      if (ckUd.dashIndR) ckUd.dashIndR.visible = blinkOn && (G.player.turnSignal === "right" || G.player.turnSignal === "hazard");
      if (ckUd.dashHlLamp) ckUd.dashHlLamp.visible = !!(G.player.headlightsOn || G.isNightCached);

      if (G.vehicleMesh) G.vehicleMesh.visible = !!ckUd.isBike;
    } else if (G.vehicleMesh) {
      G.vehicleMesh.visible = true;
    }

    if (G.camShake > 0.01) {
      G.camera.position.x += (Math.random() - 0.5) * G.camShake;
      G.camera.position.y += (Math.random() - 0.5) * G.camShake * 0.65;
      G.camShake *= 0.82;
    } else {
      G.camShake = 0;
    }

    if (G.regionId === "miniworld" && G.miniWorldObj && G.miniWorldObj.ultaShrine && G.miniWorldObj.ultaShrine.active && !G.animSeq) {
      G.camera.rotation.z += Math.sin(frame * 0.025) * 0.055;
    }
    if (G.skyDome) G.skyDome.position.copy(G.camera.position);
    if (G.isMobileDevice && G.renderer.shadowMap.enabled && frame % 2 === 0) G.renderer.shadowMap.needsUpdate = true;
    G.renderer.render(G.scene, G.camera);

    // === v41.0 DR. DRIVING LIVE 3D REAR-VIEW MIRROR RENDER PASS (Zero GPU cost when toggled OFF!) ===
    if (showCockpit && G.player.rearMirrorOn && G.rearCam && G.player.inCar && G.player.inCar.cat !== "air") {
      const rmEl = document.getElementById("rearMirrorFrame");
      if (rmEl && rmEl.style.display !== "none") {
        const rect = rmEl.getBoundingClientRect();
        const cw = window.innerWidth, ch = window.innerHeight;
        if (rect.width > 12 && rect.height > 12 && cw > 0 && ch > 0) {
          const rx = Math.round(rect.left + 3), ry = Math.round(ch - rect.bottom + 3);
          const rw = Math.max(10, Math.round(rect.width - 6)), rh = Math.max(10, Math.round(rect.height - 6));
          const ryCar = G.player.rotY;
          const scM = isTinyCarCam ? 0.16 : 1.0;
          const mirH = (G.player.inCar.bus ? 3.3 : G.player.inCar.monster ? 3.1 : 1.85) * scM;
          const backD = (G.player.inCar.bus ? 5.6 : G.player.inCar.bike ? 1.8 : 3.2) * scM;
          const mx = G.player.x - Math.sin(ryCar) * backD;
          const mz = G.player.z - Math.cos(ryCar) * backD;
          const my = G.player.y + mirH;

          G.rearCam.aspect = rw / rh;
          G.rearCam.updateProjectionMatrix();
          G.rearCam.position.set(mx, my, mz);
          G.rearCam.lookAt(mx - Math.sin(ryCar) * 35, my - 0.55 * scM, mz - Math.cos(ryCar) * 35);

          const prevCkVis = G.cockpitMesh.visible;
          const prevVehVis = G.vehicleMesh ? G.vehicleMesh.visible : false;
          G.cockpitMesh.visible = false;
          if (G.vehicleMesh) G.vehicleMesh.visible = false;

          G.renderer.autoClear = false;
          G.renderer.setScissorTest(true);
          G.renderer.setScissor(rx, ry, rw, rh);
          G.renderer.setViewport(rx, ry, rw, rh);
          G.renderer.clearDepth();
          G.renderer.render(G.scene, G.rearCam);
          G.renderer.setScissorTest(false);
          G.renderer.setViewport(0, 0, cw, ch);
          G.renderer.autoClear = true;

          G.cockpitMesh.visible = prevCkVis;
          if (G.vehicleMesh) G.vehicleMesh.visible = prevVehVis;
        }
      }
    }

    // v41.0 Next-Gen Rotating Dynamic-Zoom GPS Radar Minimap!
    if (mctx && frame % 3 === 0) {
      const mw = miniCanvas.width, mh = miniCanvas.height;
      const nav = getActiveNavTheme();
      const reg = getRegion();
      const px = G.inInterior ? G.exteriorSavedPos.x : G.player.x;
      const pz = G.inInterior ? G.exteriorSavedPos.z : G.player.z;
      const heading = G.player.inCar ? G.player.rotY : (G.player.camYaw + Math.PI);
      const rotateRadar = (G.prefs.minimapRotate !== false);

      // Speed-adaptive zoom: wider view when driving fast, crisp close view on foot!
      const spdFactor = Math.min(1, Math.abs(G.player.speed || 0) / 1.45);
      const scale = rotateRadar ? (0.34 - spdFactor * 0.11) : 1.0;

      mctx.clearRect(0, 0, mw, mh);
      mctx.fillStyle = G.regionId === "hyper" ? "#07041c" : nav.radarBg;
      mctx.fillRect(0, 0, mw, mh);

      mctx.save();
      let toMx, toMz;
      if (rotateRadar) {
        mctx.translate(mw / 2, mh * 0.58);
        mctx.rotate(heading - Math.PI);
        toMx = wx => (wx - px) * scale;
        toMz = wz => (wz - pz) * scale;
      } else {
        toMx = wx => ((wx + WORLD_LIMIT) / (WORLD_LIMIT * 2)) * mw;
        toMz = wz => ((wz + WORLD_LIMIT) / (WORLD_LIMIT * 2)) * mh;
      }

      // Roads
      mctx.strokeStyle = nav.radarRoad;
      mctx.lineWidth = rotateRadar ? 3.5 : 1.5;
      (reg.roadLines || []).forEach(r => {
        mctx.beginPath(); mctx.moveTo(toMx(-WORLD_LIMIT), toMz(r)); mctx.lineTo(toMx(WORLD_LIMIT), toMz(r)); mctx.stroke();
        mctx.beginPath(); mctx.moveTo(toMx(r), toMz(-WORLD_LIMIT)); mctx.lineTo(toMx(r), toMz(WORLD_LIMIT)); mctx.stroke();
      });

      // Buildings & Special POIs
      (reg.buildings || []).forEach(b => {
        const bx = toMx(b.x), bz = toMz(b.z);
        if (b.type === "airport" || b.type === "space_center" || b.type === "hq_labs") {
          mctx.fillStyle = b.type === "airport" ? "#38bdf8" : b.type === "space_center" ? "#f97316" : "#22c55e";
          mctx.beginPath(); mctx.arc(bx, bz, 3.2, 0, Math.PI * 2); mctx.fill();
        } else {
          mctx.fillStyle = "rgba(148, 163, 184, 0.36)";
          mctx.fillRect(bx - 2, bz - 2, 4, 4);
        }
      });

      // Parked Vehicles
      (G.player.parkedVehicles || []).forEach(pv => {
        if ((pv.region || "xyrox") === G.regionId) {
          mctx.fillStyle = "#38bdf8"; mctx.fillRect(toMx(pv.x) - 2.2, toMz(pv.z) - 2.2, 4.4, 4.4);
        }
      });

      // Multiplayer Friends
      Object.values(G.worldState.players || {}).forEach(fp => {
        if (!fp || fp.name === G.player.name || (fp.region || "xyrox") !== G.regionId) return;
        mctx.fillStyle = "#4ade80"; mctx.beginPath(); mctx.arc(toMx(fp.x || 0), toMz(fp.z || 0), 2.8, 0, Math.PI * 2); mctx.fill();
      });

      // Active Glowing GPS Route
      if (G.waypoint && G.navRoutePts.length > 1 && !G.taxiJob.active) {
        mctx.strokeStyle = nav.routeCss; mctx.lineWidth = 3; mctx.lineCap = "round"; mctx.lineJoin = "round";
        mctx.beginPath(); mctx.moveTo(toMx(G.navRoutePts[0].x), toMz(G.navRoutePts[0].z));
        for (let i = 1; i < G.navRoutePts.length; i++) mctx.lineTo(toMx(G.navRoutePts[i].x), toMz(G.navRoutePts[i].z));
        mctx.stroke();
      }
      if (G.waypoint) {
        const pulseR = 4.5 + Math.sin(frame * 0.14) * 1.4;
        mctx.strokeStyle = nav.routeCss; mctx.lineWidth = 2;
        mctx.beginPath(); mctx.arc(toMx(G.waypoint.x), toMz(G.waypoint.z), pulseR, 0, Math.PI * 2); mctx.stroke();
      }

      // Active Taxi Route
      if (G.taxiJob.active && G.taxiRoutePts.length > 1) {
        mctx.strokeStyle = "#22c55e"; mctx.lineWidth = 3; mctx.lineCap = "round"; mctx.lineJoin = "round";
        mctx.beginPath(); mctx.moveTo(toMx(G.taxiRoutePts[0].x), toMz(G.taxiRoutePts[0].z));
        for (let i = 1; i < G.taxiRoutePts.length; i++) mctx.lineTo(toMx(G.taxiRoutePts[i].x), toMz(G.taxiRoutePts[i].z));
        mctx.stroke();
      }
      if (G.taxiJob.active) {
        const tt = G.taxiJob.stage === "pickup" ? G.taxiJob.pickup : G.taxiJob.dropoff;
        if (tt) { mctx.fillStyle = G.taxiJob.stage === "pickup" ? "#facc15" : "#22c55e"; mctx.beginPath(); mctx.arc(toMx(tt.x), toMz(tt.z), 4.2, 0, Math.PI * 2); mctx.fill(); }
      }

      // Player Directional Arrow
      mctx.save();
      mctx.translate(toMx(px), toMz(pz));
      if (!rotateRadar) mctx.rotate(-heading + Math.PI);
      mctx.fillStyle = nav.playerFill; mctx.strokeStyle = "#020617"; mctx.lineWidth = 1.6;
      mctx.beginPath(); mctx.moveTo(0, -6.5); mctx.lineTo(4.8, 5.2); mctx.lineTo(0, 2.5); mctx.lineTo(-4.8, 5.2); mctx.closePath();
      mctx.fill(); mctx.stroke();
      mctx.restore();
      mctx.restore();

      // Compass N Indicator on Radar Edge
      const nAng = rotateRadar ? (heading - Math.PI) : 0;
      const nx = mw / 2 + Math.sin(nAng) * (mw * 0.41);
      const ny = mh / 2 - Math.cos(nAng) * (mh * 0.40);
      mctx.fillStyle = "rgba(2, 6, 23, 0.85)"; mctx.beginPath(); mctx.arc(nx, ny, 7.5, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = nav.accentCss; mctx.lineWidth = 1.2; mctx.stroke();
      mctx.fillStyle = "#fff"; mctx.font = "bold 8.5px sans-serif"; mctx.textAlign = "center"; mctx.textBaseline = "middle";
      mctx.fillText("N", nx, ny + 0.5);
      mctx.textAlign = "left"; mctx.textBaseline = "alphabetic";
    }
    if (frame % 15 === 0) { updateHUD(); if (MP) { MP.updateSquadHud(); MP.updateLobbyBanner(); } }
  }

  function safeBoot3D() {
    try {
      init3DScene();
    } catch (err) {
      console.error("Xyrox v41.0 init3DScene error:", err);
      const ltxt = document.getElementById("introLoadText");
      if (ltxt) {
        ltxt.style.color = "#fca5a5";
        ltxt.textContent = "3D Startup Error: " + (err && err.message ? err.message : String(err));
      }
    }
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", safeBoot3D); else safeBoot3D();
})();
