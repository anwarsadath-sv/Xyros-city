
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v19.0
// ISRO-STYLE XYROX SPACE CENTER, MOON GRAVITY SIMULATOR MACHINE,
// 3D ASTRONAUT SPACE SUIT, MULTI-STAGE ROCKET LAUNCH & STAGE SPLIT,
// WALKABLE SPACESHIP CABIN, EVA TETHER SPACEWALK (ASTEROIDS & GALAXY),
// FULL LOW-GRAVITY 3D MOON WORLD & EARTH SPACE-CENTER RETURN LANDING
// ============================================================

window.XyroxSpace3D = (function() {

  // ---------------- PROCEDURAL SPACE TEXTURES (EARTH, MOON, GALAXY, LUNAR TERRAIN) ----------------
  let earthTexCache = null, moonTexCache = null, lunarGroundCache = null, galaxyTexCache = null;

  function getEarthTexture() {
    if (earthTexCache) return earthTexCache;
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");
    // Deep sapphire ocean gradient
    const og = x.createLinearGradient(0, 0, 0, 256);
    og.addColorStop(0, "#bae6fd"); og.addColorStop(0.12, "#0369a1");
    og.addColorStop(0.5, "#0284c7"); og.addColorStop(0.88, "#0369a1"); og.addColorStop(1, "#e0f2fe");
    x.fillStyle = og; x.fillRect(0, 0, 512, 256);

    // Rich green & golden continents (India, Asia, Africa, Americas, Europe, Australia silhouettes)
    const drawLand = (pts, col) => {
      x.fillStyle = col; x.beginPath();
      pts.forEach((p, i) => i === 0 ? x.moveTo(p[0], p[1]) : x.lineTo(p[0], p[1]));
      x.closePath(); x.fill();
    };
    drawLand([[65,55],[125,45],[145,90],[115,125],[85,118]], "#15803d"); // N America
    drawLand([[118,132],[152,145],[144,210],[124,220],[112,175]], "#16a34a"); // S America
    drawLand([[235,52],[295,48],[308,86],[252,92]], "#22c55e"); // Europe
    drawLand([[238,98],[298,104],[312,162],[276,205],[248,170],[232,128]], "#ca8a04"); // Africa
    drawLand([[305,46],[425,52],[445,108],[390,136],[352,146],[336,118],[308,92]], "#15803d"); // Asia + India!
    drawLand([[342,108],[364,110],[354,148]], "#16a34a"); // Indian Peninsula highlight
    drawLand([[398,164],[452,168],[458,204],[410,206]], "#d97706"); // Australia

    // Swirling white atmospheric clouds
    x.fillStyle = "rgba(255,255,255,0.46)";
    for (let i = 0; i < 36; i++) {
      x.beginPath();
      x.ellipse((i * 53) % 512, 28 + (i * 31) % 200, 26 + (i % 4) * 14, 5 + (i % 3) * 4, (i % 5) * 0.2 - 0.4, 0, Math.PI * 2);
      x.fill();
    }
    earthTexCache = new THREE.CanvasTexture(c);
    return earthTexCache;
  }

  function getMoonTexture() {
    if (moonTexCache) return moonTexCache;
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#cbd5e1"; x.fillRect(0, 0, 512, 256);
    // Dark lunar maria seas
    for (let i = 0; i < 14; i++) {
      const gx = (i * 79) % 512, gy = 30 + (i * 41) % 190, gr = 25 + (i % 4) * 18;
      const rg = x.createRadialGradient(gx, gy, 4, gx, gy, gr);
      rg.addColorStop(0, "rgba(71,85,105,0.55)"); rg.addColorStop(1, "rgba(71,85,105,0)");
      x.fillStyle = rg; x.beginPath(); x.arc(gx, gy, gr, 0, Math.PI * 2); x.fill();
    }
    // Crisp lunar impact craters
    for (let i = 0; i < 85; i++) {
      const cx = (i * 61 + 17) % 512, cy = 15 + (i * 37) % 226, r = 3 + (i % 6) * 3.5;
      x.fillStyle = "rgba(100,116,139,0.52)"; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "rgba(248,250,252,0.55)"; x.lineWidth = 1.6;
      x.beginPath(); x.arc(cx - 1, cy - 1, r, 0, Math.PI * 2); x.stroke();
    }
    moonTexCache = new THREE.CanvasTexture(c);
    return moonTexCache;
  }

  function getLunarGroundMaps() {
    if (lunarGroundCache) return lunarGroundCache;
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");
    x.fillStyle = "#94a3b8"; x.fillRect(0, 0, 512, 512);
    bx.fillStyle = "#888888"; bx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16000; i++) {
      const px = Math.random() * 512, py = Math.random() * 512;
      const v = 110 + Math.floor(Math.random() * 75);
      x.fillStyle = `rgb(${v},${v+2},${v+5})`; x.fillRect(px, py, 2, 2);
      bx.fillStyle = `rgb(${v},${v},${v})`; bx.fillRect(px, py, 2, 2);
    }
    for (let i = 0; i < 48; i++) {
      const cx = (i * 89 + 29) % 512, cy = (i * 113 + 47) % 512, r = 8 + (i % 5) * 9;
      x.fillStyle = "rgba(51,65,85,0.42)"; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "rgba(226,232,240,0.62)"; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, r + 1.5, 0, Math.PI * 2); x.stroke();
      bx.fillStyle = "#303030"; bx.beginPath(); bx.arc(cx, cy, r, 0, Math.PI * 2); bx.fill();
      bx.strokeStyle = "#f0f0f0"; bx.lineWidth = 4; bx.beginPath(); bx.arc(cx, cy, r + 2, 0, Math.PI * 2); bx.stroke();
    }
    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b);
    [map, bump].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 16); });
    lunarGroundCache = { map, bump };
    return lunarGroundCache;
  }

  function getSpiralGalaxyTexture() {
    if (galaxyTexCache) return galaxyTexCache;
    const c = document.createElement("canvas"); c.width = 1024; c.height = 1024;
    const x = c.getContext("2d");
    x.clearRect(0, 0, 1024, 1024);
    const core = x.createRadialGradient(512, 512, 10, 512, 512, 465);
    core.addColorStop(0.00, "rgba(255,252,235,1.0)");
    core.addColorStop(0.14, "rgba(250,204,21,0.90)");
    core.addColorStop(0.32, "rgba(192,132,252,0.70)");
    core.addColorStop(0.58, "rgba(56,189,248,0.40)");
    core.addColorStop(0.84, "rgba(30,27,75,0.16)");
    core.addColorStop(1.00, "rgba(0,0,0,0)");
    x.fillStyle = core; x.fillRect(0, 0, 1024, 1024);

    for (let arm = 0; arm < 5; arm++) {
      const baseA = (arm / 5) * Math.PI * 2;
      for (let i = 0; i < 300; i++) {
        const t = i / 300;
        const ang = baseA + t * 4.7;
        const rad = 22 + t * 435;
        const px = 512 + Math.cos(ang) * rad + (Math.random() - 0.5) * 48 * t;
        const py = 512 + Math.sin(ang) * rad + (Math.random() - 0.5) * 48 * t;
        x.fillStyle = i % 4 === 0 ? "rgba(125,211,252,0.82)" : i % 4 === 1 ? "rgba(232,121,249,0.72)" : i % 4 === 2 ? "rgba(250,204,21,0.62)" : "rgba(255,255,255,0.95)";
        x.beginPath(); x.arc(px, py, 1.8 + (1 - t) * 5.2, 0, Math.PI * 2); x.fill();
      }
    }
    galaxyTexCache = new THREE.CanvasTexture(c);
    return galaxyTexCache;
  }

  // ---------------- 1. DETAILED 3D ASTRONAUT SPACE SUIT CHARACTER ----------------
  function createAstronautMesh(name = "", isVIP = false) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const suitWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.18 });
    const trimCol = new THREE.MeshStandardMaterial({ color: isVIP ? 0xfacc15 : 0xf97316, roughness: 0.35, metalness: 0.4 });
    const darkJoint = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
    const goldVisor = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.96, roughness: 0.04, envMapIntensity: 2.2 });
    const ledCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Heavy Moon-Boot Legs
    const leftLeg = new THREE.Group(); leftLeg.position.set(-0.30, 1.15, 0);
    const lM = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.05, 0.50), suitWhite); lM.position.y = -0.52; lM.castShadow = true;
    const lBoot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.32, 0.68), darkJoint); lBoot.position.set(0, -1.02, 0.08);
    leftLeg.add(lM, lBoot);

    const rightLeg = new THREE.Group(); rightLeg.position.set(0.30, 1.15, 0);
    const rM = lM.clone(); const rBoot = lBoot.clone();
    rightLeg.add(rM, rBoot);

    const upperBody = new THREE.Group(); upperBody.position.set(0, 1.18, 0);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.38, 0.78), suitWhite); torso.position.y = 0.68; torso.castShadow = true;
    // Chest Control Unit (DCM) + ISRO/Xyrox Mission Stripes
    const chestBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.22), darkJoint); chestBox.position.set(0, 0.82, 0.44);
    const cLed1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.06), ledCyan); cLed1.position.set(-0.14, 0.90, 0.54);
    const cLed2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.06), new THREE.MeshBasicMaterial({ color: 0x4ade80 })); cLed2.position.set(0.14, 0.90, 0.54);
    const waistBelt = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.22, 0.84), trimCol); waistBelt.position.set(0, 0.08, 0);
    // Life-Support PLSS Oxygen & Jetpack Backpack!
    const pack = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.32, 0.56), suitWhite); pack.position.set(0, 0.78, -0.62); pack.castShadow = true;
    const packTrim = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.18, 0.58), trimCol); packTrim.position.set(0, 1.24, -0.62);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 6), darkJoint); ant.position.set(0.38, 1.75, -0.68);
    // Jetpack Thruster Nozzles (Glow blue during EVA spacewalk!)
    const jetL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 8), ledCyan); jetL.rotation.x = Math.PI; jetL.position.set(-0.32, -0.05, -0.66); jetL.visible = false;
    const jetR = jetL.clone(); jetR.position.x = 0.32;
    upperBody.add(torso, chestBox, cLed1, cLed2, waistBelt, pack, packTrim, ant, jetL, jetR);

    // Pressurized Astronaut Arms
    const leftArm = new THREE.Group(); leftArm.position.set(-0.84, 1.18, 0);
    const laM = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.92, 0.42), suitWhite); laM.position.y = -0.45; laM.castShadow = true;
    const laBand = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.14, 0.45), trimCol); laBand.position.y = -0.25;
    const laGlove = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.40), darkJoint); laGlove.position.y = -0.98;
    leftArm.add(laM, laBand, laGlove);

    const rightArm = new THREE.Group(); rightArm.position.set(0.84, 1.18, 0);
    const raM = laM.clone(), raBand = laBand.clone(), raGlove = laGlove.clone();
    const weaponHolder = new THREE.Group(); weaponHolder.position.set(0, -0.98, 0.24);
    rightArm.add(raM, raBand, raGlove, weaponHolder);

    // Bubble Space Helmet + Reflective 24K Gold Solar Visor + Dual Helmet Floodlamps!
    const headGroup = new THREE.Group(); headGroup.position.y = 1.92;
    const neckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.18, 14), darkJoint); neckRing.position.y = -0.46;
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 16), suitWhite); helmet.castShadow = true;
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 14, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.24, Math.PI * 0.52), goldVisor);
    visor.rotation.y = Math.PI / 2; visor.position.set(0, 0.02, 0.12);
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lampL.position.set(-0.56, 0.14, 0.22);
    const lampR = lampL.clone(); lampR.position.x = 0.56;
    const glassesHolder = new THREE.Group(); const helmetMesh = new THREE.Group(); const taxiCap = new THREE.Group();
    headGroup.add(neckRing, helmet, visor, lampL, lampR, glassesHolder, helmetMesh, taxiCap);

    upperBody.add(leftArm, rightArm, headGroup);
    grp.add(leftLeg, rightLeg, upperBody);

    if (name && W3D && W3D.makeLabelSprite) {
      const lbl = W3D.makeLabelSprite((isVIP ? "CMDR " : "ASTRONAUT ") + name, "rgba(8, 20, 44, 0.88)", "#38bdf8");
      lbl.scale.set(6.2, 1.0, 1); lbl.position.y = 4.75; grp.add(lbl);
    }
    grp.userData.parts = { leftLeg, rightLeg, leftArm, rightArm, torso, upperBody, headGroup, glassesHolder, helmetMesh, taxiCap, weaponHolder, jetL, jetR };
    return grp;
  }

  // ---------------- 2. COLOSSAL MULTI-STAGE 3D MOON ROCKET (SPLITTABLE INTO LOWER BOOSTER + UPPER MOON LANDER!) ----------------
  function createMultiStageRocket3D(scale = 1.0) {
    const grp = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.28, envMapIntensity: 1.5 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 });
    const orange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.32, metalness: 0.35 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.18, metalness: 0.88 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.92 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.05, metalness: 0.95 });

    // === STAGE 1: LOWER HEAVY BOOSTER + TWIN SOLID ROCKET BOOSTERS (ISRO LVM-3 / SATURN V STYLE!) ===
    const lowerStage = new THREE.Group();
    const core1 = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 22, 20), white); core1.position.y = 11.5; core1.castShadow = true;
    const band1 = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 2.6, 20), dark); band1.position.y = 4.2;
    const band2 = new THREE.Mesh(new THREE.CylinderGeometry(3.26, 3.26, 1.6, 20), orange); band2.position.y = 17.8;
    const band3 = new THREE.Mesh(new THREE.CylinderGeometry(3.26, 3.26, 0.9, 20), new THREE.MeshStandardMaterial({ color: 0x16a34a })); band3.position.y = 15.8;
    const interstage = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.2, 2.4, 20), dark); interstage.position.y = 23.4;
    [-3.32, 3.32].forEach(px => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 19.5, 8), chrome);
      pipe.position.set(px, 11.2, 0);
      lowerStage.add(pipe);
    });
    for (let n = 0; n < 4; n++) {
      const na = (n / 4) * Math.PI * 2;
      const gBell = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.0, 10), dark);
      gBell.position.set(Math.sin(na) * 1.9, 0.9, Math.cos(na) * 1.9);
      lowerStage.add(gBell);
    }
    lowerStage.add(core1, band1, band2, band3, interstage);

    // Twin Side Solid Strap-On Boosters (S200 ISRO Style!)
    [-4.6, 4.6].forEach(bx => {
      const srb = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 19, 16), white); srb.position.set(bx, 10.2, 0); srb.castShadow = true;
      const sTip = new THREE.Mesh(new THREE.ConeGeometry(1.45, 3.8, 16), orange); sTip.position.set(bx, 21.6, 0);
      const sNoz = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.2, 12), dark); sNoz.position.set(bx, 0.6, 0);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 0.7), chrome); strut.position.set(bx * 0.6, 14, 0);
      lowerStage.add(srb, sTip, sNoz, strut);
    });
    // 4 Swept Tail Stabilizer Fins + Main Engine Bells
    for (let f = 0; f < 4; f++) {
      const ang = (f / 4) * Math.PI * 2 + Math.PI / 4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 3.4), dark);
      fin.position.set(Math.sin(ang) * 4.2, 3.5, Math.cos(ang) * 4.2); fin.rotation.y = ang;
      lowerStage.add(fin);
    }
    const mainNoz = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3.2, 16), dark); mainNoz.position.y = 1.0;
    // Giant Roaring Launch Fire Flame Cone (Stage 1)!
    const mainFlame = new THREE.Group(); mainFlame.position.set(0, -1.2, 0);
    const fOut = new THREE.Mesh(new THREE.ConeGeometry(4.2, 22, 14), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    fOut.rotation.x = Math.PI; fOut.position.y = -11;
    const fIn = new THREE.Mesh(new THREE.ConeGeometry(2.2, 14, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    fIn.rotation.x = Math.PI; fIn.position.y = -7;
    [-4.6, 4.6].forEach(bx => {
      const bfOut = new THREE.Mesh(new THREE.ConeGeometry(1.8, 16, 10), new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
      bfOut.rotation.x = Math.PI; bfOut.position.set(bx, -8.5, 0);
      const bfIn = new THREE.Mesh(new THREE.ConeGeometry(0.95, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
      bfIn.rotation.x = Math.PI; bfIn.position.set(bx, -5.5, 0);
      mainFlame.add(bfOut, bfIn);
    });
    mainFlame.add(fOut, fIn); mainFlame.visible = false;
    lowerStage.add(mainNoz, mainFlame);

    // === STAGE 2: UPPER LUNAR SPACESHIP & MOON LANDER MODULE (SEPARATES CLEANLY IN SPACE!) ===
    const upperStage = new THREE.Group();
    const svc = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 7.6, 20), chrome); svc.position.y = 28.4; svc.castShadow = true;
    const goldFoil = new THREE.Mesh(new THREE.CylinderGeometry(2.92, 3.04, 2.8, 18), gold); goldFoil.position.y = 25.8;
    const crewCap = new THREE.Mesh(new THREE.ConeGeometry(2.85, 6.2, 20), white); crewCap.position.y = 35.3; crewCap.castShadow = true;
    const winDome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 12), glass); winDome.position.set(0, 34.8, 1.55);
    const hatch = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 0.35), dark); hatch.position.set(0, 31.2, 2.85);
    const rearHatchFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.0, 0.42), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    rearHatchFrame.position.set(0, 30.6, -2.85);
    const rearHatchDoor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.45, 0.48), dark);
    rearHatchDoor.position.set(0, 30.6, -2.92);
    upperStage.add(rearHatchFrame, rearHatchDoor);
    const lesTower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, 3.8, 8), orange); lesTower.position.y = 40.0;
    const uNoz = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 14), dark); uNoz.position.y = 23.8;
    // Upper Vacuum Engine Blue-Gold Plasma Flame!
    const upperFlame = new THREE.Mesh(new THREE.ConeGeometry(1.8, 9.5, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false }));
    upperFlame.rotation.x = Math.PI; upperFlame.position.y = 18.2; upperFlame.visible = false;
    // 4 Deployable Lunar Landing Legs!
    const legs = [];
    for (let l = 0; l < 4; l++) {
      const ang = (l / 4) * Math.PI * 2 + Math.PI / 4;
      const legPiv = new THREE.Group(); legPiv.position.set(Math.sin(ang) * 2.8, 25.2, Math.cos(ang) * 2.8); legPiv.rotation.y = ang;
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 6.4, 8), chrome); strut.position.set(0, -2.6, 1.4); strut.rotation.x = -0.46;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.25, 12), gold); pad.position.set(0, -5.4, 2.8);
      legPiv.add(strut, pad); legPiv.visible = false;
      upperStage.add(legPiv); legs.push(legPiv);
    }
    // Deployable Re-entry Parachutes (for Earth Return!)
    const chutes = new THREE.Group(); chutes.position.set(0, 41.5, 0); chutes.visible = false;
    [-4.5, 0, 4.5].forEach((cx, i) => {
      const canopy = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: i === 1 ? 0xf97316 : 0xf8fafc, side: THREE.DoubleSide }));
      canopy.position.set(cx, 7.5, i === 1 ? 1.5 : -1.0);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 8.2, 6), white);
      cord.position.set(cx * 0.5, 3.8, (i === 1 ? 1.5 : -1.0) * 0.5); cord.rotation.z = -cx * 0.1;
      chutes.add(canopy, cord);
    });
    // Fiery Re-Entry Plasma Heatshield Cone!
    const plasmaCone = new THREE.Mesh(new THREE.ConeGeometry(4.4, 6.5, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.72, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    plasmaCone.rotation.x = Math.PI; plasmaCone.position.y = 22.8; plasmaCone.visible = false;

    const solarMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, emissive: 0x0c4a6e, emissiveIntensity: 0.45, metalness: 0.85, roughness: 0.12 });
    [-1, 1].forEach(side => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.12, 2.2), solarMat);
      wing.position.set(side * 6.2, 28.8, 0);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.16, 0.18), chrome);
      frame.position.set(side * 6.2, 28.8, 0);
      const rcs = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.85, 0.55), chrome);
      rcs.position.set(side * 3.05, 30.8, 0);
      upperStage.add(wing, frame, rcs);
    });
    const dockRing = new THREE.Mesh(new THREE.TorusGeometry(2.88, 0.14, 8, 22), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    dockRing.rotation.x = Math.PI / 2; dockRing.position.y = 32.2;
    upperStage.add(dockRing, svc, goldFoil, crewCap, winDome, hatch, lesTower, uNoz, upperFlame, chutes, plasmaCone);
    grp.add(lowerStage, upperStage);
    grp.scale.setScalar(scale);
    grp.userData = { lowerStage, upperStage, mainFlame, upperFlame, legs, chutes, plasmaCone };
    return grp;
  }

  // ---------------- 2B. CONNECTED BUILDING-TO-SPACESHIP GLASS CREW SKYBRIDGE ----------------
  function createConnectedBoardingSkybridge3D() {
    const W3D = window.XyroxWorld3D;
    const pivot = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.82 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.3 });
    const glassWallMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.65 });
    const cyanLed = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.32 });

    const len = 9.9;
    const floor = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, len), deckMat);
    floor.position.set(0, -0.22, len / 2); floor.receiveShadow = true;
    [-1.15, 1.15].forEach(lx => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, len - 0.3), cyanLed);
      strip.position.set(lx, 0.04, len / 2);
      pivot.add(strip);
    });
    for (let k = 1; k <= 4; k++) {
      const chev = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.28), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      chev.position.set(0, 0.05, k * 1.9);
      pivot.add(chev);
    }
    [-1.72, 1.72].forEach(sx => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 3.3, len), glassWallMat); wall.position.set(sx, 1.65, len / 2);
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, len + 0.1), whiteMat); railTop.position.set(sx, 3.32, len / 2);
      const railBot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, len + 0.1), steelMat); railBot.position.set(sx, 0.12, len / 2);
      pivot.add(wall, railTop, railBot);
    });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, len), whiteMat); roof.position.set(0, 3.48, len / 2);
    for (let z = 0.6; z <= len - 0.3; z += 2.2) {
      const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.5, 0.22), orangeMat); ribL.position.set(-1.74, 1.75, z);
      const ribR = ribL.clone(); ribR.position.x = 1.74;
      const ribT = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.22, 0.22), orangeMat); ribT.position.set(0, 3.55, z);
      pivot.add(ribL, ribR, ribT);
    }
    const dockSeal = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.5, 0.7), whiteMat); dockSeal.position.set(0, 1.75, len - 0.15);
    const dockGlow = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.9, 0.76), cyanLed); dockGlow.position.set(0, 1.75, len - 0.12);
    pivot.add(floor, roof, dockSeal, dockGlow);

    if (W3D && W3D.makeSignTexture) {
      const sgn = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.95, 6.2),
        new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("CREW ACCESS PATHWAY -> XYROX-1", "#081226", "#38bdf8") })
      );
      sgn.position.set(1.88, 3.85, len / 2);
      const sgnL = sgn.clone(); sgnL.position.x = -1.88;
      pivot.add(sgn, sgnL);
    }
    return pivot;
  }

  // ---------------- 3. MASSIVE ISRO-STYLE XYROX SPACE CENTER EXTERIOR ----------------
  function createSpaceCenterExterior3D(b) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const w = b.w || 82, h = b.h || 42, d = b.d || 56;

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.25, envMapIntensity: 1.5 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.78 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.72 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 });
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.4 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Huge Concrete Spaceport Complex Campus Slab (132m x 122m)
    const campus = new THREE.Mesh(new THREE.BoxGeometry(w + 54, 0.55, d + 76), concreteMat);
    campus.position.set(0, 0.275, 14); campus.receiveShadow = true; grp.add(campus);

    // Main Colossal Vehicle Assembly Building (VAB) + Mission Control Glass Wing
    const vab = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, h, d * 0.76), whiteMat);
    vab.position.set(-w * 0.14, h / 2 + 0.55, -6); vab.castShadow = true; vab.receiveShadow = true;
    const vabDoor = new THREE.Mesh(new THREE.BoxGeometry(16, h * 0.78, 1.2), steelMat);
    vabDoor.position.set(-w * 0.14, h * 0.39 + 0.55, -6 + d * 0.38 + 0.3);
    // ISRO-Inspired Saffron / White / Green Heritage Stripe across VAB!
    const st1 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.63, 1.8, d * 0.77), orangeMat); st1.position.set(-w * 0.14, h - 4.5, -6);
    const st2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.63, 1.8, d * 0.77), greenMat); st2.position.set(-w * 0.14, h - 7.5, -6);

    // Right Wing: Futuristic Curved Glass Mission Control & Astronaut Training Hall
    const mcWing = new THREE.Mesh(new THREE.BoxGeometry(w * 0.36, 18, d * 0.66), glassMat);
    mcWing.position.set(w * 0.32, 9.55, -4); mcWing.castShadow = true;
    const mcRoof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.39, 1.2, d * 0.70), steelMat);
    mcRoof.position.set(w * 0.32, 18.8, -4);
    const mcLed = new THREE.Mesh(new THREE.BoxGeometry(w * 0.395, 0.35, d * 0.705), cyanGlow);
    mcLed.position.set(w * 0.32, 18.1, -4);
    for (let rib = -2; rib <= 2; rib++) {
      const colRib = new THREE.Mesh(new THREE.BoxGeometry(1.1, h + 1.2, d * 0.78), steelMat);
      colRib.position.set(-w * 0.14 + rib * (w * 0.14), h / 2 + 0.55, -6);
      grp.add(colRib);
    }
    const vabCrownLed = new THREE.Mesh(new THREE.BoxGeometry(w * 0.635, 0.55, d * 0.78), cyanGlow);
    vabCrownLed.position.set(-w * 0.14, h + 0.85, -6);

    [-52, -40].forEach(fx => {
      const sph = new THREE.Mesh(new THREE.SphereGeometry(4.4, 16, 12), whiteMat);
      sph.position.set(fx, 5.4, -18); sph.castShadow = true;
      const band = new THREE.Mesh(new THREE.TorusGeometry(4.45, 0.22, 8, 18), orangeMat);
      band.rotation.x = Math.PI / 2; band.position.set(fx, 5.4, -18);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.4, 3.0, 10), steelMat);
      leg.position.set(fx, 1.8, -18);
      grp.add(sph, band, leg);
    });
    const fuelPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 42, 8), orangeMat);
    fuelPipe.rotation.x = Math.PI / 2; fuelPipe.position.set(-46, 1.8, 3);
    grp.add(fuelPipe, vabCrownLed);

    [[-48, 42], [-20, 42]].forEach(lt => {
      const twr = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.85, 52, 8), steelMat);
      twr.position.set(lt[0], 26, lt[1]);
      const bcn = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      bcn.position.set(lt[0], 52.5, lt[1]);
      grp.add(twr, bcn);
    });

    const cntBoard = new THREE.Mesh(
      new THREE.BoxGeometry(18, 4.2, 0.6),
      new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("XYROX-1 MOON LAUNCH • T-MINUS LIVE", "#020617", "#38bdf8") })
    );
    cntBoard.position.set(28, 12.5, 8);
    grp.add(cntBoard, vab, vabDoor, st1, st2, mcWing, mcRoof, mcLed);

    // Giant Rotating Deep-Space Radar Dish on VAB Roof!
    const dishGrp = new THREE.Group(); dishGrp.position.set(-w * 0.25, h + 1.2, -10);
    const dishBase = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.2, 4.5, 12), steelMat); dishBase.position.y = 2.25;
    const dishBowl = new THREE.Mesh(new THREE.SphereGeometry(7.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), whiteMat);
    dishBowl.position.set(0, 8.2, 0); dishBowl.rotation.x = Math.PI + 0.55;
    const dishNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 6.0, 8), orangeMat); dishNeedle.position.set(0, 7.6, 2.2); dishNeedle.rotation.x = 0.55;
    dishGrp.add(dishBase, dishBowl, dishNeedle);
    grp.add(dishGrp);

    // === OUTDOOR LAUNCH PAD A (LEFT FRONT): GIANT XYROX-1 MOON ROCKET + CONNECTED BUILDING-TO-SPACESHIP SKYBRIDGE! ===
    const padAX = -34, padAZ = 28;
    const padA = new THREE.Mesh(new THREE.BoxGeometry(26, 2.4, 26), concreteMat); padA.position.set(padAX, 1.4, padAZ);
    const padARing = new THREE.Mesh(new THREE.RingGeometry(7.5, 9.2, 24), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide }));
    padARing.rotation.x = -Math.PI / 2; padARing.position.set(padAX, 2.66, padAZ);
    for (let cl = 0; cl < 4; cl++) {
      const ca = (cl / 4) * Math.PI * 2;
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 2.4), steelMat);
      clamp.position.set(padAX + Math.sin(ca) * 5.2, 3.8, padAZ + Math.cos(ca) * 5.2);
      clamp.rotation.y = ca;
      grp.add(clamp);
    }
    const gantryA = new THREE.Mesh(new THREE.BoxGeometry(4.4, 44, 4.4), redMat); gantryA.position.set(padAX - 9.8, 22.8, padAZ); gantryA.castShadow = true;
    const gantryArm = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.4, 2.2), whiteMat); gantryArm.position.set(padAX - 4.4, 35.5, padAZ);

    // Panoramic Glass Astronaut Elevator Tower on VAB Wall leading directly into the Crew Boarding Skybridge!
    const vabElevShaft = new THREE.Mesh(new THREE.BoxGeometry(4.8, 35.5, 3.2), glassMat);
    vabElevShaft.position.set(padAX, 18.2, 14.8);
    const vabAirlockGate = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.6, 1.2), steelMat);
    vabAirlockGate.position.set(padAX, 33.4, 15.6);
    const vabGateGlow = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 1.3), cyanGlow);
    vabGateGlow.position.set(padAX, 33.3, 15.65);
    grp.add(vabElevShaft, vabAirlockGate, vabGateGlow);

    // Connected Building-to-Spaceship Illuminated Glass Crew Pathway (Skybridge)!
    const boardingBridge = createConnectedBoardingSkybridge3D();
    boardingBridge.position.set(padAX, 31.4, 15.4);
    const rocketA = createMultiStageRocket3D(1.0); rocketA.position.set(padAX, 2.6, padAZ);
    grp.add(padA, padARing, gantryA, gantryArm, boardingBridge, rocketA);

    // === OUTDOOR LAUNCH PAD B (RIGHT BACK): SECONDARY SATELLITE ROCKET + GANTRY! ===
    const padBX = 46, padBZ = -10;
    const padB = new THREE.Mesh(new THREE.BoxGeometry(20, 2.0, 20), concreteMat); padB.position.set(padBX, 1.2, padBZ);
    const gantryB = new THREE.Mesh(new THREE.BoxGeometry(3.5, 34, 3.5), redMat); gantryB.position.set(padBX + 7.5, 18, padBZ);
    const rocketB = createMultiStageRocket3D(0.76); rocketB.position.set(padBX, 2.2, padBZ);
    grp.add(padB, gantryB, rocketB);

    // === SPACE CENTER GROUND RETURN LANDING PAD C (FRONT RIGHT — WHERE MOON SHIPS LAND BACK ON EARTH!) ===
    const padCX = 28, padCZ = 32;
    const padC = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 15.2, 0.8, 28), steelMat); padC.position.set(padCX, 0.72, padCZ);
    const ringC1 = new THREE.Mesh(new THREE.RingGeometry(11.0, 12.2, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
    ringC1.rotation.x = -Math.PI / 2; ringC1.position.set(padCX, 1.16, padCZ);
    const ringC2 = new THREE.Mesh(new THREE.RingGeometry(5.5, 6.4, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
    ringC2.rotation.x = -Math.PI / 2; ringC2.position.set(padCX, 1.17, padCZ);
    const padSign = new THREE.Mesh(new THREE.BoxGeometry(14, 2.2, 0.4), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("EARTH RETURN LANDING PAD", "#0c4a6e", "#facc15") }));
    padSign.position.set(padCX, 3.2, padCZ - 15.5);
    grp.add(padC, ringC1, ringC2, padSign);

    // Grand Illuminated Entrance Canopy, Mega Signboard & Entry Portal
    const mainSign = new THREE.Mesh(new THREE.BoxGeometry(34, 4.8, 0.9), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("XYROX SPACE CENTER (ISRO)", "#081226", "#facc15") }));
    mainSign.position.set(0, 22.5, d / 2 - 4);
    const door = new THREE.Mesh(new THREE.BoxGeometry(7.6, 6.2, 0.6), glassMat); door.position.set(0, 3.6, d / 2 - 12);
    const portal = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.4, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.68, d / 2 + 4.5);
    grp.add(mainSign, door, portal);

    const lbl = W3D.makeLabelSprite("XYROX SPACE CENTER • MOON MISSIONS & GRAVITY LAB", "rgba(8, 18, 42, 0.92)", "#facc15");
    lbl.scale.set(24, 3.2, 1); lbl.position.y = h + 18; grp.add(lbl);

    grp.position.set(b.x, 0, b.z);
    grp.userData = { roofCar: dishGrp, portal, keepNeon: true, boardingBridge, padRocketStatic: rocketA };
    return grp;
  }

  // ---------------- 4. MASSIVE MULTI-ROOM XYROX SPACE CENTER INTERIOR ----------------
  function buildSpaceCenterInterior3D(building) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const hotspots = [];
    const colliders = [];
    const displayCars = [];
    const stairs = [];
    const upperFloors = [];
    const rw = 74, rd = 64, rh = 20.0;

    // Bright High-Tech Aerospace Hangar Lighting
    grp.add(new THREE.AmbientLight(0xe0f2fe, 0.80));
    const p1 = new THREE.PointLight(0xffffff, 1.35, 95); p1.position.set(0, rh - 2, 0);
    const p2 = new THREE.PointLight(0x38bdf8, 1.05, 68); p2.position.set(-22, 10, 6);
    const p3 = new THREE.PointLight(0xf97316, 0.85, 65); p3.position.set(22, 10, -14);
    grp.add(p1, p2, p3);

    // Polished Aerospace Hangar Floor with Yellow Safety Guidelines
    const fc = document.createElement("canvas"); fc.width = 512; fc.height = 512;
    const fx = fc.getContext("2d");
    fx.fillStyle = "#1e293b"; fx.fillRect(0, 0, 512, 512);
    fx.strokeStyle = "rgba(148,163,184,0.22)"; fx.lineWidth = 3;
    for (let i = 0; i < 512; i += 64) { fx.strokeRect(i, 0, 64, 512); fx.strokeRect(0, i, 512, 64); }
    fx.fillStyle = "rgba(250,204,21,0.22)"; fx.fillRect(240, 0, 32, 512);
    const fTex = new THREE.CanvasTexture(fc); fTex.wrapS = fTex.wrapT = THREE.RepeatWrapping; fTex.repeat.set(5, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.25, metalness: 0.35 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; grp.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.6, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = rh; grp.add(ceil);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.25 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.8 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.30, metalness: 0.85, roughness: 0.08 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 });
    const cyanLed = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const goldLed = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    const bW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); bW.position.set(0, rh / 2, -rd / 2);
    const fW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); fW.position.set(0, rh / 2, rd / 2);
    const lW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); lW.position.set(-rw / 2, rh / 2, 0);
    const rW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); rW.position.set(rw / 2, rh / 2, 0);
    grp.add(bW, fW, lW, rW);

    // Exit Airlock Door (+Z)
    const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(6.0, 6.0, 0.5), steelMat); exitDoor.position.set(0, 3.0, rd / 2 - 0.65);
    const exitSign = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.3, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("EXIT TO SPACEPORT GROUND", "#14532d", "#4ade80") })); exitSign.position.set(0, 6.8, rd / 2 - 0.72);
    const exitRing = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.3, 20), new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide })); exitRing.rotation.x = -Math.PI / 2; exitRing.position.set(0, 0.14, rd / 2 - 3.2);
    grp.add(exitDoor, exitSign, exitRing);
    hotspots.push({ type: "exit", label: "EXIT SPACE CENTER TO CITY", x: 0, y: 0, z: rd / 2 - 3.2 });

    // ==================== ROOM 1: MISSION CONTROL & PRE-FLIGHT SECURITY CHECK-IN (FRONT-LEFT) ====================
    const mcX = -21, mcZ = 16;
    const mcDesk = new THREE.Mesh(new THREE.BoxGeometry(13.5, 2.2, 2.6), steelMat); mcDesk.position.set(mcX, 1.1, mcZ);
    const mcScreen = new THREE.Mesh(new THREE.BoxGeometry(14.5, 4.6, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("1. MISSION CONTROL & CHECK-IN", "#0c4a6e", "#facc15") })); mcScreen.position.set(mcX, 6.5, mcZ - 3.8);
    const flightDir = W3D.createDudeCharacter("#f8fafc", "ISRO Chief Dr. Arjun", false, "gold", "male"); flightDir.position.set(mcX, 0, mcZ - 2.2);
    const checkRing = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.2, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })); checkRing.rotation.x = -Math.PI / 2; checkRing.position.set(mcX, 0.14, mcZ + 3.4);
    grp.add(mcDesk, mcScreen, flightDir, checkRing);
    colliders.push({ minX: mcX - 6.9, maxX: mcX + 6.9, minZ: mcZ - 1.4, maxZ: mcZ + 1.4, minY: 0, maxY: 3.5 });
    hotspots.push({ type: "space_checkin", label: "1. PRE-FLIGHT MEDICAL & SECURITY CHECK", x: mcX, y: 0, z: mcZ + 3.4 });

    // ==================== ROOM 2: ASTRONAUT SPACE SUIT GEAR BAY (FRONT-RIGHT) ====================
    const suX = 21, suZ = 16;
    const suPad = new THREE.Mesh(new THREE.BoxGeometry(14, 0.45, 7.5), steelMat); suPad.position.set(suX, 0.22, suZ - 1.5);
    const suSign = new THREE.Mesh(new THREE.BoxGeometry(14.5, 2.2, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("2. ASTRONAUT SPACE SUIT BAY", "#7c2d12", "#fef08a") })); suSign.position.set(suX, 7.8, suZ - 4.5);
    // 2 Illuminated Display Space Suits inside glass pods!
    [-3.6, 3.6].forEach(ox => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 5.4, 16), glassMat); pod.position.set(suX + ox, 3.1, suZ - 1.6);
      const dispSuit = createAstronautMesh("", ox > 0); dispSuit.position.set(suX + ox, 0.48, suZ - 1.6);
      displayCars.push(dispSuit);
      grp.add(pod, dispSuit);
    });
    const suRing = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.2, 20), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide })); suRing.rotation.x = -Math.PI / 2; suRing.position.set(suX, 0.14, suZ + 4.2);
    grp.add(suPad, suSign, suRing);
    colliders.push({ minX: suX - 6.5, maxX: suX + 6.5, minZ: suZ - 4.5, maxZ: suZ + 1.2, minY: 0, maxY: 6.2 });
    hotspots.push({ type: "space_suit", label: "2. WEAR / REMOVE 3D SPACE SUIT", x: suX, y: 0, z: suZ + 4.2 });

    // ==================== ROOM 3: MOON GRAVITY SIMULATOR MACHINE (CENTER-LEFT — ANYONE CAN TEST!) ====================
    const mgX = -21, mgZ = -6, mgR = 8.4;
    const mgBase = new THREE.Mesh(new THREE.CylinderGeometry(mgR + 0.8, mgR + 1.2, 0.55, 28), steelMat); mgBase.position.set(mgX, 0.27, mgZ);
    const mgFloor = new THREE.Mesh(new THREE.CircleGeometry(mgR, 28), new THREE.MeshStandardMaterial({ map: getLunarGroundMaps().map, roughness: 0.85 }));
    mgFloor.rotation.x = -Math.PI / 2; mgFloor.position.set(mgX, 0.58, mgZ);
    // Open-Front Curved Anti-Gravity Energy Containment Dome + Rotating Holographic Rings!
    const mgWall = new THREE.Mesh(new THREE.CylinderGeometry(mgR, mgR, 12.5, 24, 1, true, Math.PI * 0.25, Math.PI * 1.5), glassMat);
    mgWall.position.set(mgX, 6.8, mgZ);
    const mgRingTop = new THREE.Mesh(new THREE.TorusGeometry(mgR, 0.28, 8, 28), cyanLed); mgRingTop.rotation.x = Math.PI / 2; mgRingTop.position.set(mgX, 13.0, mgZ);
    const mgRingMid = new THREE.Mesh(new THREE.TorusGeometry(mgR + 0.2, 0.18, 8, 28), goldLed); mgRingMid.rotation.x = Math.PI / 2; mgRingMid.position.set(mgX, 6.6, mgZ);
    const mgRotor = new THREE.Group(); mgRotor.position.set(mgX, 13.4, mgZ);
    const mgOrb = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12), new THREE.MeshStandardMaterial({ map: getMoonTexture() }));
    mgRotor.add(mgOrb); displayCars.push(mgRotor);
    const mgSign = new THREE.Mesh(new THREE.BoxGeometry(15, 2.2, 0.35), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("MOON GRAVITY SIMULATOR (FREE TEST)", "#0c4a6e", "#38bdf8") }));
    mgSign.position.set(mgX, 15.2, mgZ + mgR);
    grp.add(mgBase, mgFloor, mgWall, mgRingTop, mgRingMid, mgRotor, mgSign);
    hotspots.push({ type: "moon_sim_toggle", label: "TEST MOON GRAVITY MACHINE (JUMP & FLOAT!)", x: mgX, y: 0, z: mgZ + mgR + 1.5 });

    // ==================== ROOM 4: GIANT ROCKET HANGAR & WALKABLE BOARDING GANTRY BRIDGE (BACK WING) ====================
    // Display Mini-Rockets standing in Hangar
    const dispR1 = createMultiStageRocket3D(0.36); dispR1.position.set(25, 0.1, -18); grp.add(dispR1);
    const dispR2 = createMultiStageRocket3D(0.30); dispR2.position.set(14, 0.1, -24); grp.add(dispR2);
    colliders.push({ minX: 22, maxX: 28, minZ: -21, maxZ: -15, minY: 0, maxY: 16 });

    // Colossal Primary XYROX-1 MOON ROCKET standing in Center-Back Hangar Launch Bay!
    const rX = 0, rZ = -21;
    const heroRocket = createMultiStageRocket3D(0.55); heroRocket.position.set(rX, 0.1, rZ); grp.add(heroRocket);
    colliders.push({ minX: rX - 3.6, maxX: rX + 3.6, minZ: rZ - 3.6, maxZ: rZ + 3.6, minY: 0, maxY: 20 });

    // WALKABLE ELEVATED CREW BOARDING GANTRY WALKWAY (Walk UP stairs -> across bridge -> right to Rocket Hatch Door!)
    const gY = 6.2;
    const stX = 7.5, stW = 4.2, zLow = 2.0, zHigh = -11.5;
    for (let s = 0; s < 14; s++) {
      const frac = (s + 0.5) / 14;
      const step = new THREE.Mesh(new THREE.BoxGeometry(stW, 0.35, Math.abs(zHigh - zLow) / 14 + 0.3), steelMat);
      step.position.set(stX, frac * gY, zLow + frac * (zHigh - zLow)); grp.add(step);
    }
    stairs.push({ minX: stX - stW / 2, maxX: stX + stW / 2, zLow, zHigh, yLow: 0, yHigh: gY });

    // Elevated Boarding Deck & Crew Access Bridge connecting straight to Rocket Door!
    const deck = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.45, 7.2), steelMat); deck.position.set(3.2, gY - 0.22, -14.5); grp.add(deck);
    const deckLed = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.14, 7.3), cyanLed); deckLed.position.set(3.2, gY - 0.05, -14.5); grp.add(deckLed);
    upperFloors.push({ minX: -4.2, maxX: 10.6, minZ: -18.2, maxZ: -10.8, y: gY });
    const gSign = new THREE.Mesh(new THREE.BoxGeometry(12, 1.8, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("3. BOARD ROCKET -> LAUNCH TO MOON!", "#7f1d1d", "#fef08a") }));
    gSign.position.set(0, gY + 5.2, -17.5);
    const boardRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.2, 22), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide }));
    boardRing.rotation.x = -Math.PI / 2; boardRing.position.set(0, gY + 0.14, -15.6);
    grp.add(gSign, boardRing);

    // Hotspot on Elevated Gantry Bridge AND Ground Quick-Board Backup
    hotspots.push({ type: "space_board_rocket", label: "3. BOARD XYROX-1 ROCKET & LAUNCH TO SPACE!", x: 0, y: gY, z: -15.6 });
    hotspots.push({ type: "space_board_rocket", label: "3. WALK UP GANTRY OR QUICK-BOARD ROCKET!", x: 0, y: 0, z: -12.0 });

    return {
      group: grp,
      bounds: { halfW: rw / 2 - 2.2, halfD: rd / 2 - 2.2 },
      hotspots, displayCars, colliders, stairs, upperFloors,
      moonGravityZone: { x: mgX, z: mgZ, r: mgR }
    };
  }

  // ---------------- 5. WALKABLE & SITTABLE IN-FLIGHT SPACESHIP CABIN (PANORAMIC GLASS DOME OVERLOOKING FULL 3D EARTH!) ----------------
  function buildSpaceshipCabin3D() {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const hotspots = [];
    const colliders = [];
    const rw = 18, rd = 24, rh = 8.4;

    grp.add(new THREE.AmbientLight(0xdbeafe, 0.85));
    const p1 = new THREE.PointLight(0x38bdf8, 1.3, 45); p1.position.set(0, 6.8, 0);
    const p2 = new THREE.PointLight(0xffffff, 1.1, 38); p2.position.set(0, 6.2, -8);
    grp.add(p1, p2);

    const floorMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.55 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.45 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.7 });
    const cyanLed = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0.9 });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), floorMat); floor.rotation.x = -Math.PI / 2; grp.add(floor);
    const aisleLedL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, rd - 2), cyanLed); aisleLedL.position.set(-2.4, 0.03, 0);
    const aisleLedR = aisleLedL.clone(); aisleLedR.position.x = 2.4;
    grp.add(aisleLedL, aisleLedR);

    // Side & Rear Walls + Panoramic Glass Skylight Roof & Giant Front Observation Window (Completely Transparent so you see REAL 3D EARTH, GALAXY & ASTEROIDS outside!)
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.6), wallMat); rearWall.position.set(0, rh / 2, rd / 2);
    const lowWallL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.4, rd), wallMat); lowWallL.position.set(-rw / 2, 1.2, 0);
    const lowWallR = lowWallL.clone(); lowWallR.position.x = rw / 2;
    const glassL = new THREE.Mesh(new THREE.BoxGeometry(0.15, rh - 2.4, rd), glassMat); glassL.position.set(-rw / 2, 2.4 + (rh - 2.4) / 2, 0);
    const glassR = glassL.clone(); glassR.position.x = rw / 2;
    const glassFront = new THREE.Mesh(new THREE.BoxGeometry(rw, rh - 1.8, 0.15), glassMat); glassFront.position.set(0, 1.8 + (rh - 1.8) / 2, -rd / 2);
    const lowFront = new THREE.Mesh(new THREE.BoxGeometry(rw, 1.8, 0.6), darkMat); lowFront.position.set(0, 0.9, -rd / 2);
    const glassRoof = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), glassMat); glassRoof.rotation.x = Math.PI / 2; glassRoof.position.y = rh;
    grp.add(rearWall, lowWallL, lowWallR, glassL, glassR, glassFront, lowFront, glassRoof);

    // Sleek Structural Titanium Window Ribs
    for (let z = -rd / 2; z <= rd / 2; z += 6) {
      const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.32, rh, 0.32), darkMat); ribL.position.set(-rw / 2 + 0.2, rh / 2, z);
      const ribR = ribL.clone(); ribR.position.x = rw / 2 - 0.2;
      const ribT = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.32, 0.32), darkMat); ribT.position.set(0, rh - 0.16, z);
      grp.add(ribL, ribR, ribT);
    }

    // Forward Cockpit Console + Glowing Holographic Star Map + 2 Sittable Pilot Chairs!
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.65, 2.2), darkMat); consoleBox.position.set(0, 0.82, -rd / 2 + 2.4);
    const holoScreen = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.8), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("XYROX STARSHIP • FLIGHT DECK", "#082f49", "#38bdf8") }));
    holoScreen.position.set(0, 2.2, -rd / 2 + 2.1); holoScreen.rotation.x = -0.3;
    grp.add(consoleBox, holoScreen);
    colliders.push({ minX: -5.0, maxX: 5.0, minZ: -rd / 2 + 1.1, maxZ: -rd / 2 + 3.6 });

    function addCrewChair(cx, cz, rotY, label) {
      const ch = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 1.7), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })); seat.position.y = 0.72;
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.95, 0.35), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })); back.position.set(0, 1.65, 0.72);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.72, 10), darkMat); ped.position.y = 0.36;
      ch.add(seat, back, ped); ch.position.set(cx, 0, cz); ch.rotation.y = rotY; grp.add(ch);
      hotspots.push({ type: "sit", label, x: cx, y: 0, z: cz, seatY: 0.95, rotY });
    }
    addCrewChair(-2.8, -rd / 2 + 5.6, Math.PI, "SIT IN COMMANDER PILOT SEAT");
    addCrewChair(2.8, -rd / 2 + 5.6, Math.PI, "SIT IN CO-PILOT SEAT");
    addCrewChair(-5.6, 2.5, -Math.PI / 2, "SIT AT EARTH OBSERVATION WINDOW");
    addCrewChair(5.6, 2.5, Math.PI / 2, "SIT AT GALAXY OBSERVATION WINDOW");

    // Rear EVA Airlock Hatch Door (Step out into Deep Space with Tether Belt!)
    const airDoor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.8, 0.4), new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.5 })); airDoor.position.set(0, 2.4, rd / 2 - 0.5);
    const airSign = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.1, 0.25), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("EVA AIRLOCK -> SPACEWALK", "#7c2d12", "#fef08a") })); airSign.position.set(0, 5.6, rd / 2 - 0.6);
    const airRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 2.0, 20), new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide })); airRing.rotation.x = -Math.PI / 2; airRing.position.set(0, 0.1, rd / 2 - 2.8);
    grp.add(airDoor, airSign, airRing);
    hotspots.push({ type: "space_eva_airlock", label: "OPEN AIRLOCK -> EVA SPACEWALK (TETHER BELT)", x: 0, y: 0, z: rd / 2 - 2.8 });

    return { group: grp, bounds: { halfW: rw / 2 - 1.6, halfD: rd / 2 - 1.6 }, hotspots, colliders };
  }

  // ---------------- 6. DEEP SPACE COSMOS ENVIRONMENT (FULL 3D EARTH, MOON, SPIRAL GALAXY, ASTEROID FIELD & STARS!) ----------------
  function buildDeepSpaceEnvironment() {
    const grp = new THREE.Group();

    // 1) Dense Twinkling 3D Starfield Sphere
    const sPos = [];
    for (let i = 0; i < 1600; i++) {
      const u = Math.random(), v = Math.random();
      const th = 2 * Math.PI * u, ph = Math.acos(2 * v - 1);
      const r = 340 + Math.random() * 240;
      sPos.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.Float32BufferAttribute(sPos, 3));
    const stars = new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.85, transparent: true, opacity: 0.95 }));
    grp.add(stars);

    // 2) BREATHTAKING FULL 3D EARTH + GLOWING BLUE ATMOSPHERIC HALO!
    const earthGrp = new THREE.Group();
    const earth = new THREE.Mesh(new THREE.SphereGeometry(58, 36, 28), new THREE.MeshStandardMaterial({ map: getEarthTexture(), roughness: 0.55, metalness: 0.08 }));
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(61.2, 32, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24, side: THREE.BackSide }));
    earthGrp.add(earth, atmo);
    earthGrp.position.set(0, -18, -155);
    grp.add(earthGrp);

    // 3) GIANT CRATERED 3D MOON AHEAD!
    const moon = new THREE.Mesh(new THREE.SphereGeometry(32, 32, 24), new THREE.MeshStandardMaterial({ map: getMoonTexture(), roughness: 0.92 }));
    moon.position.set(145, 52, -230);
    grp.add(moon);

    // 4) GIANT GLOWING SPIRAL GALAXY & NEBULA IN DEEP SPACE!
    const galMat = new THREE.MeshBasicMaterial({ map: getSpiralGalaxyTexture(), transparent: true, opacity: 0.88, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const galaxy = new THREE.Mesh(new THREE.PlaneGeometry(280, 280), galMat);
    galaxy.position.set(-185, 85, -240); galaxy.rotation.set(0.35, 0.55, 0.2);
    const neb2 = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), new THREE.MeshBasicMaterial({ map: getSpiralGalaxyTexture(), color: 0xec4899, transparent: true, opacity: 0.52, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    neb2.position.set(210, 115, -280); neb2.rotation.set(-0.25, -0.45, 0.9);
    const saturnGrp = new THREE.Group();
    const satBody = new THREE.Mesh(new THREE.SphereGeometry(22, 24, 18), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.72, metalness: 0.1 }));
    const satRing = new THREE.Mesh(new THREE.RingGeometry(28, 46, 36), new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.58, side: THREE.DoubleSide }));
    satRing.rotation.x = Math.PI / 2 - 0.35; satRing.rotation.y = 0.22;
    saturnGrp.add(satBody, satRing);
    saturnGrp.position.set(-220, -45, -260);
    const sunCore = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 14), new THREE.MeshBasicMaterial({ color: 0xfffbeb }));
    const sunHalo = new THREE.Mesh(new THREE.SphereGeometry(26, 16, 14), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }));
    sunCore.position.set(240, 140, 180); sunHalo.position.copy(sunCore.position);
    grp.add(galaxy, neb2, saturnGrp, sunCore, sunHalo);

    // 5) 28 TUMBLING 3D SPACE ASTEROIDS (Visible right outside spaceship & during EVA Spacewalk!)
    const astMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92, metalness: 0.15 });
    const astDark = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.95 });
    const asteroids = [];
    for (let i = 0; i < 28; i++) {
      const rad = 1.6 + (i % 5) * 1.45;
      const aMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), i % 2 === 0 ? astMat : astDark);
      aMesh.scale.set(1 + (i % 3) * 0.25, 0.8 + (i % 2) * 0.35, 1.1);
      const ang = (i / 28) * Math.PI * 2;
      const dist = 34 + (i % 6) * 16;
      aMesh.position.set(Math.cos(ang) * dist, ((i % 7) - 3) * 11, Math.sin(ang) * dist - 18);
      grp.add(aMesh);
      asteroids.push({ mesh: aMesh, rx: 0.008 + (i % 4) * 0.004, ry: 0.011 + (i % 3) * 0.005, driftX: Math.cos(ang) * 0.025, driftZ: Math.sin(ang) * 0.025 });
    }

    // Bright Cosmic Sun Light so Earth, Spaceship, Astronaut & Asteroids look crisp and cinematic!
    grp.add(new THREE.AmbientLight(0xcbd5e1, 0.52));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.65); sun.position.set(180, 120, 140);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.55); rim.position.set(-140, -60, -100);
    grp.add(sun, rim);

    return { group: grp, earthGrp, earth, moon, galaxy, asteroids };
  }

  // ---------------- 7. FULL 3D WALKABLE MOON WORLD (CRATERS, EARTHRISE, LUNAR BASE, FLAG, ROVER & LANDED SPACESHIP!) ----------------
  function buildMoonWorld3D(parentGroup) {
    const W3D = window.XyroxWorld3D;
    const gMaps = getLunarGroundMaps();
    const colliders = [];
    const circles = [];

    // 1) Huge High-Detail Cratered Lunar Regolith Basin (1200m x 1200m — ZERO trees, ZERO cars!)
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(1200, 1200),
      new THREE.MeshStandardMaterial({ map: gMaps.map, bumpMap: gMaps.bump, bumpScale: 0.58, roughness: 0.92, metalness: 0.05 })
    );
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    parentGroup.add(ground);

    // 2) Dramatic 360° Distant Lunar Mountain Ridge & Crater Wall Horizon!
    const mtnMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95, metalness: 0.04 });
    const mtnLight = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.92, metalness: 0.05 });
    for (let m = 0; m < 36; m++) {
      const ang = (m / 36) * Math.PI * 2;
      const dist = 340 + (m % 4) * 32;
      const h = 42 + (m % 5) * 22;
      const rad = 46 + (m % 3) * 18;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 7), m % 2 === 0 ? mtnMat : mtnLight);
      peak.position.set(Math.cos(ang) * dist, h * 0.45 - 2, Math.sin(ang) * dist);
      peak.rotation.y = m * 0.7;
      parentGroup.add(peak);
    }

    // 3) Sculpted 3D Lunar Craters + Glowing Lunar Mineral Crystals + Basalt Rocks!
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.94 });
    const bowlMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.98, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 });
    const crystalMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.4 });
    const craterCoords = [[-45, -35, 18], [55, -48, 24], [-72, 42, 22], [68, 52, 16], [0, -92, 30], [-110, -80, 26], [115, -18, 20], [15, 88, 24], [-135, 95, 28], [140, 85, 25]];
    craterCoords.forEach((cc, idx) => {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(cc[2], 2.3, 8, 26), rimMat);
      torus.rotation.x = Math.PI / 2; torus.scale.set(1, 1, 0.48); torus.position.set(cc[0], 0.45, cc[1]);
      const bowl = new THREE.Mesh(new THREE.CircleGeometry(cc[2] * 0.92, 22), bowlMat);
      bowl.rotation.x = -Math.PI / 2; bowl.position.set(cc[0], 0.04, cc[1]);
      parentGroup.add(torus, bowl);
      if (idx % 2 === 0) {
        const cg = new THREE.Group(); cg.position.set(cc[0], 0.1, cc[1]);
        for (let k = 0; k < 3; k++) {
          const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.75 + k * 0.25, 0), crystalMat);
          cr.scale.set(0.6, 1.8, 0.6);
          cr.position.set((k - 1) * 0.9, 0.9 + k * 0.25, (k % 2 ? 0.5 : -0.4));
          cr.rotation.set(0.15 * k, k * 1.1, (k - 1) * 0.22);
          cg.add(cr);
        }
        parentGroup.add(cg);
      }
    });
    for (let i = 0; i < 46; i++) {
      const ang = (i / 46) * Math.PI * 2 + i * 0.3;
      const dist = 28 + (i % 9) * 20;
      const rx = Math.cos(ang) * dist, rz = Math.sin(ang) * dist;
      const rad = 0.9 + (i % 4) * 0.72;
      const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), i % 3 === 0 ? rimMat : rockMat);
      rk.scale.set(1.2, 0.72, 1.0);
      rk.position.set(rx, rad * 0.42, rz); rk.castShadow = true;
      parentGroup.add(rk);
      circles.push({ x: rx, z: rz, r: rad * 0.9, topY: rad * 1.1 });
    }

    // 4) Crisp Deep-Space Starfield, Giant Glowing EARTHRISE & Spiral Galaxy!
    const sPos = [];
    for (let i = 0; i < 1800; i++) {
      const u = Math.random();
      const th = 2 * Math.PI * u, ph = Math.acos(Math.random() * 0.94);
      const r = 490;
      sPos.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) + 18, r * Math.sin(ph) * Math.sin(th));
    }
    const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute("position", new THREE.Float32BufferAttribute(sPos, 3));
    parentGroup.add(new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.3 })));

    const earthRise = new THREE.Group();
    earthRise.add(
      new THREE.Mesh(new THREE.SphereGeometry(62, 36, 26), new THREE.MeshStandardMaterial({ map: getEarthTexture(), roughness: 0.48 })),
      new THREE.Mesh(new THREE.SphereGeometry(65.5, 32, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, side: THREE.BackSide }))
    );
    earthRise.position.set(-140, 185, -340);
    parentGroup.add(earthRise);

    const galaxy = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshBasicMaterial({ map: getSpiralGalaxyTexture(), transparent: true, opacity: 0.92, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    galaxy.position.set(170, 205, -320); galaxy.rotation.set(0.3, -0.4, 0.2);
    const moonSat = new THREE.Group();
    moonSat.add(
      new THREE.Mesh(new THREE.SphereGeometry(24, 22, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 })),
      (() => { const r = new THREE.Mesh(new THREE.RingGeometry(31, 49, 32), new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.55, side: THREE.DoubleSide })); r.rotation.x = Math.PI / 2 - 0.3; return r; })()
    );
    moonSat.position.set(280, 140, 260);
    parentGroup.add(galaxy, moonSat);

    // 5) Illuminated Lunar Landing Pad + Landed Moon Spaceship + Glowing Beacons!
    const padSteel = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.78 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const goldGlow = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const lunarPad = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.2, 0.35, 28), padSteel);
    lunarPad.position.set(0, 0.16, -14); lunarPad.receiveShadow = true;
    const padRing = new THREE.Mesh(new THREE.RingGeometry(9.6, 10.4, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
    padRing.rotation.x = -Math.PI / 2; padRing.position.set(0, 0.37, -14);
    parentGroup.add(lunarPad, padRing);
    for (let b = 0; b < 8; b++) {
      const ba = (b / 8) * Math.PI * 2;
      const bPost = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.1, 8), padSteel);
      bPost.position.set(Math.sin(ba) * 11.2, 0.65, -14 + Math.cos(ba) * 11.2);
      const bBulb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), b % 2 === 0 ? cyanGlow : goldGlow);
      bBulb.position.set(Math.sin(ba) * 11.2, 1.32, -14 + Math.cos(ba) * 11.2);
      parentGroup.add(bPost, bBulb);
    }

    const lander = createMultiStageRocket3D(0.88);
    lander.userData.lowerStage.visible = false;
    lander.userData.legs.forEach(l => { l.visible = true; });
    lander.position.set(0, -17.0, -14);
    const returnRing = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.4, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
    returnRing.rotation.x = -Math.PI / 2; returnRing.position.set(0, 0.38, -4.5);
    const lLbl = W3D.makeLabelSprite("XYROX MOON SPACESHIP (BOARD TO RETURN TO EARTH)", "rgba(8,20,44,0.92)", "#38bdf8");
    lLbl.scale.set(17, 2.5, 1); lLbl.position.set(0, 22.0, -14);
    parentGroup.add(lander, returnRing, lLbl);
    circles.push({ x: 0, z: -14, r: 4.5, topY: 18 });

    // 6) Iconic Xyrox Space Flag planted beside the Landing Pad!
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 6.4, 8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9 }));
    flagPole.position.set(11.5, 3.2, -6);
    const flagCloth = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.1, 0.12), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("XYROX • ISRO MOON", "#f97316", "#ffffff") }));
    flagCloth.position.set(13.3, 5.2, -6);
    parentGroup.add(flagPole, flagCloth);

    // 7) Upgraded Xyrox Lunar Science Outpost Alpha (Habitat Dome + Airlock + Solar Panels + Rotating Comms Dish!)
    const whiteDome = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.32 });
    const solarMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, emissive: 0x0284c7, emissiveIntensity: 0.28, roughness: 0.15, metalness: 0.85 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(10.5, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), whiteDome);
    dome.position.set(-24, 0, -24); dome.castShadow = true;
    const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(10.7, 11.1, 1.4, 24), padSteel);
    domeBase.position.set(-24, 0.7, -24);
    const domeWin = new THREE.Mesh(new THREE.TorusGeometry(10.2, 0.36, 8, 28), cyanGlow);
    domeWin.rotation.x = Math.PI / 2; domeWin.position.set(-24, 2.6, -24);
    const airlock = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.8, 5.2), whiteDome);
    airlock.position.set(-15.5, 1.9, -20.5); airlock.rotation.y = 0.45;
    const airDoor = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 0.3), cyanGlow);
    airDoor.position.set(-13.6, 1.8, -18.8); airDoor.rotation.y = 0.45;

    [-1, 1].forEach(s => {
      const sPost = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.2, 8), padSteel);
      sPost.position.set(-24 + s * 14.5, 2.1, -30);
      const sPanel = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.18, 4.2), solarMat);
      sPanel.position.set(-24 + s * 14.5, 4.2, -30); sPanel.rotation.x = 0.38;
      parentGroup.add(sPost, sPanel);
    });

    const moonDish = new THREE.Group(); moonDish.position.set(-24, 10.4, -24);
    const dStem = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 2.6, 8), padSteel); dStem.position.y = 1.3;
    const dBowl = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), whiteDome);
    dBowl.position.set(0, 3.8, 0); dBowl.rotation.x = Math.PI + 0.5;
    moonDish.add(dStem, dBowl);

    const dLbl = W3D.makeLabelSprite("XYROX LUNAR OUTPOST ALPHA", "rgba(8,20,44,0.9)", "#facc15");
    dLbl.position.set(-24, 16.5, -24);
    parentGroup.add(dome, domeBase, domeWin, airlock, airDoor, moonDish, dLbl);
    circles.push({ x: -24, z: -24, r: 11.2, topY: 11 });

    return { earthRise, galaxy, lander, moonDish, returnPos: { x: 0, z: -4.5 }, colliders, circles };
  }

  return {
    getEarthTexture, getMoonTexture, getLunarGroundMaps, getSpiralGalaxyTexture,
    createAstronautMesh, createMultiStageRocket3D, createConnectedBoardingSkybridge3D,
    createSpaceCenterExterior3D, buildSpaceCenterInterior3D,
    buildSpaceshipCabin3D, buildDeepSpaceEnvironment, buildMoonWorld3D
  };
})();
