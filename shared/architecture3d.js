
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v18.0
// AAA ARCHITECTURAL ENGINE: TONY STARK GLASS HYPER MANSION,
// REAL-LIFE MULTI-FLOOR HOMES, WORKING 3D GLASS ELEVATORS (LIFTS),
// 8 SCROLLABLE PREMIUM TEXTURES & CITY BUILDING STRUCTURAL UPGRADE
// ============================================================

window.XyroxArch3D = (function() {

  const WALL_TEXTURES = [
    { id: "stark_glass",      name: "Stark Glass & Titanium",  preview: "linear-gradient(135deg,#e0f2fe 0%,#0284c7 48%,#0f172a 100%)", rough: 0.12, metal: 0.72, desc: "Panoramic glass & brushed titanium" },
    { id: "italian_marble",   name: "Italian Carrara Marble",  preview: "linear-gradient(135deg,#ffffff 0%,#e2e8f0 55%,#cbd5e1 100%)", rough: 0.16, metal: 0.22, desc: "Polished white marble w/ gold inlay" },
    { id: "obsidian_gold",    name: "Obsidian & 24K Gold",     preview: "linear-gradient(135deg,#18181b 0%,#09090b 68%,#eab308 100%)", rough: 0.18, metal: 0.65, desc: "Luxury dark stone & 24K gold seams" },
    { id: "warm_cedar",       name: "Modern Cedar & Stone",    preview: "linear-gradient(135deg,#d97706 0%,#92400e 52%,#e2e8f0 100%)", rough: 0.42, metal: 0.12, desc: "Scandinavian timber slats & stucco" },
    { id: "travertine",       name: "Mediterranean Stone",     preview: "linear-gradient(135deg,#fef3c7 0%,#d6c29f 55%,#a89373 100%)", rough: 0.48, metal: 0.08, desc: "Warm luxury sandstone villa blocks" },
    { id: "cyber_neon",       name: "Hyper Cyber Titanium",    preview: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 58%,#38bdf8 100%)", rough: 0.20, metal: 0.80, desc: "Futuristic titanium & cyan seams" },
    { id: "terracotta",       name: "Royal Villa Plaster",     preview: "linear-gradient(135deg,#fdba74 0%,#ea580c 55%,#9a3412 100%)", rough: 0.56, metal: 0.06, desc: "Warm coastal luxury plaster finish" },
    { id: "minimal_concrete", name: "Architectural Concrete",  preview: "linear-gradient(135deg,#cbd5e1 0%,#94a3b8 55%,#475569 100%)", rough: 0.52, metal: 0.15, desc: "Clean designer architectural slabs" }
  ];

  const INTERIOR_MOODS = [
    { id: "daylight",    name: "Panoramic Daylight", amb: 0xf8fafc, pt1: 0xffffff, pt2: 0xbae6fd, led: 0x38bdf8 },
    { id: "warm_gold",   name: "Warm Chandelier",    amb: 0xfef3c7, pt1: 0xfde68a, pt2: 0xfb923c, led: 0xfacc15 },
    { id: "cyber_blue",  name: "Stark Tech Cyan",    amb: 0xe0f2fe, pt1: 0x7dd3fc, pt2: 0x38bdf8, led: 0x06b6d4 },
    { id: "sunset_rose", name: "Golden Sunset",      amb: 0xfed7aa, pt1: 0xfdba74, pt2: 0xf472b6, led: 0xf43f5e }
  ];

  function getMood(id) {
    return INTERIOR_MOODS.find(m => m.id === id) || INTERIOR_MOODS[0];
  }

  // ---------------- HIGH-RES 512x512 PREMIUM ARCHITECTURAL TEXTURE GENERATOR ----------------
  const texCache = new Map();

  function createArchTextureMaps(texId, wallHex = "#f8fafc", nightGlow = false) {
    const key = `${texId}_${wallHex}_${nightGlow ? 1 : 0}`;
    if (texCache.has(key)) return texCache.get(key);

    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");

    bx.fillStyle = "#b8b8b8"; bx.fillRect(0, 0, 512, 512);

    if (texId === "stark_glass") {
      // Floor-to-ceiling reflective panoramic glass curtain wall + brushed titanium structural beams
      const g = x.createLinearGradient(0, 0, 512, 512);
      if (nightGlow) { g.addColorStop(0, "#0b132b"); g.addColorStop(0.5, "#1d3557"); g.addColorStop(1, "#090d1a"); }
      else { g.addColorStop(0, "#f0f9ff"); g.addColorStop(0.42, "#7dd3fc"); g.addColorStop(0.75, "#0284c7"); g.addColorStop(1, "#0f172a"); }
      x.fillStyle = g; x.fillRect(0, 0, 512, 512);
      // Subtle tint overlay from user wall color
      x.fillStyle = wallHex; x.globalAlpha = 0.20; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      // Sleek architectural horizontal titanium slab bands
      for (let y = 0; y < 512; y += 170) {
        x.fillStyle = "#e2e8f0"; x.fillRect(0, y, 512, 18);
        x.fillStyle = "#475569"; x.fillRect(0, y + 18, 512, 4);
        bx.fillStyle = "#303030"; bx.fillRect(0, y, 512, 22);
      }
      // Vertical steel mullions + warm lit luxury interior depth at night
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 4; col++) {
          const px = col * 128 + 5, py = r * 170 + 24, pw = 118, ph = 142;
          if (nightGlow && (r + col) % 2 === 0) {
            const rg = x.createLinearGradient(px, py, px, py + ph);
            rg.addColorStop(0, "rgba(254,249,195,0.88)"); rg.addColorStop(0.65, "rgba(250,204,21,0.52)"); rg.addColorStop(1, "rgba(30,41,59,0.75)");
            x.fillStyle = rg; x.fillRect(px, py, pw, ph);
          } else {
            x.fillStyle = nightGlow ? "rgba(56,189,248,0.12)" : "rgba(255,255,255,0.34)";
            x.beginPath(); x.moveTo(px, py); x.lineTo(px + 68, py); x.lineTo(px, py + 84); x.fill();
          }
          x.fillStyle = "#1e293b"; x.fillRect(col * 128, 0, 6, 512);
          bx.fillStyle = "#262626"; bx.fillRect(col * 128, 0, 6, 512);
        }
      }
    } else if (texId === "italian_marble") {
      x.fillStyle = "#f8fafc"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.22; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      // Soft natural Carrara marble veins
      x.strokeStyle = "rgba(100,116,139,0.22)"; x.lineWidth = 3;
      for (let i = 0; i < 22; i++) {
        x.beginPath();
        const sy = (i * 27) % 512;
        x.moveTo(0, sy);
        x.bezierCurveTo(150, sy + ((i % 3) - 1) * 40, 340, sy - ((i % 2) * 35), 512, sy + 18);
        x.stroke();
      }
      // Polished marble slab joints with fine 24K gold inlay lines
      x.strokeStyle = "rgba(234,179,8,0.55)"; x.lineWidth = 3;
      bx.strokeStyle = "#484848"; bx.lineWidth = 4;
      for (let y = 0; y < 512; y += 128) {
        x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke();
        bx.beginPath(); bx.moveTo(0, y); bx.lineTo(512, y); bx.stroke();
      }
      for (let col = 0; col < 512; col += 128) {
        x.beginPath(); x.moveTo(col, 0); x.lineTo(col, 512); x.stroke();
        bx.beginPath(); bx.moveTo(col, 0); bx.lineTo(col, 512); bx.stroke();
      }
    } else if (texId === "obsidian_gold") {
      x.fillStyle = "#0f172a"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.16; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      // Luxury dark stone ashlar blocks with gleaming gold accent grooves
      for (let r = 0; r < 4; r++) {
        const off = (r % 2) * 64;
        for (let col = -1; col < 5; col++) {
          const sx = col * 128 + off, sy = r * 128;
          x.fillStyle = (r + col) % 2 === 0 ? "rgba(30,41,59,0.55)" : "rgba(9,9,11,0.55)";
          x.fillRect(sx + 3, sy + 3, 122, 122);
          x.strokeStyle = "rgba(250,204,21,0.52)"; x.lineWidth = 2; x.strokeRect(sx, sy, 128, 128);
          bx.strokeStyle = "#222222"; bx.lineWidth = 4; bx.strokeRect(sx, sy, 128, 128);
        }
      }
    } else if (texId === "warm_cedar") {
      x.fillStyle = "#b45309"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.25; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      // Warm architectural horizontal cedar wood slats + crisp plaster band
      for (let y = 0; y < 512; y += 24) {
        const shade = (y % 48 === 0) ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.14)";
        x.fillStyle = shade; x.fillRect(0, y, 512, 21);
        x.fillStyle = "#451a03"; x.fillRect(0, y + 21, 512, 3);
        bx.fillStyle = "#353535"; bx.fillRect(0, y + 21, 512, 3);
      }
    } else if (texId === "travertine") {
      x.fillStyle = "#e7d8c1"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.30; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      for (let r = 0; r < 8; r++) {
        const off = (r % 2) * 64;
        for (let col = -1; col < 5; col++) {
          const sx = col * 128 + off, sy = r * 64;
          x.fillStyle = ((r * 5 + col * 3) % 2 === 0) ? "rgba(255,255,255,0.10)" : "rgba(120,90,60,0.10)";
          x.fillRect(sx + 2, sy + 2, 124, 60);
          x.strokeStyle = "rgba(120,100,75,0.35)"; x.lineWidth = 2; x.strokeRect(sx, sy, 128, 64);
          bx.strokeStyle = "#484848"; bx.lineWidth = 3; bx.strokeRect(sx, sy, 128, 64);
        }
      }
    } else if (texId === "cyber_neon") {
      x.fillStyle = "#0b1120"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.18; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      x.strokeStyle = "rgba(56,189,248,0.65)"; x.lineWidth = 3;
      for (let y = 0; y < 512; y += 128) { x.strokeRect(6, y + 6, 500, 116); bx.strokeRect(6, y + 6, 500, 116); }
      x.fillStyle = "rgba(217,70,239,0.45)";
      for (let y = 62; y < 512; y += 128) x.fillRect(24, y, 464, 4);
    } else if (texId === "terracotta") {
      x.fillStyle = "#ea580c"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.42; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      for (let i = 0; i < 6000; i++) {
        x.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(80,30,10,0.08)";
        x.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
      }
      x.fillStyle = "rgba(255,255,255,0.65)"; x.fillRect(0, 0, 512, 10); x.fillRect(0, 252, 512, 8);
    } else {
      // Architectural minimal concrete
      x.fillStyle = "#cbd5e1"; x.fillRect(0, 0, 512, 512);
      x.fillStyle = wallHex; x.globalAlpha = 0.35; x.fillRect(0, 0, 512, 512); x.globalAlpha = 1.0;
      x.strokeStyle = "rgba(51,65,85,0.32)"; x.lineWidth = 3;
      for (let i = 0; i < 512; i += 128) {
        x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke();
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke();
        bx.strokeRect(i, 0, 128, 512);
      }
      // Subtle concrete tie-rod holes
      x.fillStyle = "rgba(30,41,59,0.45)";
      for (let r = 0; r < 4; r++) for (let col = 0; col < 4; col++) {
        x.beginPath(); x.arc(col * 128 + 20, r * 128 + 20, 4, 0, Math.PI * 2); x.fill();
        x.beginPath(); x.arc(col * 128 + 108, r * 128 + 20, 4, 0, Math.PI * 2); x.fill();
      }
    }

    // Add Crisp Modern Architectural Windows onto non-glass wall textures!
    if (texId !== "stark_glass") {
      for (let r = 0; r < 2; r++) {
        for (let col = 0; col < 2; col++) {
          const wx = 44 + col * 240, wy = 44 + r * 248, ww = 184, wh = 160;
          x.fillStyle = "#0f172a"; x.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
          bx.fillStyle = "#181818"; bx.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
          x.fillStyle = "#f8fafc"; x.fillRect(wx - 8, wy + wh + 2, ww + 16, 10);
          if (nightGlow) {
            const wg = x.createLinearGradient(wx, wy, wx, wy + wh);
            wg.addColorStop(0, "#fffbeb"); wg.addColorStop(0.55, "#fde047"); wg.addColorStop(1, "#f59e0b");
            x.fillStyle = wg; x.fillRect(wx, wy, ww, wh);
            x.fillStyle = "rgba(15,23,42,0.18)"; x.fillRect(wx, wy, 24, wh); x.fillRect(wx + ww - 24, wy, 24, wh);
          } else {
            const wg = x.createLinearGradient(wx, wy, wx + ww, wy + wh);
            wg.addColorStop(0, "#f0f9ff"); wg.addColorStop(0.45, "#38bdf8"); wg.addColorStop(1, "#075985");
            x.fillStyle = wg; x.fillRect(wx, wy, ww, wh);
            x.fillStyle = "rgba(255,255,255,0.44)";
            x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + 95, wy); x.lineTo(wx, wy + 95); x.fill();
          }
          x.fillStyle = "#1e293b"; x.fillRect(wx + ww / 2 - 3, wy, 6, wh);
        }
      }
    }

    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b);
    map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    const out = { map, bump };
    texCache.set(key, out);
    return out;
  }

  // ---------------- 1. TONY STARK-STYLE PANORAMIC GLASS HYPER MANSION EXTERIOR ----------------
  function createStarkHyperMansion3D(b, custom, poolWaterMat) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const cfg = Object.assign({
      wallTexture: "stark_glass", wallColor: "#f8fafc", roofColor: "#0f172a",
      glassColor: "#38bdf8", neonColor: "#38bdf8", interiorMood: "cyber_blue",
      floors: 3, hasPool: true, hasGarage: true, hasHelipad: true, hasGarden: true, hasNeon: true
    }, custom || {});

    const floors = Math.max(2, Math.min(3, Number(cfg.floors) || 3));
    const w = Math.max(b.w || 32, 34), d = Math.max(b.d || 24, 24);
    const flH = 6.6;
    const totalH = floors * flH;

    const texMeta = WALL_TEXTURES.find(t => t.id === cfg.wallTexture) || WALL_TEXTURES[0];
    const dayM = createArchTextureMaps(cfg.wallTexture || "stark_glass", cfg.wallColor, false);
    const nightM = createArchTextureMaps(cfg.wallTexture || "stark_glass", cfg.wallColor, true);
    const wallMapD = dayM.map.clone(); wallMapD.needsUpdate = true; wallMapD.repeat.set(3, floors);
    const wallMapN = nightM.map.clone(); wallMapN.needsUpdate = true; wallMapN.repeat.set(3, floors);
    const wallBump = dayM.bump.clone(); wallBump.needsUpdate = true; wallBump.repeat.set(3, floors);

    const wallMat = new THREE.MeshStandardMaterial({
      map: wallMapD, bumpMap: wallBump, bumpScale: 0.18,
      roughness: texMeta.rough, metalness: texMeta.metal, envMapIntensity: 1.85
    });
    const slabMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.wallColor || "#f8fafc"), roughness: 0.18, metalness: 0.35, envMapIntensity: 1.5 });
    const darkTitanium = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.roofColor || "#0f172a"), roughness: 0.22, metalness: 0.85, envMapIntensity: 1.7 });
    const panoGlass = new THREE.MeshStandardMaterial({
      color: new THREE.Color(cfg.glassColor || "#38bdf8"),
      roughness: 0.04, metalness: 0.92, transparent: true, opacity: 0.48, envMapIntensity: 2.1
    });
    const neonMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.neonColor || "#38bdf8") });
    const warmInteriorGlow = new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.32 });

    // Elevated Designer Marble & Stone Estate Podium
    const podium = new THREE.Mesh(new THREE.BoxGeometry(w + 26, 0.56, d + 24), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.22 }));
    podium.position.set(4, 0.28, 2); podium.receiveShadow = true; grp.add(podium);
    const marbleDeck = new THREE.Mesh(new THREE.BoxGeometry(w + 10, 0.16, d + 10), slabMat);
    marbleDeck.position.set(0, 0.62, 1.5); marbleDeck.receiveShadow = true; grp.add(marbleDeck);

    // === MULTI-TIER CANTILEVERED TONY STARK GLASS PAVILION ===
    for (let f = 0; f < floors; f++) {
      const fy = 0.70 + f * flH;
      const tierW = f === 0 ? w : (f === 1 ? w * 1.12 : w * 0.86); // Iconic Stark cantilevered overhang on Floor 2!
      const tierD = f === 0 ? d : (f === 1 ? d * 1.06 : d * 0.82);

      // Architectural Core Accent Wall (Back + Structural Side Blades)
      const backCore = new THREE.Mesh(new THREE.BoxGeometry(tierW * 0.88, flH - 0.5, 1.4), wallMat);
      backCore.position.set(0, fy + flH / 2, -tierD / 2 + 0.7); backCore.castShadow = true;
      const bladeL = new THREE.Mesh(new THREE.BoxGeometry(1.6, flH, tierD * 0.78), wallMat);
      bladeL.position.set(-tierW / 2 + 0.8, fy + flH / 2, -tierD * 0.06); bladeL.castShadow = true;
      const bladeR = bladeL.clone(); bladeR.position.x = tierW / 2 - 0.8;

      // Sweeping Floor-to-Ceiling Panoramic Glass Curtain Walls (Front + Wraparound!)
      const glassFront = new THREE.Mesh(new THREE.BoxGeometry(tierW - 0.6, flH - 0.65, 0.28), panoGlass);
      glassFront.position.set(0, fy + flH / 2, tierD / 2 - 0.2);
      const glassSideL = new THREE.Mesh(new THREE.BoxGeometry(0.28, flH - 0.65, tierD - 0.6), panoGlass);
      glassSideL.position.set(-tierW / 2 + 0.15, fy + flH / 2, 0);
      const glassSideR = glassSideL.clone(); glassSideR.position.x = tierW / 2 - 0.15;

      // Warm Glowing Interior Architectural Depth Layer (makes glass mansion look lived-in & rich!)
      const intBox = new THREE.Mesh(new THREE.BoxGeometry(tierW - 4.2, flH - 1.2, tierD - 4.2), warmInteriorGlow);
      intBox.position.set(0, fy + flH / 2, 0);

      // Crisp Cantilevered White/Titanium Floor Slab Overhang + Recessed LED Strip!
      const slab = new THREE.Mesh(new THREE.BoxGeometry(tierW + 3.2, 0.78, tierD + 3.6), slabMat);
      slab.position.set(0, fy + flH, 0.4); slab.castShadow = true; slab.receiveShadow = true;
      const ledRim = new THREE.Mesh(new THREE.BoxGeometry(tierW + 3.35, 0.18, tierD + 3.75), neonMat);
      ledRim.position.set(0, fy + flH - 0.34, 0.4); ledRim.visible = !!cfg.hasNeon;

      // Wrap-Around Transparent Glass Balcony Railing on Upper Floors!
      if (f > 0) {
        const railF = new THREE.Mesh(new THREE.BoxGeometry(tierW + 2.8, 1.35, 0.12), panoGlass);
        railF.position.set(0, fy + 0.85, tierD / 2 + 1.85);
        grp.add(railF);
      }

      // Vertical Sleek Structural Titanium Mullions
      for (let mx = -tierW * 0.4; mx <= tierW * 0.4; mx += tierW * 0.2) {
        const mul = new THREE.Mesh(new THREE.BoxGeometry(0.24, flH - 0.5, 0.36), darkTitanium);
        mul.position.set(mx, fy + flH / 2, tierD / 2 - 0.1);
        grp.add(mul);
      }
      grp.add(backCore, bladeL, bladeR, glassFront, glassSideL, glassSideR, intBox, slab, ledRim);
    }

    // === ICONIC TONY STARK OVERHEAD GLASS ATRIUM SKY-ROOF + STEEL RIBS! ===
    const roofY = 0.70 + totalH + 0.4;
    const skyGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, 0.22, d * 0.68), panoGlass);
    skyGlass.position.set(0, roofY + 0.35, 0);
    grp.add(skyGlass);
    for (let rx = -w * 0.34; rx <= w * 0.34; rx += w * 0.17) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.55, d * 0.72), darkTitanium);
      rib.position.set(rx, roofY + 0.52, 0); grp.add(rib);
    }

    // === VISIBLE EXTERIOR PANORAMIC GLASS ELEVATOR SHAFT (RISES ALL THE WAY UP!) ===
    const elX = -w * 0.34, elZ = -d * 0.42;
    const elShaft = new THREE.Mesh(new THREE.BoxGeometry(4.4, totalH + 2.6, 4.4), panoGlass);
    elShaft.position.set(elX, 0.7 + (totalH + 2.6) / 2, elZ);
    const elCap = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.7, 4.8), darkTitanium);
    elCap.position.set(elX, 0.7 + totalH + 2.9, elZ);
    const elGlowRailL = new THREE.Mesh(new THREE.BoxGeometry(0.16, totalH + 2.2, 0.16), neonMat);
    elGlowRailL.position.set(elX - 2.1, 0.7 + (totalH + 2.2) / 2, elZ + 2.1);
    const elGlowRailR = elGlowRailL.clone(); elGlowRailR.position.x = elX + 2.1;
    grp.add(elShaft, elCap, elGlowRailL, elGlowRailR);

    // === ROTATING HOLOGRAPHIC STARK ARC-REACTOR ROOF CROWN ===
    const arcCrown = new THREE.Group(); arcCrown.position.set(w * 0.28, roofY + 2.2, -d * 0.2);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.16, 8, 24), neonMat);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 8, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    ring2.rotation.x = Math.PI / 2;
    arcCrown.add(ring1, ring2);
    grp.add(arcCrown);

    // Grand Double-Height Entrance Canopy + Glowing Sign + Gold Entry Portal
    const entCanopy = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.45, 5.2), darkTitanium);
    entCanopy.position.set(0, 6.4, d / 2 + 2.4);
    const signTex = W3D.makeSignTexture(b.sign || "HYPER GLASS MANSION", "#081226", "#38bdf8");
    const signMesh = new THREE.Mesh(new THREE.BoxGeometry(15.5, 2.2, 0.45), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 7.8, d / 2 + 4.4);
    const door = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.4, 0.35), panoGlass);
    door.position.set(0, 3.4, d / 2 + 0.18);
    const portal = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.8, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.72, d / 2 + 4.2);
    grp.add(entCanopy, signMesh, door, portal);

    // === ATTACHED ILLUMINATED STARK GLASS SUPERCAR SHOWCASE GARAGE ===
    if (cfg.hasGarage) {
      const gx = w / 2 + 9.0, gw = 16.5, gh = 6.8, gd = 14.5;
      const gBack = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.65), wallMat); gBack.position.set(gx, gh / 2 + 0.56, -gd / 2);
      const gSide = new THREE.Mesh(new THREE.BoxGeometry(0.35, gh, gd), panoGlass); gSide.position.set(gx + gw / 2, gh / 2 + 0.56, 0);
      const gRoof = new THREE.Mesh(new THREE.BoxGeometry(gw + 1.8, 0.75, gd + 1.8), slabMat); gRoof.position.set(gx, gh + 0.92, 0); gRoof.castShadow = true;
      const gLed = new THREE.Mesh(new THREE.BoxGeometry(gw + 1.9, 0.18, gd + 1.9), neonMat); gLed.position.set(gx, gh + 0.54, 0);
      const gSign = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.5, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("HYPER GLASS GARAGE", "#090d1a", "#38bdf8") }));
      gSign.position.set(gx, gh + 0.35, gd / 2 + 0.85);
      const bayFloor = new THREE.Mesh(new THREE.PlaneGeometry(gw - 1.2, gd - 1.2), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.14, metalness: 0.6 }));
      bayFloor.rotation.x = -Math.PI / 2; bayFloor.position.set(gx, 0.60, 0);
      const bayRing = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.6, 24), neonMat); bayRing.rotation.x = -Math.PI / 2; bayRing.position.set(gx, 0.64, 0);
      // v35.0 Showroom Garage Ceiling LED Strips, Red Mechanics Tool Cabinet & Driveway Lights!
      const ceilLed1 = new THREE.Mesh(new THREE.BoxGeometry(gw - 3.5, 0.12, 0.35), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      ceilLed1.position.set(gx, gh + 0.42, -2.5);
      const ceilLed2 = ceilLed1.clone(); ceilLed2.position.z = 2.5;
      const toolCab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 1.3), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.5 }));
      toolCab.position.set(gx - 4.2, 1.65, -gd / 2 + 1.2);
      const tireStack = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.6, 12), new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 }));
      tireStack.position.set(gx + 5.2, 1.35, -gd / 2 + 1.3);
      grp.add(gBack, gSide, gRoof, gLed, gSign, bayFloor, bayRing, ceilLed1, ceilLed2, toolCab, tireStack);
    }

    // === FRONT INFINITY GLASS-EDGE SWIMMING POOL + LOUNGERS ===
    if (cfg.hasPool) {
      const px = -3, pz = d / 2 + 11.4, pw = 18.0, pd = 9.5;
      const rN = new THREE.Mesh(new THREE.BoxGeometry(pw + 2, 0.55, 1.0), slabMat); rN.position.set(px, 0.82, pz - pd / 2 - 0.5);
      const rS = new THREE.Mesh(new THREE.BoxGeometry(pw + 2, 0.55, 0.45), panoGlass); rS.position.set(px, 0.82, pz + pd / 2 + 0.3);
      const rW = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.55, pd), slabMat); rW.position.set(px - pw / 2 - 0.5, 0.82, pz);
      const rE = rW.clone(); rE.position.x = px + pw / 2 + 0.5;
      const poolGlow = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.4, 0.14, pd + 0.4), neonMat); poolGlow.position.set(px, 0.96, pz);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.1, pd - 0.1, 10, 8), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      water.rotation.x = -Math.PI / 2; water.position.set(px, 1.02, pz);
      grp.add(rN, rS, rW, rE, poolGlow, water);
    }

    // === ROOFTOP HELIPAD ===
    if (cfg.hasHelipad) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.2, 0.42, 22), darkTitanium); pad.position.set(0, roofY + 0.95, 0);
      const hRing = new THREE.Mesh(new THREE.RingGeometry(4.8, 5.5, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
      hRing.rotation.x = -Math.PI / 2; hRing.position.set(0, roofY + 1.18, 0);
      grp.add(pad, hRing);
    }

    if (cfg.hasGarden) {
      grp.add(W3D.createLowPolyTree(-w / 2 - 6, d / 2 - 2, true, 1.05), W3D.createLowPolyTree(-w / 2 - 6, -d / 2 + 3, true, 0.95));
    }

    const lbl = W3D.makeLabelSprite(b.name + " (GLASS ELEVATOR • 3F)", "rgba(8, 18, 38, 0.90)", "#38bdf8");
    lbl.scale.set(18, 2.7, 1); lbl.position.y = roofY + 9.5; grp.add(lbl);
    grp.position.set(b.x, 0, b.z);
    grp.userData = { wallMat, dayTex: wallMapD, nightTex: wallMapN, portal, roofCar: arcCrown, keepNeon: true };
    return grp;
  }

  // ---------------- 2. UPGRADED MODERN REAL-LIFE ARCHITECTURAL CITIZEN HOME & GARAGE ----------------
  function createModernCitizenHome3D(b, custom, poolWaterMat) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const cfg = Object.assign({
      wallTexture: "italian_marble", wallColor: "#f8fafc", roofColor: "#0ea5e9",
      glassColor: "#38bdf8", neonColor: "#38bdf8", interiorMood: "daylight",
      floors: 2, hasPool: false, hasGarage: true, hasHelipad: false, hasGarden: true, hasNeon: true
    }, custom || {});

    const floors = Math.max(1, Math.min(3, Number(cfg.floors) || 2));
    const flH = 6.2;
    const h = 1.6 + floors * flH;
    const w = Math.max(b.w || 24, 24), d = Math.max(b.d || 18, 18);

    const texMeta = WALL_TEXTURES.find(t => t.id === cfg.wallTexture) || WALL_TEXTURES[1];
    const dayM = createArchTextureMaps(cfg.wallTexture || "italian_marble", cfg.wallColor, false);
    const nightM = createArchTextureMaps(cfg.wallTexture || "italian_marble", cfg.wallColor, true);
    const wallMapD = dayM.map.clone(); wallMapD.needsUpdate = true; wallMapD.repeat.set(Math.max(2, Math.round(w / 10)), floors);
    const wallMapN = nightM.map.clone(); wallMapN.needsUpdate = true; wallMapN.repeat.set(Math.max(2, Math.round(w / 10)), floors);
    const wallBump = dayM.bump.clone(); wallBump.needsUpdate = true; wallBump.repeat.set(Math.max(2, Math.round(w / 10)), floors);

    const wallMat = new THREE.MeshStandardMaterial({
      map: wallMapD, bumpMap: wallBump, bumpScale: 0.22,
      roughness: texMeta.rough, metalness: texMeta.metal, envMapIntensity: 1.45
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.roofColor || "#0ea5e9"), roughness: 0.28, metalness: 0.45 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.15 });
    const glassMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.glassColor || "#38bdf8"), roughness: 0.05, metalness: 0.88, transparent: true, opacity: 0.56 });
    const woodDoorMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.45, metalness: 0.15 });
    const neonMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.neonColor || "#38bdf8") });

    // Landscaped Paved Stone Estate Yard + Driveway + Garden Borders!
    const yard = new THREE.Mesh(new THREE.BoxGeometry(w + 26, 0.46, d + 20), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.72 }));
    yard.position.set(4, 0.23, 2); yard.receiveShadow = true; grp.add(yard);
    const frontLawn = new THREE.Mesh(new THREE.PlaneGeometry(w + 4, 8), new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.88 }));
    frontLawn.rotation.x = -Math.PI / 2; frontLawn.position.set(-4, 0.49, d / 2 + 5.5); grp.add(frontLawn);
    const walkway = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 10), stoneMat);
    walkway.rotation.x = -Math.PI / 2; walkway.position.set(0, 0.51, d / 2 + 5.0); grp.add(walkway);

    // Main Multi-Floor Architectural Structure with Recessed Base Plinth & Overhanging Eaves!
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.9, d + 1.2), stoneMat); plinth.position.y = 0.9; grp.add(plinth);
    const main = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    main.position.y = h / 2 + 0.46; main.castShadow = true; main.receiveShadow = true; grp.add(main);

    // Architectural Horizontal Floor Ledge + Modern Cantilevered Roof Overhang!
    for (let f = 1; f < floors; f++) {
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, 0.45, d + 1.5), stoneMat);
      ledge.position.y = 0.9 + f * flH; grp.add(ledge);
    }
    const roofOverhang = new THREE.Mesh(new THREE.BoxGeometry(w + 3.2, 0.95, d + 3.2), trimMat);
    roofOverhang.position.y = h + 0.92; roofOverhang.castShadow = true; grp.add(roofOverhang);
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 2.2, 0.65, d + 2.2), stoneMat);
    parapet.position.y = h + 1.55; grp.add(parapet);

    // Warm Illuminated Modern Porch Canopy + Designer Wood & Glass Front Door + Porch Lamps!
    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.42, 4.0), trimMat); porchRoof.position.set(0, 5.4, d / 2 + 2.0);
    const porchLightL = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); porchLightL.position.set(-3.2, 4.2, d / 2 + 0.45);
    const porchLightR = porchLightL.clone(); porchLightR.position.x = 3.2;
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(4.8, 5.0, 0.45), stoneMat); doorFrame.position.set(0, 3.0, d / 2 + 0.15);
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.5, 0.52), woodDoorMat); doorLeaf.position.set(0, 2.8, d / 2 + 0.20);
    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.6, 0.56), glassMat); doorGlass.position.set(0, 2.8, d / 2 + 0.22);
    const portal = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.5, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.56, d / 2 + 3.8);
    grp.add(porchRoof, porchLightL, porchLightR, doorFrame, doorLeaf, doorGlass, portal);

    // Wrap-around Glass Upper Balcony + Planter Box!
    if (floors >= 2) {
      const bY = 0.9 + flH;
      const balcSlab = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.4, 3.4), stoneMat); balcSlab.position.set(0, bY, d / 2 + 1.6);
      const balcRail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 1.45, 0.14), glassMat); balcRail.position.set(0, bY + 0.92, d / 2 + 3.2);
      const balcCap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, 0.12, 0.22), trimMat); balcCap.position.set(0, bY + 1.65, d / 2 + 3.2);
      grp.add(balcSlab, balcRail, balcCap);
    }

    // Optional Roof Neon Strip
    const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(w + 3.3, 0.22, d + 3.3), neonMat);
    neonStrip.position.y = h + 0.55; neonStrip.visible = !!cfg.hasNeon; grp.add(neonStrip);

    // UPGRADED ATTACHED 3D PRIVATE GARAGE (Open front bay, side window, illuminated header, striped floor!)
    if (cfg.hasGarage) {
      const gx = w / 2 + 8.5, gw = 15.2, gh = 6.5, gd = 13.5;
      const gBack = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.65), wallMat); gBack.position.set(gx, gh / 2 + 0.46, -gd / 2);
      const gSide = new THREE.Mesh(new THREE.BoxGeometry(0.65, gh, gd), wallMat); gSide.position.set(gx + gw / 2, gh / 2 + 0.46, 0);
      const gSideWin = new THREE.Mesh(new THREE.BoxGeometry(0.72, 2.2, 5.4), glassMat); gSideWin.position.set(gx + gw / 2, 3.8, 0);
      const gRoof = new THREE.Mesh(new THREE.BoxGeometry(gw + 1.8, 0.85, gd + 1.8), trimMat); gRoof.position.set(gx, gh + 0.85, 0); gRoof.castShadow = true;
      const gHeader = new THREE.Mesh(new THREE.BoxGeometry(gw, 1.0, 0.6), stoneMat); gHeader.position.set(gx, gh - 0.1, gd / 2 - 0.2);
      const gSign = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.4, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("PRIVATE GARAGE", "#0f172a", "#38bdf8") }));
      gSign.position.set(gx, gh + 0.25, gd / 2 + 0.6);
      const bayFloor = new THREE.Mesh(new THREE.PlaneGeometry(gw - 1.4, gd - 1.2), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38 }));
      bayFloor.rotation.x = -Math.PI / 2; bayFloor.position.set(gx, 0.52, 0);
      const bayLines = new THREE.Mesh(new THREE.PlaneGeometry(0.22, gd - 3.5), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      bayLines.rotation.x = -Math.PI / 2; bayLines.position.set(gx - 3.5, 0.54, 0);
      const bayLines2 = bayLines.clone(); bayLines2.position.x = gx + 3.5;
      const cLed = new THREE.Mesh(new THREE.BoxGeometry(gw - 3.2, 0.12, 0.32), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      cLed.position.set(gx, gh + 0.32, 0);
      const cTool = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.0, 1.2), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.45 }));
      cTool.position.set(gx - 4.2, 1.5, -gd / 2 + 1.1);
      grp.add(gBack, gSide, gSideWin, gRoof, gHeader, gSign, bayFloor, bayLines, bayLines2, cLed, cTool);
    }

    if (cfg.hasPool) {
      const px = -2, pz = d / 2 + 10.8, pw = 15.0, pd = 9.0;
      const rN = new THREE.Mesh(new THREE.BoxGeometry(pw + 2, 0.5, 1.0), stoneMat); rN.position.set(px, 0.72, pz - pd / 2 - 0.5);
      const rS = rN.clone(); rS.position.z = pz + pd / 2 + 0.5;
      const rW = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, pd), stoneMat); rW.position.set(px - pw / 2 - 0.5, 0.72, pz);
      const rE = rW.clone(); rE.position.x = px + pw / 2 + 0.5;
      const water = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.1, pd - 0.1, 10, 8), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      water.rotation.x = -Math.PI / 2; water.position.set(px, 0.86, pz);
      grp.add(rN, rS, rW, rE, water);
    }

    if (cfg.hasHelipad) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.38, 18), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })); pad.position.y = h + 1.95;
      const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.9, 18), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = h + 2.18;
      grp.add(pad, ring);
    }

    if (cfg.hasGarden) {
      grp.add(W3D.createLowPolyTree(-w / 2 - 5, d / 2 - 2, true, 0.95), W3D.createLowPolyTree(-w / 2 - 5, -d / 2 + 2, false, 0.92));
    }

    const lbl = W3D.makeLabelSprite(b.name + (floors >= 2 ? ` (${floors}F • LIFT)` : ""), "rgba(15, 23, 42, 0.88)", "#facc15");
    lbl.position.y = h + 7.5; grp.add(lbl);
    grp.position.set(b.x, 0, b.z);
    grp.userData = { wallMat, dayTex: wallMapD, nightTex: wallMapN, neonStrip, portal };
    return grp;
  }

  // ---------------- 3. CITY-WIDE REAL-LIFE BUILDING ARCHITECTURAL STRUCTURAL ENHANCER ----------------
  function enhanceCityBuildingStructure(grp, b, isHyper = false) {
    if (!grp || !b || b.style === "hq_labs" || b.style === "airport_mega" || b.style === "space_center") return;
    const h = b.h || 18, w = b.w || 20, d = b.d || 18;
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.25 });
    const slabMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.28, roughness: 0.32 });
    const glassElev = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, metalness: 0.9, roughness: 0.05 });

    // 1) Recessed Double-Height Warm Illuminated Ground-Floor Lobby Window Band!
    if (h >= 16) {
      const lobbyGlow = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.22, 4.4, d + 0.22),
        new THREE.MeshBasicMaterial({ color: isHyper ? 0x38bdf8 : 0xfef3c7, transparent: true, opacity: 0.22 })
      );
      lobbyGlow.position.y = 2.8;
      grp.add(lobbyGlow);
    }

    // 2) Architectural Floor-Slab Belt Ledges & Rooftop Mechanical Penthouse on Medium/Tall Buildings!
    if (h >= 22 && !["stadium", "grand_dome"].includes(b.style)) {
      const midLedge = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.55, d + 1.2), slabMat);
      midLedge.position.y = h * 0.52;
      grp.add(midLedge);
      // Sleek vertical corner accent trim strips for crisp modern skyline geometry!
      const trimEdgeMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0x38bdf8 : 0xcbd5e1, metalness: 0.72, roughness: 0.24 });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, h, 0.42), trimEdgeMat);
        pillar.position.set(c[0] * (w / 2 + 0.08), h / 2 + 0.48, c[1] * (d / 2 + 0.08));
        grp.add(pillar);
      });

      // Exterior Scenic Panoramic Glass Elevator Shaft on Skyscrapers & Towers!
      if (h >= 30) {
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(3.2, h - 2.0, 2.2), glassElev);
        shaft.position.set(w / 2 + 0.85, h / 2 + 0.5, 0);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, h - 1.5, 0.18), new THREE.MeshBasicMaterial({ color: isHyper ? 0xd946ef : 0xfacc15 }));
        rail.position.set(w / 2 + 1.95, h / 2 + 0.5, 0);
        grp.add(shaft, rail);
      }

      // Rooftop HVAC / Mechanical Penthouse Box + Twin Comms Antennas (Real-life skyline silhouette!)
      if (b.style !== "tower" && b.style !== "sail_hotel" && b.style !== "twin_towers" && !b.helipad) {
        const mech = new THREE.Mesh(new THREE.BoxGeometry(w * 0.36, 3.2, d * 0.36), steelMat);
        mech.position.set(-w * 0.16, h + 2.6, -d * 0.14);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 9.5, 6), slabMat);
        ant.position.set(w * 0.24, h + 5.5, -d * 0.20);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        tip.position.set(w * 0.24, h + 10.4, -d * 0.20);
        grp.add(mech, ant, tip);
      }
    }
  }

  // ---------------- 4. FULL REAL-LIFE MULTI-FLOOR HOME & TONY STARK GLASS MANSION INTERIORS + WORKING 3D ELEVATOR ----------------
  function makePanoramicSkylineTexture(isNight = false, isHyper = false) {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 384;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 384);
    if (isHyper) {
      g.addColorStop(0, "#090424"); g.addColorStop(0.45, "#2e1065"); g.addColorStop(0.75, "#0891b2"); g.addColorStop(1, "#020617");
    } else if (isNight) {
      g.addColorStop(0, "#020617"); g.addColorStop(0.50, "#0f172a"); g.addColorStop(0.78, "#1e293b"); g.addColorStop(1, "#020617");
    } else {
      g.addColorStop(0, "#0284c7"); g.addColorStop(0.42, "#7dd3fc"); g.addColorStop(0.68, "#fef3c7"); g.addColorStop(0.74, "#0ea5e9"); g.addColorStop(1, "#0369a1");
    }
    x.fillStyle = g; x.fillRect(0, 0, 1024, 384);

    // Sun / Moon & Soft Clouds
    x.fillStyle = isNight ? "#f8fafc" : "#fef08a";
    x.beginPath(); x.arc(820, 82, 32, 0, Math.PI * 2); x.fill();
    if (!isNight) {
      x.fillStyle = "rgba(255,255,255,0.52)";
      for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(110 + i * 125, 85 + (i % 3) * 24, 68, 16, 0, 0, Math.PI * 2); x.fill(); }
    }

    // Detailed Distant Metropolis Skyline Silhouettes & Glowing Windows
    for (let i = 0; i < 42; i++) {
      const bw = 18 + (i * 11) % 34, bh = 55 + (i * 37) % 160, bx = i * 25;
      x.fillStyle = (isHyper || isNight) ? "#0b1120" : "#1e3a5f";
      x.fillRect(bx, 275 - bh, bw, bh);
      x.fillStyle = isHyper ? (i % 2 === 0 ? "#38bdf8" : "#f0abfc") : isNight ? "#fde047" : "#e0f2fe";
      for (let wy = 285 - bh; wy < 268; wy += 11) {
        for (let wx = bx + 3; wx < bx + bw - 4; wx += 7) if ((wx + wy) % 3 !== 0) x.fillRect(wx, wy, 3, 6);
      }
    }
    // Ocean Horizon Shimmer
    x.fillStyle = isHyper ? "rgba(6,182,212,0.5)" : "rgba(14,165,233,0.65)";
    x.fillRect(0, 275, 1024, 109);
    return new THREE.CanvasTexture(c);
  }

  function makeOverheadSkyRoofTexture(isNight = false, isHyper = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(256, 256, 40, 256, 256, 340);
    if (isHyper) { g.addColorStop(0, "#1e1b4b"); g.addColorStop(1, "#090424"); }
    else if (isNight) { g.addColorStop(0, "#0f172a"); g.addColorStop(1, "#020617"); }
    else { g.addColorStop(0, "#7dd3fc"); g.addColorStop(0.65, "#38bdf8"); g.addColorStop(1, "#0284c7"); }
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);

    if (isNight || isHyper) {
      x.fillStyle = "#ffffff";
      for (let i = 0; i < 120; i++) x.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    } else {
      x.fillStyle = "rgba(255,255,255,0.45)";
      for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(60 + (i * 57) % 420, 70 + (i * 83) % 380, 62, 22, 0.3, 0, Math.PI * 2); x.fill(); }
    }
    // Stark Glass Skylight Structural Steel Grid Bars!
    x.strokeStyle = "#1e293b"; x.lineWidth = 10;
    for (let i = 0; i <= 512; i += 128) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke();
      x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke();
    }
    return new THREE.CanvasTexture(c);
  }

  function buildRealLifeHomeInterior3D(building, homeCustom, isNight = false, regionId = "xyrox") {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const hotspots = [];
    const colliders = [];
    const displayCars = [];
    const stairs = [];
    const upperFloors = [];

    const kind = building.interior || "starter_home";
    const isStark = (kind === "stark_mansion" || kind === "luxury_villa" || kind === "penthouse" || building.id === "anwar_villa" || building.id === "hyper_villa");
    const isHyper = (regionId === "hyper");
    const cfg = Object.assign({
      wallTexture: isStark ? "stark_glass" : "italian_marble",
      wallColor: isStark ? "#f8fafc" : "#f1f5f9",
      glassColor: "#38bdf8",
      neonColor: "#38bdf8",
      interiorMood: isStark ? "cyber_blue" : "daylight",
      floors: isStark ? 3 : 2
    }, homeCustom || {});

    const numFloors = isStark ? 3 : Math.max(1, Math.min(3, Number(cfg.floors) || 2));
    const FL_H = 6.4;
    const rw = isStark ? 52 : 44;
    const rd = isStark ? 44 : 38;
    const rh = numFloors * FL_H + 2.4; // Full 3-story soaring glass atrium!

    const mood = getMood(cfg.interiorMood);
    const amb = new THREE.AmbientLight(mood.amb, 0.78);
    const pt1 = new THREE.PointLight(mood.pt1, 1.35, 92); pt1.position.set(0, rh - 2.0, 0);
    const pt2 = new THREE.PointLight(mood.pt2, 0.92, 72); pt2.position.set(-rw * 0.28, 8.5, -rd * 0.22);
    const pt3 = new THREE.PointLight(mood.led, 0.75, 65); pt3.position.set(rw * 0.28, 14.5, 4);
    grp.add(amb, pt1, pt2, pt3);

    // Polished Marble / Designer Wood Ground Floor
    const fc = document.createElement("canvas"); fc.width = 256; fc.height = 256;
    const fx = fc.getContext("2d");
    fx.fillStyle = isStark ? "#0f172a" : "#f8fafc"; fx.fillRect(0, 0, 256, 256);
    fx.strokeStyle = isStark ? "rgba(56,189,248,0.28)" : "#cbd5e1"; fx.lineWidth = 3;
    for (let i = 0; i < 256; i += 64) { fx.strokeRect(i, 0, 64, 256); fx.strokeRect(0, i, 256, 64); }
    const fTex = new THREE.CanvasTexture(fc); fTex.wrapS = fTex.wrapT = THREE.RepeatWrapping; fTex.repeat.set(7, 6);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.16, metalness: isStark ? 0.42 : 0.18 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; grp.add(floor);

    // === OVERHEAD GLASS SKY-ROOF (TONY STARK ATRIUM SKYLIGHT!) OR DESIGNER CEILING ===
    const skyRoofTex = makeOverheadSkyRoofTexture(isNight, isHyper);
    const ceilMat = isStark || numFloors === 3
      ? new THREE.MeshBasicMaterial({ map: skyRoofTex, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5, side: THREE.DoubleSide });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), ceilMat);
    ceil.rotation.x = Math.PI / 2; ceil.position.y = rh; grp.add(ceil);

    // === 360° PANORAMIC FLOOR-TO-CEILING GLASS VIEW WALLS (SEE THE WHOLE CITY & OCEAN FROM EVERY FLOOR!) ===
    const panoTex = makePanoramicSkylineTexture(isNight, isHyper);
    const panoMat = new THREE.MeshBasicMaterial({ map: panoTex });
    const wallSolidMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.wallColor || "#f1f5f9"), roughness: 0.45, metalness: 0.18 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.22 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.15, metalness: 0.18 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.42 });
    const darkCabMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.3 });
    const glassMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.glassColor || "#38bdf8"), transparent: true, opacity: 0.34, metalness: 0.85, roughness: 0.06 });
    const ledMat = new THREE.MeshBasicMaterial({ color: mood.led });

    // Back Wall (-Z): Huge Panoramic Floor-to-Ceiling Skyline Glass Window!
    const bW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallSolidMat); bW.position.set(0, rh / 2, -rd / 2);
    const backPano = new THREE.Mesh(new THREE.PlaneGeometry(rw - 4, rh - 2.2), panoMat); backPano.position.set(0, rh / 2, -rd / 2 + 0.55);
    const fW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallSolidMat); fW.position.set(0, rh / 2, rd / 2);
    const lW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallSolidMat); lW.position.set(-rw / 2, rh / 2, 0);
    const rW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallSolidMat); rW.position.set(rw / 2, rh / 2, 0);
    grp.add(bW, backPano, fW, lW, rW);

    // On Stark Hyper Mansion, ALSO add giant Panoramic Glass Views on BOTH Left & Right Walls!
    if (isStark) {
      const leftPano = new THREE.Mesh(new THREE.PlaneGeometry(rd - 6, rh - 2.8), panoMat);
      leftPano.rotation.y = Math.PI / 2; leftPano.position.set(-rw / 2 + 0.55, rh / 2, 0);
      const rightPano = new THREE.Mesh(new THREE.PlaneGeometry(rd - 6, rh - 2.8), panoMat);
      rightPano.rotation.y = -Math.PI / 2; rightPano.position.set(rw / 2 - 0.55, rh / 2, 0);
      grp.add(leftPano, rightPano);
    }

    // Structural Glass Curtain Mullion Columns along back panoramic glass
    for (let mx = -rw / 2 + 6; mx < rw / 2 - 4; mx += 8) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.35, rh, 0.45), steelMat);
      col.position.set(mx, rh / 2, -rd / 2 + 0.72); grp.add(col);
    }

    // Exit Front Door (+Z)
    const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(5.0, 5.4, 0.5), steelMat); exitDoor.position.set(0, 2.7, rd / 2 - 0.65);
    const exitSign = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.1, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("EXIT TO CITY", "#14532d", "#4ade80") })); exitSign.position.set(0, 6.1, rd / 2 - 0.72);
    const exitRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.1, 20), new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide })); exitRing.rotation.x = -Math.PI / 2; exitRing.position.set(0, 0.14, rd / 2 - 2.8);
    grp.add(exitDoor, exitSign, exitRing);
    hotspots.push({ type: "exit", label: "EXIT HOME TO CITY", x: 0, y: 0, z: rd / 2 - 2.8 });

    // Furniture Builders
    function addSofa(sx, sz, rotY, col, label, baseY) {
      const sGrp = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.52 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.05, 2.6), mat); base.position.y = 0.62;
      const back = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.65, 0.7), mat); back.position.set(0, 1.52, -0.95);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.38, 2.6), mat); armL.position.set(-3.05, 1.08, 0);
      const armR = armL.clone(); armR.position.x = 3.05;
      // Plush Accent Cushions!
      [-1.8, 0, 1.8].forEach(cx => {
        const cush = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 0.35), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.7 }));
        cush.position.set(cx, 1.38, -0.45); cush.rotation.x = -0.2; sGrp.add(cush);
      });
      sGrp.add(base, back, armL, armR); sGrp.position.set(sx, baseY, sz); sGrp.rotation.y = rotY; grp.add(sGrp);
      hotspots.push({ type: "sit", label, x: sx, y: baseY, z: sz, seatY: baseY + 1.25, rotY });
      const sw = Math.abs(Math.sin(rotY)) > 0.5 ? 2.6 : 6.8, sd = Math.abs(Math.sin(rotY)) > 0.5 ? 6.8 : 2.6;
      colliders.push({ minX: sx - sw / 2, maxX: sx + sw / 2, minZ: sz - sd / 2, maxZ: sz + sd / 2, minY: baseY, maxY: baseY + 2.8 });
    }

    function addKingBed(bx, bz, rotY, gold, label, baseY) {
      const bGrp = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.9, 7.4), new THREE.MeshStandardMaterial({ color: gold ? 0xd97706 : 0x78350f, metalness: gold ? 0.65 : 0.15 })); frame.position.y = 0.45;
      const matt = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.76, 7.0), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 })); matt.position.y = 1.16;
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.82, 4.5), new THREE.MeshStandardMaterial({ color: gold ? 0x0f172a : 0x1d4ed8, roughness: 0.75 })); blanket.position.set(0, 1.19, 1.15);
      const pil1 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 1.2), new THREE.MeshStandardMaterial({ color: 0xfef08a })); pil1.position.set(-1.3, 1.66, -2.25);
      const pil2 = pil1.clone(); pil2.position.x = 1.3;
      const headb = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.4, 0.55), new THREE.MeshStandardMaterial({ color: gold ? 0xfacc15 : 0x451a03, metalness: 0.5 })); headb.position.set(0, 1.7, -3.55);
      // Twin Designer Bedside Nightstands + Glowing Warm Table Lamps!
      [-4.1, 4.1].forEach(nx => {
        const ns = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 1.5), darkCabMat); ns.position.set(nx, 0.65, -2.8);
        const lStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.7, 8), marbleMat); lStem.position.set(nx, 1.65, -2.8);
        const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.55, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lShade.position.set(nx, 2.15, -2.8);
        bGrp.add(ns, lStem, lShade);
      });
      bGrp.add(frame, matt, blanket, pil1, pil2, headb); bGrp.position.set(bx, baseY, bz); bGrp.rotation.y = rotY; grp.add(bGrp);
      hotspots.push({ type: "bed", label, x: bx, y: baseY, z: bz, bedY: baseY + 2.04, rotY, doubleBed: true });
      colliders.push({ minX: bx - 3.0, maxX: bx + 3.0, minZ: bz - 3.7, maxZ: bz + 3.7, minY: baseY, maxY: baseY + 2.8 });
    }

    function addIndoorPlant(px, baseY, pz) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.48, 1.1, 10), marbleMat); pot.position.set(px, baseY + 0.55, pz);
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), new THREE.MeshLambertMaterial({ color: 0x16a34a })); bush.position.set(px, baseY + 1.85, pz);
      grp.add(pot, bush);
    }

    // ==================== FLOOR 1 (y = 0): GRAND LIVING HALL, DINING, CHEF'S KITCHEN & STARK HOLOGRAM ====================
    // 1) Plush Living Room Lounge (Right Front)
    const rug1 = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 10.5), new THREE.MeshStandardMaterial({ color: isStark ? 0x1e293b : 0x334155, roughness: 0.92 }));
    rug1.rotation.x = -Math.PI / 2; rug1.position.set(rw / 2 - 11.5, 0.04, 5.5); grp.add(rug1);
    addSofa(rw / 2 - 6.8, 5.5, -Math.PI / 2, isStark ? 0xf8fafc : 0x1e3a8a, "SIT ON LUXURY SOFA", 0);
    addSofa(rw / 2 - 13.8, -0.5, 0, isStark ? 0x1e293b : 0x334155, "SIT & WATCH 4K OLED TV", 0);
    const coffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.78, 2.6), glassMat); coffeeTbl.position.set(rw / 2 - 12.8, 0.39, 5.5); grp.add(coffeeTbl);
    colliders.push({ minX: rw / 2 - 15.2, maxX: rw / 2 - 10.4, minZ: 4.1, maxZ: 6.9, minY: 0, maxY: 2.0 });

    // Giant 85-inch 4K OLED Smart TV Wall Console
    const tvUnit = new THREE.Mesh(new THREE.BoxGeometry(8.6, 4.6, 0.35), darkCabMat); tvUnit.position.set(rw / 2 - 12.8, 3.3, 12.8);
    const tvScr = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 4.0), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture(isStark ? "STARK SMART HOME OS 4K" : "XYROX 4K OLED SMART TV", "#082f49", "#38bdf8") }));
    tvScr.position.set(rw / 2 - 12.8, 3.3, 12.56); tvScr.rotation.y = Math.PI;
    grp.add(tvUnit, tvScr);
    addIndoorPlant(rw / 2 - 4.0, 0, 13.5);
    addIndoorPlant(-rw / 2 + 4.0, 0, 13.5);

    // 2) 6-Seat Modern Dining Table (Center-Right Back)
    const dinX = rw / 2 - 10.5, dinZ = -rd / 2 + 8.5;
    const dinTop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.22, 3.4), marbleMat); dinTop.position.set(dinX, 1.85, dinZ);
    const dinLeg = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 1.2), darkCabMat); dinLeg.position.set(dinX, 0.9, dinZ);
    grp.add(dinTop, dinLeg);
    [-2.2, 0, 2.2].forEach(cx => {
      [-2.2, 2.2].forEach(cz => {
        const ch = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 1.1), woodMat); ch.position.set(dinX + cx, 0.58, dinZ + cz); grp.add(ch);
      });
    });
    colliders.push({ minX: dinX - 3.8, maxX: dinX + 3.8, minZ: dinZ - 2.0, maxZ: dinZ + 2.0, minY: 0, maxY: 2.6 });

    // 3) FULL REAL-LIFE MODERN CHEF'S KITCHEN (Left Back Ground Floor)
    const kx = -rw / 2 + 9.2, kz = -rd / 2 + 5.8;
    const kCounter = new THREE.Mesh(new THREE.BoxGeometry(12.6, 2.0, 2.4), darkCabMat); kCounter.position.set(kx, 1.0, kz - 2.2);
    const kTop = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.24, 2.6), marbleMat); kTop.position.set(kx, 2.1, kz - 2.2);
    const stove = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 1.8), new THREE.MeshStandardMaterial({ color: 0x09090b })); stove.position.set(kx - 1.2, 2.26, kz - 2.2);
    const burner = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.42, 14), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide })); burner.rotation.x = -Math.PI / 2; burner.position.set(kx - 1.7, 2.34, kz - 2.2);
    const sink = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 1.4), steelMat); sink.position.set(kx + 2.6, 2.24, kz - 2.2);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.3, 1.8), steelMat); hood.position.set(kx - 1.2, 5.1, kz - 2.4);
    const fridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 5.0, 2.4), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.15 })); fridge.position.set(kx - 7.8, 2.5, kz - 2.2);
    const ovenCab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.8, 2.4), darkCabMat); ovenCab.position.set(kx + 7.5, 2.4, kz - 2.2);
    const ovenWin = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); ovenWin.position.set(kx + 7.5, 3.0, kz - 0.98);
    const island = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.95, 2.4), darkCabMat); island.position.set(kx + 0.5, 0.98, kz + 3.4);
    const islandTop = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.24, 2.8), marbleMat); islandTop.position.set(kx + 0.5, 2.04, kz + 3.4);
    const kSign = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.95, 0.2), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("MODERN CHEF'S KITCHEN", "#0f172a", "#facc15") })); kSign.position.set(kx, 5.4, kz - 3.6);
    grp.add(kCounter, kTop, stove, burner, sink, hood, fridge, ovenCab, ovenWin, island, islandTop, kSign);
    colliders.push(
      { minX: kx - 9.2, maxX: kx + 8.8, minZ: kz - 3.6, maxZ: kz - 0.8, minY: 0, maxY: 5.5 },
      { minX: kx - 3.4, maxX: kx + 4.4, minZ: kz + 1.9, maxZ: kz + 4.8, minY: 0, maxY: 3.0 }
    );
    hotspots.push({ type: "kitchen_cook", label: "COOK & EAT IN KITCHEN (HEAL 100%)", x: kx + 0.5, y: 0, z: kz + 6.5 });

    // 4) STARK HOLOGRAPHIC SMART-HOME CORE TABLE / "YOUR HOUSE" CONSOLE (Center Hall)
    const coreBase = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.4, 1.4, 18), steelMat); coreBase.position.set(0, 0.7, 3.5);
    const holoGrp = new THREE.Group(); holoGrp.position.set(0, 2.6, 3.5);
    const hRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.08, 8, 22), ledMat);
    const hRing2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: true }));
    holoGrp.add(hRing1, hRing2);
    displayCars.push(holoGrp);
    grp.add(coreBase, holoGrp);
    colliders.push({ minX: -2.2, maxX: 2.2, minZ: 1.3, maxZ: 5.7, minY: 0, maxY: 3.2 });
    hotspots.push({ type: "open_home_editor", label: "YOUR HOUSE: TEXTURES, PAINT & MOOD LIGHTS", x: 0, y: 0, z: 7.4 });

    // ==================== WORKING 3D GLASS ELEVATOR (ലിഫ്റ്റ്!) ====================
    let elevatorObj = null;
    if (numFloors >= 2) {
      const elX = -2.5, elZ = -rd / 2 + 4.2;
      const shaftH = numFloors * FL_H + 1.0;
      const elShaft = new THREE.Mesh(new THREE.BoxGeometry(5.0, shaftH, 5.0), glassMat);
      elShaft.position.set(elX, shaftH / 2, elZ);
      grp.add(elShaft);
      // 4 Glowing Vertical Steel Elevator Guide Pillars
      [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]].forEach(c => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, shaftH, 0.24), steelMat);
        post.position.set(elX + c[0], shaftH / 2, elZ + c[1]);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.10, shaftH, 0.10), ledMat);
        strip.position.set(elX + c[0] * 0.92, shaftH / 2, elZ + c[1] * 0.92);
        grp.add(post, strip);
      });

      // Movable 3D Glass Elevator Cab!
      const cab = new THREE.Group();
      const cFloor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 4.4), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.7 })); cFloor.position.y = 0.14;
      const cCeil = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 4.4), steelMat); cCeil.position.y = 4.6;
      const cLight = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ color: 0xfffbeb, side: THREE.DoubleSide })); cLight.rotation.x = Math.PI / 2; cLight.position.y = 4.42;
      const cBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.3, 0.12), glassMat); cBack.position.set(0, 2.35, -2.1);
      const cSideL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.3, 4.2), glassMat); cSideL.position.set(-2.1, 2.35, 0);
      const cSideR = cSideL.clone(); cSideR.position.x = 2.1;
      const doorL = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.2, 0.14), glassMat); doorL.position.set(-1.05, 2.3, 2.12);
      const doorR = new THREE.Mesh(new THREE.BoxGeometry(2.0, 4.2, 0.14), glassMat); doorR.position.set(1.05, 2.3, 2.12);
      cab.add(cFloor, cCeil, cLight, cBack, cSideL, cSideR, doorL, doorR);
      cab.position.set(elX, 0, elZ);
      grp.add(cab);

      const elFloors = [];
      for (let f = 0; f < numFloors; f++) {
        const fy = f * FL_H;
        const flName = f === 0 ? "1F — LIVING & KITCHEN" : f === 1 ? "2F — MASTER SUITE & SPA" : "3F — GLASS SKY PENTHOUSE & HELIPAD";
        elFloors.push({ index: f, y: fy, name: flName });
        const callSign = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.85, 0.2), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture(`LIFT • FLOOR ${f + 1}`, "#0c4a6e", "#facc15") }));
        callSign.position.set(elX, fy + 5.1, elZ + 2.65);
        const callRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.55, 18), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
        callRing.rotation.x = -Math.PI / 2; callRing.position.set(elX, fy + 0.12, elZ + 3.8);
        grp.add(callSign, callRing);
        hotspots.push({ type: "elevator", floorIdx: f, label: `RIDE 3D GLASS ELEVATOR (FLOOR ${f + 1}/${numFloors})`, x: elX, y: fy, z: elZ + 3.8 });
      }
      elevatorObj = { cab, doorL, doorR, x: elX, z: elZ, entryZ: elZ + 3.8, floors: elFloors, currentFloor: 0 };
    }

    // ==================== FLOOR 2 (y = 6.4): MASTER BEDROOM, SPA BATH, WALK-IN WARDROBE, PC DESK & GYM ====================
    if (numFloors >= 2) {
      const y2 = FL_H;
      // Floating Designer Wood & Glass Staircase (Ground <-> Floor 2)
      const stX = -rw / 2 + 3.4, stW = 4.6, zLow = rd / 2 - 7.0, zHigh = -1.5;
      for (let s = 0; s < 14; s++) {
        const frac = (s + 0.5) / 14;
        const step = new THREE.Mesh(new THREE.BoxGeometry(stW, 0.36, Math.abs(zHigh - zLow) / 14 + 0.3), woodMat);
        step.position.set(stX, frac * y2, zLow + frac * (zHigh - zLow)); grp.add(step);
      }
      stairs.push({ minX: stX - stW / 2, maxX: stX + stW / 2, zLow, zHigh, yLow: 0, yHigh: y2 });

      const uMinX = -rw / 2 + 0.6, uMaxX = rw / 2 - 0.6, uMinZ = -rd / 2 + 0.6, uMaxZ = -1.5;
      const fl2Mesh = new THREE.Mesh(new THREE.BoxGeometry(uMaxX - uMinX, 0.48, uMaxZ - uMinZ), marbleMat);
      fl2Mesh.position.set((uMinX + uMaxX) / 2, y2 - 0.24, (uMinZ + uMaxZ) / 2); fl2Mesh.receiveShadow = true; grp.add(fl2Mesh);
      upperFloors.push({ minX: uMinX, maxX: uMaxX, minZ: uMinZ, maxZ: uMaxZ, y: y2 });

      // Glass Balcony Railing overlooking Floor 1 Living Hall!
      const rStart = stX + stW / 2 + 0.6, rW2 = uMaxX - rStart;
      const balRail2 = new THREE.Mesh(new THREE.BoxGeometry(rW2, 1.85, 0.16), glassMat);
      balRail2.position.set(rStart + rW2 / 2, y2 + 0.92, uMaxZ); grp.add(balRail2);
      colliders.push({ minX: rStart, maxX: uMaxX, minZ: uMaxZ - 0.4, maxZ: uMaxZ + 0.4, minY: y2, maxY: y2 + 3.0 });

      // Master Bedroom (2-Player King Double Bed + Nightstands + Lamps!)
      const bedX = 8.2, bedZ = -rd / 2 + 7.2;
      addKingBed(bedX, bedZ, 0, isStark, "MASTER KING BED (2 PLAYERS • CO-SLEEP)", y2);

      // Walk-In Wardrobe & Full-Length Mirror
      const wardX = rw / 2 - 4.4, wardZ = -rd / 2 + 5.2;
      const ward = new THREE.Mesh(new THREE.BoxGeometry(4.6, 5.2, 1.6), woodMat); ward.position.set(wardX, y2 + 2.6, wardZ);
      const mirror = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.96, roughness: 0.04 }));
      mirror.position.set(wardX, y2 + 2.7, wardZ + 0.85);
      grp.add(ward, mirror);
      colliders.push({ minX: wardX - 2.4, maxX: wardX + 2.4, minZ: wardZ - 0.9, maxZ: wardZ + 0.9, minY: y2, maxY: y2 + 5.4 });
      hotspots.push({ type: "shop_action", label: "WALK-IN WARDROBE (GENDER, OUTFITS & GLASSES)", x: wardX, y: y2, z: wardZ + 3.4, actionType: "dress_shop" });

      // Dual-Monitor Home Office / Tech Command PC Desk
      const pcX = rw / 2 - 7.5, pcZ = -4.2;
      const pcDesk = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.7, 2.0), darkCabMat); pcDesk.position.set(pcX, y2 + 0.85, pcZ);
      const mon1 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.25, 0.14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); mon1.position.set(pcX - 1.15, y2 + 2.45, pcZ - 0.35); mon1.rotation.y = 0.18;
      const mon2 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.25, 0.14), new THREE.MeshBasicMaterial({ color: 0x4ade80 })); mon2.position.set(pcX + 1.15, y2 + 2.45, pcZ - 0.35); mon2.rotation.y = -0.18;
      grp.add(pcDesk, mon1, mon2);
      colliders.push({ minX: pcX - 2.7, maxX: pcX + 2.7, minZ: pcZ - 1.1, maxZ: pcZ + 1.1, minY: y2, maxY: y2 + 3.5 });
      hotspots.push({ type: "home_work_pc", label: "WORK ON HOME TECH PC (+$2,500)", x: pcX, y: y2, z: pcZ + 2.2 });

      // Luxury Spa Bathroom (Marble Jacuzzi Tub + Glass Walk-In Shower + Vanity Mirror!)
      const bathX = -rw / 2 + 8.5, bathZ = -rd / 2 + 6.5;
      const tub = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.35, 3.0), marbleMat); tub.position.set(bathX, y2 + 0.68, bathZ);
      const tubWater = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.3), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.08 })); tubWater.rotation.x = -Math.PI / 2; tubWater.position.set(bathX, y2 + 1.40, bathZ);
      const showerCab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 5.2, 3.2), glassMat); showerCab.position.set(bathX - 4.8, y2 + 2.6, bathZ);
      const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.14, 12), steelMat); showerHead.position.set(bathX - 4.8, y2 + 4.8, bathZ);
      grp.add(tub, tubWater, showerCab, showerHead);
      colliders.push({ minX: bathX - 6.5, maxX: bathX + 2.7, minZ: bathZ - 1.7, maxZ: bathZ + 1.7, minY: y2, maxY: y2 + 5.2 });
      hotspots.push({ type: "bath_refresh", label: "LUXURY JACUZZI & GLASS SHOWER (100% HP)", x: bathX, y: y2, z: bathZ + 3.4 });

      // Home Gym Treadmill Corner!
      const gymX = -rw / 2 + 9.2, gymZ = -4.2;
      const tDeck = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.32, 4.2), darkCabMat); tDeck.position.set(gymX, y2 + 0.25, gymZ);
      const tPost = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.4, 0.35), steelMat); tPost.position.set(gymX, y2 + 1.35, gymZ - 1.8);
      grp.add(tDeck, tPost);
      hotspots.push({ type: "home_gym", label: "HOME GYM WORKOUT (100% STAMINA)", x: gymX + 2.6, y: y2, z: gymZ });
    }

    // ==================== FLOOR 3 (y = 12.8): TONY STARK GLASS SKY PENTHOUSE DECK & HELIPAD EXIT! ====================
    if (numFloors >= 3) {
      const y3 = FL_H * 2;
      const uMinX = -rw / 2 + 0.6, uMaxX = rw / 2 - 0.6, uMinZ = -rd / 2 + 0.6, uMaxZ = -2.5;
      const fl3Mesh = new THREE.Mesh(new THREE.BoxGeometry(uMaxX - uMinX, 0.48, uMaxZ - uMinZ), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.14, metalness: 0.55 }));
      fl3Mesh.position.set((uMinX + uMaxX) / 2, y3 - 0.24, (uMinZ + uMaxZ) / 2); fl3Mesh.receiveShadow = true; grp.add(fl3Mesh);
      upperFloors.push({ minX: uMinX, maxX: uMaxX, minZ: uMinZ, maxZ: uMaxZ, y: y3 });

      const balRail3 = new THREE.Mesh(new THREE.BoxGeometry(uMaxX - uMinX, 1.85, 0.16), glassMat);
      balRail3.position.set(0, y3 + 0.92, uMaxZ); grp.add(balRail3);
      colliders.push({ minX: uMinX, maxX: uMaxX, minZ: uMaxZ - 0.4, maxZ: uMaxZ + 0.4, minY: y3, maxY: y3 + 3.0 });

      // Panoramic Glass Sky Lounge Sofa + Rooftop Sky Bar + Direct Helipad Rooftop Access!
      addSofa(9.5, -rd / 2 + 8.0, 0, 0x0284c7, "RELAX IN SKY GLASS LOUNGE", y3);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(8.5, 2.0, 2.2), darkCabMat); bar.position.set(-12.5, y3 + 1.0, -rd / 2 + 8.0);
      const barTop = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.24, 2.5), ledMat); barTop.position.set(-12.5, y3 + 2.08, -rd / 2 + 8.0);
      const skySign = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.5, 0.25), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("3F GLASS SKY LOUNGE • ROOFTOP", "#081226", "#38bdf8") }));
      skySign.position.set(0, y3 + 4.8, -rd / 2 + 1.0);
      const heliExitRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.2, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
      heliExitRing.rotation.x = -Math.PI / 2; heliExitRing.position.set(rw / 2 - 5.5, y3 + 0.12, -rd / 2 + 10.5);
      grp.add(bar, barTop, skySign, heliExitRing);
      colliders.push({ minX: -16.9, maxX: -8.1, minZ: -rd / 2 + 6.8, maxZ: -rd / 2 + 9.2, minY: y3, maxY: y3 + 3.0 });
      hotspots.push({ type: "rooftop_exit", label: "STEP OUT ONTO ROOFTOP HELIPAD", x: rw / 2 - 5.5, y: y3, z: -rd / 2 + 10.5 });
    }

    return {
      group: grp,
      bounds: { halfW: rw / 2 - 2.2, halfD: rd / 2 - 2.2 },
      hotspots, displayCars, colliders, stairs, upperFloors,
      elevator: elevatorObj
    };
  }

  // Add Working Glass Elevator + 2nd Floor Sky Observation Lounge to Tall Office / Bank / Hospital Interiors!
  function addOfficeTowerElevator(intObj, building, isNight, regionId) {
    if (!intObj || intObj.elevator) return intObj;
    const W3D = window.XyroxWorld3D;
    const grp = intObj.group;
    const b = intObj.bounds;
    const y2 = 6.2;
    const elX = -b.halfW + 3.6, elZ = -b.halfD + 3.4;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36, metalness: 0.88, roughness: 0.06 });
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Add Glass Observation Mezzanine Floor (y=6.2)
    const mezW = b.halfW * 1.4, mezD = 10.5;
    const mez = new THREE.Mesh(new THREE.BoxGeometry(mezW, 0.42, mezD), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 }));
    mez.position.set(2.0, y2 - 0.21, -b.halfD + mezD / 2 + 0.5); grp.add(mez);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(mezW, 1.7, 0.14), glassMat);
    rail.position.set(2.0, y2 + 0.85, -b.halfD + mezD + 0.5); grp.add(rail);
    intObj.upperFloors = intObj.upperFloors || [];
    intObj.upperFloors.push({ minX: 2.0 - mezW / 2, maxX: 2.0 + mezW / 2, minZ: -b.halfD, maxZ: -b.halfD + mezD + 0.5, y: y2 });

    // Glass Elevator Shaft & Cab
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(4.4, 11.2, 4.4), glassMat); shaft.position.set(elX, 5.6, elZ); grp.add(shaft);
    const cab = new THREE.Group();
    cab.add(
      new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.25, 4.0), steelMat),
      new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.0, 0.12), glassMat).translateY(2.1).translateZ(-1.9)
    );
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.85, 3.9, 0.14), glassMat); doorL.position.set(-0.95, 2.0, 1.92);
    const doorR = new THREE.Mesh(new THREE.BoxGeometry(1.85, 3.9, 0.14), glassMat); doorR.position.set(0.95, 2.0, 1.92);
    cab.add(doorL, doorR); cab.position.set(elX, 0, elZ); grp.add(cab);

    const floors = [
      { index: 0, y: 0, name: "1F — MAIN LOBBY" },
      { index: 1, y: y2, name: "2F — SKY OBSERVATION DECK" }
    ];
    floors.forEach(fl => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.45, 16), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(elX, fl.y + 0.12, elZ + 3.2); grp.add(ring);
      intObj.hotspots.push({ type: "elevator", floorIdx: fl.index, label: `RIDE BUILDING ELEVATOR (${fl.name})`, x: elX, y: fl.y, z: elZ + 3.2 });
    });
    intObj.elevator = { cab, doorL, doorR, x: elX, z: elZ, entryZ: elZ + 3.2, floors, currentFloor: 0 };
    return intObj;
  }

  return {
    WALL_TEXTURES, INTERIOR_MOODS, getMood, createArchTextureMaps,
    createStarkHyperMansion3D, createModernCitizenHome3D,
    enhanceCityBuildingStructure, buildRealLifeHomeInterior3D, addOfficeTowerElevator
  };
})();
