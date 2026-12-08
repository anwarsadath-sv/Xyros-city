// ============================================================
// ANWAR'S XYROX CITY v21.4 — CLASSIC v20 CHARACTERS + WARDROBE
// Authentic v20 Boxy Characters equipped with Full Wardrobe:
// Hoodies, Dresses, Jackets, Hairstyles, Shoes, Watches & 3D Studio
// ============================================================

window.XyroxWardrobe = (function() {

  const OUTFITS = {
    male: [
      { id: "classic",     name: "Classic Xyrox Jacket",    tag: "Original v20",       desc: "Iconic v20 zip jacket with crisp white collar, waist belt & metallic buckle" },
      { id: "hoodie",      name: "Street Oversized Hoodie", tag: "3D Hood + Pocket",   desc: "Relaxed streetwear hoodie with 3D hood, kangaroo pocket & drawstrings" },
      { id: "tech_hoodie", name: "Cyber Tech Hoodie",       tag: "Neon Trim + Hood",   desc: "Two-tone athletic tech hoodie with glowing cyan chest zip & 3D hood" },
      { id: "bomber",      name: "Varsity Bomber Jacket",   tag: "Layered Street",     desc: "Contrasting white sleeves, ribbed collar, metallic zip & inner tee" },
      { id: "blazer",      name: "Executive Luxury Suit",   tag: "VIP Tailored",       desc: "Structured blazer lapels, crisp shirt, tie & tailored trousers" },
      { id: "tshirt",      name: "Athletic Street Tee",     tag: "Short Sleeve",       desc: "Classic short-sleeve tee with sporty chest stripe & joggers" },
      { id: "tactical",    name: "Urban Tactical Vest",     tag: "Armored Rig",        desc: "Utility chest rig with shoulder straps, pouches & tactical pants" }
    ],
    female: [
      { id: "classic_f",        name: "Classic Xyrox Tunic",    tag: "Original v20",      desc: "Iconic v20 female jacket-tunic with white collar, belt & flared skirt" },
      { id: "crop_hoodie",      name: "Cropped Street Hoodie",  tag: "3D Hood + Crop",    desc: "Trendy cropped hoodie with 3D hood, drawstrings & high-waist bottoms" },
      { id: "oversized_hoodie", name: "Cozy Oversized Hoodie",  tag: "Long Hoodie",       desc: "Plush oversized hoodie with front pocket, 3D hood & sleek pants" },
      { id: "skater_dress",     name: "Flared Skater Dress",    tag: "Chic Dress",        desc: "Short-sleeve dress with waist sash & gracefully flared skirt" },
      { id: "evening_gown",     name: "Glam Cocktail Dress",    tag: "Satin Shimmer",     desc: "Luxury sleeveless evening dress with satin sheen & gold waist belt" },
      { id: "jacket_skirt",     name: "Cropped Jacket & Skirt", tag: "Street Chic",       desc: "Tailored cropped jacket over inner white top paired with skirt" },
      { id: "sporty_set",       name: "Athleisure Crop Set",    tag: "Sporty Fit",        desc: "Fitted athletic crop top with side-striped joggers" }
    ]
  };

  const HAIRS = {
    male: [
      { id: "classic_m", name: "Classic Xyrox Cut",  tag: "Original v20" },
      { id: "fade",      name: "Modern Taper Fade",  tag: "Clean Quiff" },
      { id: "spiky",     name: "Street Spiky",       tag: "Edgy Volume" },
      { id: "messy",     name: "Messy Textured",     tag: "Tousled Flow" },
      { id: "slick",     name: "Executive Slick",    tag: "Swept Back" },
      { id: "curly",     name: "Curly Top Fade",     tag: "Textured Curls" },
      { id: "manbun",    name: "Top Knot / Man Bun", tag: "Undercut Bun" }
    ],
    female: [
      { id: "classic_f",  name: "Classic Long Ponytail", tag: "Original v20" },
      { id: "wavy_long",  name: "Long Wavy Cascade",     tag: "Flowing Waves" },
      { id: "ponytail",   name: "High Sleek Ponytail",   tag: "Sporty Chic" },
      { id: "bob",        name: "Chic Layered Bob",      tag: "Modern Cut" },
      { id: "twin_buns",  name: "Space Twin Buns",       tag: "Playful Style" },
      { id: "top_bun",    name: "Elegant High Bun",      tag: "Classic Updo" },
      { id: "side_sweep", name: "Glam Side Waves",       tag: "Voluminous" }
    ]
  };

  const SHOES = {
    male: [
      { id: "classic_s", name: "Classic Xyrox Sneakers", tag: "Original v20" },
      { id: "hightop",   name: "High-Top Sneakers",      tag: "Street Classic" },
      { id: "runner",    name: "Pro Air Runners",        tag: "Cushioned Sole" },
      { id: "boots",     name: "Urban Combat Boots",     tag: "Rugged Lug" },
      { id: "chunky",    name: "Designer Trainers",      tag: "Chunky Sole" },
      { id: "loafer",    name: "Luxury Loafers",         tag: "Gold Buckle" }
    ],
    female: [
      { id: "classic_sf", name: "Classic Xyrox Sneakers", tag: "Original v20" },
      { id: "platform",   name: "Platform Sneakers",      tag: "Elevated White" },
      { id: "heels",      name: "Stylish Pumps",          tag: "Glossy Heel" },
      { id: "ankle_boot", name: "Chic Ankle Boots",       tag: "Zip Accent" },
      { id: "runner_f",   name: "Sporty Air Runners",     tag: "Active Trim" },
      { id: "flats",      name: "Classic Bow Flats",      tag: "Sleek Comfort" }
    ]
  };

  const WATCHES = {
    male: [
      { id: "none",         name: "No Watch",          tag: "Classic v20" },
      { id: "smart",        name: "Cyber Smartwatch",  tag: "Glowing OLED" },
      { id: "gold_chrono",  name: "24K Gold Chrono",   tag: "Luxury Metal" },
      { id: "silver_diver", name: "Titanium Diver",    tag: "Sapphire Dial" },
      { id: "sport_band",   name: "Neon Sport Chrono", tag: "Luminous" }
    ],
    female: [
      { id: "none",           name: "No Watch",            tag: "Classic v20" },
      { id: "rose_slim",      name: "Rose-Gold Slim",      tag: "Mesh Strap" },
      { id: "smart_f",        name: "Smart Fitness Watch", tag: "Glowing OLED" },
      { id: "diamond_bangle", name: "Diamond Bangle",      tag: "Crystal Shine" },
      { id: "gold_mini",      name: "Mini Gold Classic",   tag: "Pearl Dial" }
    ]
  };

  const PALETTES = {
    outfit: [
      "#38bdf8", "#0ea5e9", "#6366f1", "#a855f7", "#ec4899", "#f43f5e",
      "#ef4444", "#f97316", "#facc15", "#22c55e", "#14b8a6", "#f8fafc", "#1e293b", "#09090b"
    ],
    pants: [
      "#0f172a", "#1e293b", "#1e3a8a", "#334155", "#3f3f46", "#78350f", "#4c1d95", "#f1f5f9"
    ],
    hair: [
      "#18181b", "#291811", "#5c3317", "#92400e", "#d97706", "#eab308", "#991b1b", "#cbd5e1", "#2563eb", "#ec4899"
    ],
    shoe: [
      "#09090b", "#be123c", "#f8fafc", "#dc2626", "#2563eb", "#facc15", "#ec4899", "#10b981", "#f97316"
    ],
    skin: [
      "#fde2cc", "#f9d0b4", "#f5c6a5", "#f2bc94", "#e09f74", "#b87449", "#7c4728"
    ]
  };

  const NAV_STYLES = {
    cyber: {
      id: "cyber", name: "CYBER HOLOGRAM",
      routeHex: 0x00e5ff, edgeHex: 0xbae6fd, routeCss: "#00e5ff", glowCss: "rgba(0, 229, 255, 0.55)",
      beaconHex: 0x38bdf8, radarBg: "#061022", radarRoad: "rgba(56, 189, 248, 0.42)", radarBorder: "#38bdf8",
      playerFill: "#facc15", badgeBg: "linear-gradient(135deg, rgba(6,18,38,0.92), rgba(12,42,74,0.88))", accentCss: "#38bdf8"
    },
    emerald: {
      id: "emerald", name: "HYPER EMERALD",
      routeHex: 0x22c55e, edgeHex: 0x86efac, routeCss: "#22c55e", glowCss: "rgba(34, 197, 94, 0.55)",
      beaconHex: 0x4ade80, radarBg: "#061b12", radarRoad: "rgba(74, 222, 128, 0.40)", radarBorder: "#22c55e",
      playerFill: "#facc15", badgeBg: "linear-gradient(135deg, rgba(5,26,18,0.92), rgba(14,68,42,0.88))", accentCss: "#4ade80"
    },
    gold: {
      id: "gold", name: "ROYAL VIP GOLD",
      routeHex: 0xfacc15, edgeHex: 0xfef08a, routeCss: "#facc15", glowCss: "rgba(250, 204, 21, 0.58)",
      beaconHex: 0xf59e0b, radarBg: "#141006", radarRoad: "rgba(250, 204, 21, 0.36)", radarBorder: "#facc15",
      playerFill: "#ffffff", badgeBg: "linear-gradient(135deg, rgba(24,18,6,0.94), rgba(66,44,8,0.88))", accentCss: "#facc15"
    },
    tactical: {
      id: "tactical", name: "TACTICAL STEALTH",
      routeHex: 0xf43f5e, edgeHex: 0xfda4af, routeCss: "#fb7185", glowCss: "rgba(244, 63, 94, 0.55)",
      beaconHex: 0xf43f5e, radarBg: "#0d0d12", radarRoad: "rgba(226, 232, 240, 0.35)", radarBorder: "#f43f5e",
      playerFill: "#38bdf8", badgeBg: "linear-gradient(135deg, rgba(16,12,18,0.94), rgba(68,14,28,0.88))", accentCss: "#fb7185"
    }
  };

  function getNavStyle(id) { return NAV_STYLES[id] || NAV_STYLES.cyber; }

  // Default customization matches the EXACT beloved v20 character look!
  function getDefaultCustomization(gender = "male", outfitColor = "", isVIP = false) {
    const g = (gender === "female") ? "female" : "male";
    if (g === "female") {
      return {
        outfit: "classic_f",
        hair: "classic_f",
        shoes: "classic_sf",
        watch: "none",
        outfitColor: outfitColor || (isVIP ? "#facc15" : "#ec4899"),
        pantsColor: isVIP ? "#0f172a" : "#1e293b",
        hairColor: "#291811",
        shoeColor: "#be123c",
        skinTone: isVIP ? "#f2bc94" : "#f9d0b4"
      };
    }
    return {
      outfit: "classic",
      hair: "classic_m",
      shoes: "classic_s",
      watch: isVIP ? "gold_chrono" : "none",
      outfitColor: outfitColor || (isVIP ? "#facc15" : "#38bdf8"),
      pantsColor: isVIP ? "#0f172a" : "#1e3a8a",
      hairColor: "#18181b",
      shoeColor: "#09090b",
      skinTone: isVIP ? "#f2bc94" : "#f5c6a5"
    };
  }

  function normalizeCustomization(raw, gender = "male", outfitColor = "", isVIP = false) {
    const g = (gender === "female") ? "female" : "male";
    const def = getDefaultCustomization(g, outfitColor, isVIP);
    const src = (raw && typeof raw === "object") ? raw : {};
    const validId = (list, val, fallback) => list.some(x => x.id === val) ? val : fallback;
    return {
      outfit: validId(OUTFITS[g], src.outfit, def.outfit),
      hair: validId(HAIRS[g], src.hair, def.hair),
      shoes: validId(SHOES[g], src.shoes, def.shoes),
      watch: validId(WATCHES[g], src.watch, def.watch),
      outfitColor: src.outfitColor || outfitColor || def.outfitColor,
      pantsColor: src.pantsColor || def.pantsColor,
      hairColor: src.hairColor || def.hairColor,
      shoeColor: src.shoeColor || def.shoeColor,
      skinTone: src.skinTone || def.skinTone
    };
  }

  // City NPCs keep the authentic v20 look with tasteful variety of outfits & styles
  function getRandomNpcCustomization(seed = 1, gender = "male", forcedColor = "") {
    const g = (gender === "female") ? "female" : "male";
    const s = Math.abs(Math.floor(seed)) || 1;
    // Half of NPCs wear classic v20 outfit, others wear hoodies/dresses/jackets on the same v20 body!
    const outfitPool = g === "female"
      ? ["classic_f", "classic_f", "crop_hoodie", "oversized_hoodie", "skater_dress", "jacket_skirt"]
      : ["classic", "classic", "hoodie", "bomber", "tshirt", "tech_hoodie"];
    const hairPool = g === "female"
      ? ["classic_f", "classic_f", "wavy_long", "ponytail", "bob"]
      : ["classic_m", "classic_m", "fade", "spiky", "slick"];
    const shoePool = g === "female"
      ? ["classic_sf", "classic_sf", "platform", "runner_f"]
      : ["classic_s", "classic_s", "hightop", "runner"];
    return {
      outfit: outfitPool[s % outfitPool.length],
      hair: hairPool[(s * 3) % hairPool.length],
      shoes: shoePool[(s * 5) % shoePool.length],
      watch: "none",
      outfitColor: forcedColor || PALETTES.outfit[(s * 7) % PALETTES.outfit.length],
      pantsColor: g === "female" ? "#1e293b" : "#1e3a8a",
      hairColor: g === "female" ? "#291811" : "#18181b",
      shoeColor: g === "female" ? "#be123c" : "#09090b",
      skinTone: g === "female" ? "#f9d0b4" : "#f5c6a5"
    };
  }

  // ---------------- LIVE 3D WARDROBE STUDIO PREVIEW ----------------
  const preview = {
    renderer: null, scene: null, camera: null, charMesh: null, platform: null,
    rotY: 0.35, camPreset: "full", dragging: false, lastX: 0, rafId: 0, active: false, tickCount: 0
  };

  function initPreview(canvasEl) {
    if (!canvasEl || typeof THREE === "undefined") return;
    if (preview.renderer && preview.renderer.domElement === canvasEl) return;

    const w = canvasEl.clientWidth || 280;
    const h = canvasEl.clientHeight || 340;
    preview.scene = new THREE.Scene();
    preview.scene.background = new THREE.Color(0x091224);

    preview.camera = new THREE.PerspectiveCamera(36, w / Math.max(1, h), 0.1, 40);
    preview.camera.position.set(0, 2.05, 6.2);
    preview.camera.lookAt(0, 1.72, 0);

    try {
      preview.renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: false, powerPreference: "low-power" });
    } catch (e) {
      console.warn("Wardrobe 3D preview renderer fallback:", e);
      return;
    }
    preview.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    preview.renderer.setSize(w, h, false);
    if (THREE.ACESFilmicToneMapping) {
      preview.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      preview.renderer.toneMappingExposure = 1.15;
    }

    const hemi = new THREE.HemisphereLight(0xe0f4ff, 0x1e293b, 0.95);
    const key = new THREE.DirectionalLight(0xfff6e0, 1.38); key.position.set(4, 7, 5);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.72); rim.position.set(-4.5, 4.5, -4);
    const fill = new THREE.DirectionalLight(0xf472b6, 0.25); fill.position.set(3.5, 2, -4);
    preview.scene.add(hemi, key, rim, fill);

    const platGrp = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.56, 0.22, 32),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.75 })
    );
    base.position.y = -0.11;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.035, 10, 48), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.01;
    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.0, 36),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    innerRing.rotation.x = -Math.PI / 2; innerRing.position.y = 0.015;
    platGrp.add(base, ring, innerRing);
    preview.scene.add(platGrp);
    preview.platform = platGrp;

    canvasEl.onpointerdown = (e) => { preview.dragging = true; preview.lastX = e.clientX; };
    window.addEventListener("pointermove", (e) => {
      if (!preview.dragging || !preview.active) return;
      const dx = e.clientX - preview.lastX;
      preview.lastX = e.clientX;
      preview.rotY += dx * 0.014;
    });
    window.addEventListener("pointerup", () => { preview.dragging = false; });
  }

  function setPreviewCamera(preset) { preview.camPreset = preset || "full"; }
  function rotatePreview(deltaRad) { preview.rotY += deltaRad; }

  function updatePreviewCharacter(gender, custom, glasses, isVIP) {
    const canvasEl = document.getElementById("wardrobePreviewCanvas");
    if (!canvasEl) return;
    initPreview(canvasEl);
    if (!preview.scene || !window.XyroxWorld3D) return;
    if (preview.charMesh) { preview.scene.remove(preview.charMesh); preview.charMesh = null; }
    const norm = normalizeCustomization(custom, gender, custom && custom.outfitColor, isVIP);
    const m = window.XyroxWorld3D.createDudeCharacter(norm.outfitColor, "", isVIP, glasses || "none", gender, norm);
    m.position.set(0, 0, 0);
    m.rotation.y = preview.rotY;
    preview.scene.add(m);
    preview.charMesh = m;
  }

  function startPreviewLoop() {
    if (preview.active) return;
    preview.active = true;
    const loop = () => {
      if (!preview.active) return;
      preview.rafId = requestAnimationFrame(loop);
      if (!preview.renderer || !preview.scene || !preview.camera) return;
      const canvasEl = preview.renderer.domElement;
      const w = canvasEl.clientWidth || 280;
      const h = canvasEl.clientHeight || 340;
      const pr = preview.renderer.getPixelRatio();
      if (canvasEl.width !== Math.round(w * pr) || canvasEl.height !== Math.round(h * pr)) {
        preview.renderer.setSize(w, h, false);
        preview.camera.aspect = w / Math.max(1, h);
        preview.camera.updateProjectionMatrix();
      }
      preview.tickCount++;
      if (!preview.dragging) preview.rotY += 0.0045;
      if (preview.charMesh) {
        preview.charMesh.rotation.y = preview.rotY;
        const p = preview.charMesh.userData.parts;
        if (p && p.upperBody) {
          const breath = Math.sin(preview.tickCount * 0.06) * 0.025;
          p.upperBody.position.y = 1.18 + breath;
          if (p.leftArm) p.leftArm.rotation.z = 0.04 + breath * 0.5;
          if (p.rightArm) p.rightArm.rotation.z = -0.04 - breath * 0.5;
        }
      }
      let ty = 2.05, tz = 6.1, ly = 1.65;
      if (preview.camPreset === "face") { ty = 2.98; tz = 2.7; ly = 2.85; }
      else if (preview.camPreset === "shoes") { ty = 0.72; tz = 2.85; ly = 0.42; }
      else if (preview.camPreset === "watch") { ty = 1.55; tz = 2.65; ly = 1.35; }
      preview.camera.position.y += (ty - preview.camera.position.y) * 0.14;
      preview.camera.position.z += (tz - preview.camera.position.z) * 0.14;
      preview.camera.lookAt(0, ly, 0);
      preview.renderer.render(preview.scene, preview.camera);
    };
    loop();
  }

  function stopPreviewLoop() {
    preview.active = false;
    if (preview.rafId) cancelAnimationFrame(preview.rafId);
    preview.rafId = 0;
  }

  return {
    OUTFITS, HAIRS, SHOES, WATCHES, PALETTES, NAV_STYLES,
    getNavStyle, getDefaultCustomization, normalizeCustomization, getRandomNpcCustomization,
    updatePreviewCharacter, startPreviewLoop, stopPreviewLoop, setPreviewCamera, rotatePreview
  };
})();
