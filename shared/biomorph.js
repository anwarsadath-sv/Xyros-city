
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v15.0
// HQ LABS & BIO-MORPH CHEMICAL TRANSFORMATION SYSTEM
// 7 High-Detail 3D Animals: Cow, Eagle (Flyable!), Lion,
// Monkey, Tiger, Elephant & Arctic Wolf + Throwable Flasks + Antidote
// ============================================================

window.XyroxBioMorph = (function() {

  const SERUMS = [
    {
      id: "cow",
      name: "Bovine-X Cow Serum",
      animalName: "COW",
      malName: "പശു (Cow)",
      color: 0xf8fafc,
      glowHex: "#f8fafc",
      liquidHex: 0x4ade80,
      price: 400,
      speedMult: 0.92,
      jumpMult: 0.88,
      canFly: false,
      rideScale: 0.72,
      desc: "Turns target into a Holstein Cow! Walk on roads & drive cars/bikes as a Cow."
    },
    {
      id: "eagle",
      name: "Aero-Talon Eagle Serum",
      animalName: "EAGLE",
      malName: "പരുന്ത് (Eagle)",
      color: 0xf59e0b,
      glowHex: "#f59e0b",
      liquidHex: 0x38bdf8,
      price: 650,
      speedMult: 1.15,
      jumpMult: 1.4,
      canFly: true,
      rideScale: 0.82,
      desc: "Turns target into a Giant Bald Eagle! Walk on ground OR flap wings & FLY over the whole city!"
    },
    {
      id: "lion",
      name: "Apex-Roar Lion Serum",
      animalName: "LION",
      malName: "സിംഹം (Lion)",
      color: 0xd97706,
      glowHex: "#f59e0b",
      liquidHex: 0xf59e0b,
      price: 600,
      speedMult: 1.52,
      jumpMult: 1.35,
      canFly: false,
      rideScale: 0.72,
      desc: "Turns target into a Royal Lion with thick golden mane & fast apex sprint!"
    },
    {
      id: "monkey",
      name: "Primate-Z Monkey Serum",
      animalName: "MONKEY",
      malName: "കുരങ്ങൻ (Monkey)",
      color: 0x92400e,
      glowHex: "#fb923c",
      liquidHex: 0xa855f7,
      price: 450,
      speedMult: 1.28,
      jumpMult: 1.95,
      canFly: false,
      rideScale: 0.92,
      desc: "Turns target into an agile Jungle Monkey with long tail & super high jump!"
    },
    {
      id: "tiger",
      name: "Bengal-Fury Tiger Serum",
      animalName: "TIGER",
      malName: "കടുവ (Tiger)",
      color: 0xf97316,
      glowHex: "#f97316",
      liquidHex: 0xef4444,
      price: 700,
      speedMult: 1.68,
      jumpMult: 1.45,
      canFly: false,
      rideScale: 0.72,
      desc: "Turns target into a striped Royal Bengal Tiger — blazing top sprint speed!"
    },
    {
      id: "elephant",
      name: "Titan-Tusk Elephant Serum",
      animalName: "ELEPHANT",
      malName: "ആന (Elephant)",
      color: 0x64748b,
      glowHex: "#94a3b8",
      liquidHex: 0x06b6d4,
      price: 850,
      speedMult: 0.84,
      jumpMult: 0.70,
      canFly: false,
      rideScale: 0.44,
      desc: "Turns target into a massive Giant Elephant with tusks, flapping ears & swaying trunk!"
    },
    {
      id: "wolf",
      name: "Frost-Fang Wolf Serum",
      animalName: "WOLF",
      malName: "ചെന്നായ (Wolf)",
      color: 0xcbd5e1,
      glowHex: "#e2e8f0",
      liquidHex: 0x818cf8,
      price: 550,
      speedMult: 1.60,
      jumpMult: 1.40,
      canFly: false,
      rideScale: 0.78,
      desc: "Turns target into a sleek Arctic Silver Wolf with blazing pack-runner speed!"
    },
    {
      id: "rat",
      name: "Rodent-X Rat Serum",
      animalName: "RAT",
      malName: "എലി (Rat)",
      color: 0x78716c,
      glowHex: "#a8a29e",
      liquidHex: 0xa8a29e,
      price: 450,
      speedMult: 1.40,
      jumpMult: 1.32,
      canFly: false,
      canDrive: false,
      rideScale: 0.45,
      camDist: 4.1,
      camHeight: 1.85,
      camLookY: 0.48,
      camNear: 0.12,
      desc: "Turns target into a nimble scurrying Rat (എലി) with whiskers & pink tail!"
    },
    {
      id: "ant_man",
      name: "Micro-Ant Shrink Serum",
      animalName: "ANT-SIZE",
      malName: "ഉറുമ്പ് സൈസ് (Ant-Size)",
      color: 0x06b6d4,
      glowHex: "#22d3ee",
      liquidHex: 0x06b6d4,
      price: 900,
      speedMult: 0.36,
      jumpMult: 0.52,
      canFly: false,
      canDrive: false,
      tinyOwnVehicles: true,
      bodyScale: 0.14,
      rideScale: 0.14,
      camDist: 1.65,
      camHeight: 0.78,
      camLookY: 0.34,
      camNear: 0.04,
      desc: "Shrinks people AND VEHICLES to ANT-SIZE! Shoot the Ant-Size Bio-Gun at any car/bike to shrink it, then drink Ant-Size Vial & drive your shrunk tiny vehicle!"
    },
    {
      id: "kid",
      name: "Youth-Revert Kid Serum",
      animalName: "KID",
      malName: "കുഞ്ഞി പിള്ളേർ (Kid)",
      color: 0x38bdf8,
      glowHex: "#38bdf8",
      liquidHex: 0x38bdf8,
      price: 500,
      speedMult: 0.84,
      jumpMult: 1.08,
      canFly: false,
      canDrive: false,
      bodyScale: 0.64,
      rideScale: 0.64,
      camDist: 6.8,
      camHeight: 3.1,
      camLookY: 1.35,
      camNear: 0.35,
      desc: "Turns target into a small Kid (കുട്ടി)! Cannot drive vehicles — run, walk & play around the city!"
    },
    {
      id: "baby_form",
      name: "Infant-Crawl Baby Serum",
      animalName: "BABY",
      malName: "ബേബി (Crawling Baby)",
      color: 0xf472b6,
      glowHex: "#f472b6",
      liquidHex: 0xf472b6,
      price: 550,
      speedMult: 0.44,
      jumpMult: 0.32,
      canFly: false,
      canDrive: false,
      canBeCarried: true,
      rideScale: 0.55,
      camDist: 3.9,
      camHeight: 1.75,
      camLookY: 0.58,
      camNear: 0.12,
      desc: "Turns target into a crawling Baby (മുട്ടിലിഴയുന്ന ബേബി)! Shoot citizens or friends to make them babies, then PICK UP & CARRY them around!"
    },
    {
      id: "rock",
      name: "Granite-Freeze Rock Serum",
      animalName: "ROCK",
      malName: "കല്ല് (Solid Rock)",
      color: 0x64748b,
      glowHex: "#94a3b8",
      liquidHex: 0x64748b,
      price: 600,
      speedMult: 0.0,
      jumpMult: 0.0,
      canFly: false,
      canDrive: false,
      immobile: true,
      needsHelpToCure: true,
      rideScale: 0.6,
      camDist: 6.8,
      camHeight: 3.1,
      camLookY: 1.1,
      desc: "Freezes target into a solid Stone Rock (കല്ല്)! Completely immobile — spin 360° camera only. Needs someone else's help (Antidote / Rescue) to turn back!"
    },
    {
      id: "banana_tree",
      name: "Botani-Vazha Banana Tree Serum",
      animalName: "BANANA TREE",
      malName: "വാഴമരം (Banana Tree)",
      color: 0x22c55e,
      glowHex: "#4ade80",
      liquidHex: 0x22c55e,
      price: 650,
      speedMult: 0.0,
      jumpMult: 0.0,
      canFly: false,
      canDrive: false,
      immobile: true,
      needsHelpToCure: true,
      rideScale: 0.5,
      camDist: 10.5,
      camHeight: 5.2,
      camLookY: 3.0,
      desc: "Roots target into a lush Kerala Banana Tree (വാഴമരം) with bananas! Cannot move — needs another person's help to cure!"
    },
    {
      id: "coconut_tree",
      name: "Botani-Thengu Coconut Tree Serum",
      animalName: "COCONUT TREE",
      malName: "തെങ്ങ് (Coconut Tree)",
      color: 0x16a34a,
      glowHex: "#86efac",
      liquidHex: 0x15803d,
      price: 700,
      speedMult: 0.0,
      jumpMult: 0.0,
      canFly: false,
      canDrive: false,
      immobile: true,
      needsHelpToCure: true,
      rideScale: 0.4,
      camDist: 16.5,
      camHeight: 8.6,
      camLookY: 5.6,
      desc: "Roots target into a tall Kerala Coconut Palm Tree (തെങ്ങ്) with coconuts! Cannot move — needs another person's help to cure!"
    },
    {
      id: "banana",
      name: "Yellow-Peel Banana Serum",
      animalName: "BANANA",
      malName: "പഴം (Banana)",
      color: 0xfacc15,
      glowHex: "#fde047",
      liquidHex: 0xfacc15,
      price: 450,
      speedMult: 0.0,
      jumpMult: 0.0,
      canFly: false,
      canDrive: false,
      immobile: true,
      needsHelpToCure: true,
      rideScale: 0.55,
      camDist: 4.5,
      camHeight: 2.2,
      camLookY: 0.72,
      camNear: 0.14,
      desc: "Turns target into a solid yellow 3D Banana (പഴം)! Completely immobile — cannot walk or move! Needs someone else's help to cure!"
    },
    {
      id: "poop",
      name: "Stink-Swirl Poop Serum",
      animalName: "POOP",
      malName: "തീട്ടം / അപ്പി (Poop)",
      color: 0x78350f,
      glowHex: "#a16207",
      liquidHex: 0x854d0e,
      price: 400,
      speedMult: 0.0,
      jumpMult: 0.0,
      canFly: false,
      canDrive: false,
      immobile: true,
      needsHelpToCure: true,
      rideScale: 0.55,
      camDist: 4.4,
      camHeight: 2.1,
      camLookY: 0.65,
      camNear: 0.14,
      desc: "Turns target into a hilarious 3D Poop swirl (തീട്ടം / അപ്പി) with buzzing flies! Completely immobile — cannot walk or move! Needs someone else's help to cure!"
    }
  ];

  function getSerum(id) {
    return SERUMS.find(s => s.id === id) || null;
  }

  // ---------------- PROCEDURAL ANIMAL COAT TEXTURES ----------------
  let cowTexCache = null, tigerTexCache = null;

  function getCowSpotTexture() {
    if (cowTexCache) return cowTexCache;
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#f8fafc"; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#111827";
    const spots = [
      [48, 52, 34, 24], [148, 38, 42, 30], [214, 96, 36, 28],
      [74, 152, 46, 32], [176, 178, 38, 28], [32, 218, 28, 22], [128, 114, 26, 20]
    ];
    spots.forEach(s => {
      x.beginPath(); x.ellipse(s[0], s[1], s[2], s[3], (s[0] % 5) * 0.4, 0, Math.PI * 2); x.fill();
    });
    cowTexCache = new THREE.CanvasTexture(c);
    return cowTexCache;
  }

  function getTigerStripeTexture() {
    if (tigerTexCache) return tigerTexCache;
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#ea580c"); g.addColorStop(0.55, "#f97316"); g.addColorStop(1, "#fef3c7");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#09090b";
    for (let i = 0; i < 11; i++) {
      const sx = i * 24 + 6;
      x.beginPath();
      x.moveTo(sx, 0); x.lineTo(sx + 10, 0);
      x.lineTo(sx + 5 + (i % 2) * 5, 130);
      x.lineTo(sx + 8, 215); x.lineTo(sx + 1, 185);
      x.closePath(); x.fill();
    }
    tigerTexCache = new THREE.CanvasTexture(c);
    return tigerTexCache;
  }

  let giraffeTexCache = null;
  function getGiraffeSpotTexture() {
    if (giraffeTexCache) return giraffeTexCache;
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#f7c45f"; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#7c3b12";
    const spots = [
      [34, 34, 24, 20], [92, 26, 26, 22], [164, 38, 28, 22], [224, 32, 22, 24],
      [24, 96, 22, 26], [84, 92, 30, 24], [150, 100, 26, 28], [216, 94, 24, 26],
      [44, 162, 28, 22], [110, 158, 24, 26], [178, 166, 30, 24], [234, 160, 20, 22],
      [30, 224, 26, 22], [96, 220, 28, 24], [162, 226, 26, 22], [222, 222, 24, 24]
    ];
    spots.forEach(s => {
      x.beginPath();
      x.roundRect ? x.roundRect(s[0] - s[2]/2, s[1] - s[3]/2, s[2], s[3], 6) : x.fillRect(s[0] - s[2]/2, s[1] - s[3]/2, s[2], s[3]);
      x.fill();
    });
    giraffeTexCache = new THREE.CanvasTexture(c);
    giraffeTexCache.wrapS = THREE.RepeatWrapping; giraffeTexCache.wrapT = THREE.RepeatWrapping;
    return giraffeTexCache;
  }

  let deerTexCache = null;
  function getDeerDappleTexture() {
    if (deerTexCache) return deerTexCache;
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#b86424"); g.addColorStop(0.65, "#c97a36"); g.addColorStop(1, "#f2d6b3");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "rgba(255, 248, 228, 0.88)";
    for (let i = 0; i < 38; i++) {
      const sx = ((i * 53) % 232) + 12;
      const sy = ((i * 31) % 158) + 14;
      const r = 4.5 + (i % 4) * 1.4;
      x.beginPath(); x.ellipse(sx, sy, r * 1.2, r, 0.2, 0, Math.PI * 2); x.fill();
    }
    deerTexCache = new THREE.CanvasTexture(c);
    return deerTexCache;
  }

  function addAnimalEyes(headGroup, xSpread, yPos, zPos, eyeR, irisHex = 0x111827) {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: irisHex, roughness: 0.12, metalness: 0.25 });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-xSpread, xSpread].forEach(ex => {
      const scl = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 10, 10), whiteMat); scl.position.set(ex, yPos, zPos);
      const pup = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.66, 10, 10), pupilMat); pup.position.set(ex, yPos, zPos + eyeR * 0.46);
      const glint = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.24, 6, 6), glintMat); glint.position.set(ex - eyeR * 0.18, yPos + eyeR * 0.22, zPos + eyeR * 0.96);
      headGroup.add(scl, pup, glint);
    });
  }

  // ============================================================
  // 1. ULTRA-DETAILED ARTICULATED 3D ANIMAL MODELS (7 SPECIES!)
  // ============================================================
  function createDetailedAnimalMesh(animalId, labelName = "", isVIP = false, appearanceOpts = null) {
    const grp = new THREE.Group();
    const parts = { legs: [], leftWing: null, rightWing: null, tail: null, headGroup: null, trunk: null, leftEar: null, rightEar: null };
    const W3D = window.XyroxWorld3D;
    let labelY = 3.6;

    if (animalId === "cow") {
      // === HOLSTEIN DAIRY COW (പശു) ===
      const cowMat = new THREE.MeshStandardMaterial({ map: getCowSpotTexture(), roughness: 0.72 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.75 });
      const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.65 });
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35, metalness: 0.1 });
      const bellMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });

      // Plump barrel torso + chest brisket + pink udder
      const torso = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.24, 2.55), cowMat); torso.position.set(0, 1.62, 0); torso.castShadow = true;
      const rump = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.12, 0.55), cowMat); rump.position.set(0, 1.60, -1.35);
      const udder = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), pinkMat); udder.scale.set(1.0, 0.72, 1.2); udder.position.set(0, 0.96, -0.62);
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.94, 0.22), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); collar.position.set(0, 1.72, 1.26);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.24, 8), bellMat); bell.position.set(0, 1.18, 1.32);
      grp.add(torso, rump, udder, collar, bell);

      // Sculpted Cow Head + Broad Pink Muzzle + Nostrils + Curved Horns + Side Ears
      const head = new THREE.Group(); head.position.set(0, 2.02, 1.48);
      const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.78, 0.92), cowMat); cranium.castShadow = true;
      const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48, 0.54), pinkMat); muzzle.position.set(0, -0.18, 0.62);
      [-0.18, 0.18].forEach(nx => {
        const nos = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), darkMat); nos.position.set(nx, -0.14, 0.90); head.add(nos);
      });
      // Curved Ivory Horns!
      [-0.36, 0.36].forEach(hx => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.56, 8), hornMat);
        horn.position.set(hx * 1.15, 0.50, -0.12);
        horn.rotation.z = hx > 0 ? -0.58 : 0.58; horn.rotation.x = 0.22;
        head.add(horn);
        const ear = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.22), darkMat);
        ear.position.set(hx * 1.65, 0.18, -0.15); ear.rotation.z = hx > 0 ? -0.25 : 0.25;
        head.add(ear);
      });
      addAnimalEyes(head, 0.32, 0.16, 0.38, 0.11, 0x09090b);
      head.add(cranium, muzzle);
      grp.add(head); parts.headGroup = head;

      // 4 Articulated Legs with Hooves
      [[-0.46, 0.95], [0.46, 0.95], [-0.46, -0.95], [0.46, -0.95]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.15, pos[1]);
        const upper = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.96, 0.32), cowMat); upper.position.y = -0.48; upper.castShadow = true;
        const hoof = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.36), darkMat); hoof.position.y = -1.04;
        lg.add(upper, hoof); grp.add(lg); parts.legs.push(lg);
      });

      // Swishing Tail + Black Tuft
      const tail = new THREE.Group(); tail.position.set(0, 1.92, -1.56);
      const tRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 1.05, 6), cowMat); tRod.position.set(0, -0.5, -0.1); tRod.rotation.x = 0.22;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 6), darkMat); tuft.position.set(0, -1.05, -0.24); tuft.rotation.x = Math.PI;
      tail.add(tRod, tuft); grp.add(tail); parts.tail = tail;
      labelY = 3.55;

    } else if (animalId === "eagle") {
      // === GIANT BALD / GOLDEN EAGLE (പരുന്ത് — FLYABLE WITH HUGE FLAPPING WINGS!) ===
      const featherDark = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.72 });
      const featherMid = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.70 });
      const whiteHead = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
      const beakMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.28, metalness: 0.2 });

      // Aerodynamic Feathered Torso
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 12), featherDark);
      body.scale.set(0.88, 0.85, 1.65); body.position.set(0, 1.38, 0); body.rotation.x = -0.18; body.castShadow = true;
      // Fanned White Tail Feathers
      const tail = new THREE.Group(); tail.position.set(0, 1.24, -1.08);
      for (let i = -2; i <= 2; i++) {
        const tf = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 1.15), whiteHead);
        tf.position.set(i * 0.16, 0, -0.48); tf.rotation.y = -i * 0.16;
        tail.add(tf);
      }
      grp.add(body, tail); parts.tail = tail;

      // Iconic White Eagle Head + Fierce Hooked Yellow Beak + Keen Eyes
      const head = new THREE.Group(); head.position.set(0, 2.02, 0.92);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.52, 0.65, 10), whiteHead); neck.position.set(0, -0.22, -0.1);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), whiteHead); skull.scale.set(0.92, 0.9, 1.15); skull.castShadow = true;
      const beakTop = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.58, 8), beakMat); beakTop.rotation.x = Math.PI / 2 + 0.18; beakTop.position.set(0, -0.02, 0.58);
      const beakHook = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 6), beakMat); beakHook.rotation.x = Math.PI - 0.15; beakHook.position.set(0, -0.18, 0.80);
      addAnimalEyes(head, 0.24, 0.10, 0.26, 0.09, 0xf59e0b);
      head.add(neck, skull, beakTop, beakHook);
      grp.add(head); parts.headGroup = head;

      // HUGE Multi-Feather Articulated Left & Right Wings (4.4m Wingspan!)
      [-1, 1].forEach(side => {
        const wPivot = new THREE.Group(); wPivot.position.set(side * 0.52, 1.56, 0.15);
        const wInner = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 1.02), featherDark); wInner.position.set(side * 0.72, 0, -0.06); wInner.castShadow = true;
        const wOuter = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.12, 0.82), featherMid); wOuter.position.set(side * 1.92, 0.04, -0.18); wOuter.rotation.y = side * -0.15;
        wPivot.add(wInner, wOuter);
        // Primary Wingtip Feathers!
        for (let f = 0; f < 4; f++) {
          const tip = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.07, 0.18), featherDark);
          tip.position.set(side * (2.68 - f * 0.12), 0.04, 0.18 - f * 0.26);
          tip.rotation.y = side * (-0.28 + f * 0.14);
          wPivot.add(tip);
        }
        grp.add(wPivot);
        if (side < 0) parts.leftWing = wPivot; else parts.rightWing = wPivot;
      });

      // Yellow Feathered Legs + Sharp Gripping Talons
      [-0.32, 0.32].forEach(lx => {
        const lg = new THREE.Group(); lg.position.set(lx, 0.88, 0.06);
        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.78, 8), beakMat); shin.position.y = -0.39;
        const claw1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.42), beakMat); claw1.position.set(0, -0.82, 0.12);
        const claw2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 0.34), beakMat); claw2.position.set(0.12, -0.82, 0.08); claw2.rotation.y = 0.35;
        const claw3 = claw2.clone(); claw3.position.x = -0.12; claw3.rotation.y = -0.35;
        lg.add(shin, claw1, claw2, claw3); grp.add(lg); parts.legs.push(lg);
      });
      labelY = 3.2;

    } else if (animalId === "lion") {
      // === ROYAL AFRICAN LION (സിംഹം) ===
      const furMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.74 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.78 });
      const maneMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
      const maneDark = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.88 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });

      const chest = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.18, 1.38), furMat); chest.position.set(0, 1.48, 0.52); chest.castShadow = true;
      const waist = new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.0, 1.28), furMat); waist.position.set(0, 1.42, -0.76); waist.castShadow = true;
      const belly = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.25, 2.2), bellyMat); belly.position.set(0, 0.94, -0.1);
      grp.add(chest, waist, belly);

      // Majestic Multi-Layer Thick Royal Mane + Sculpted Lion Face!
      const head = new THREE.Group(); head.position.set(0, 1.86, 1.32);
      const maneOuter = new THREE.Mesh(new THREE.DodecahedronGeometry(0.96, 1), maneDark); maneOuter.scale.set(1.04, 1.08, 0.82); maneOuter.position.set(0, 0.04, -0.12); maneOuter.castShadow = true;
      const maneInner = new THREE.Mesh(new THREE.DodecahedronGeometry(0.82, 1), maneMat); maneInner.scale.set(1.0, 1.04, 0.78); maneInner.position.set(0, 0.05, 0.08);
      const face = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.78, 0.72), furMat); face.position.set(0, 0.02, 0.36);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 0.48), bellyMat); snout.position.set(0, -0.14, 0.76);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.14, 3), darkMat); nose.rotation.x = Math.PI / 2; nose.position.set(0, -0.02, 1.02);
      [-0.36, 0.36].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 8), furMat); ear.position.set(ex, 0.48, 0.18); head.add(ear);
      });
      addAnimalEyes(head, 0.24, 0.16, 0.72, 0.095, 0xb45309);
      head.add(maneOuter, maneInner, face, snout, nose);
      grp.add(head); parts.headGroup = head;

      [[-0.44, 0.88], [0.44, 0.88], [-0.40, -1.04], [0.40, -1.04]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.12, pos[1]);
        const legM = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.98, 0.34), furMat); legM.position.y = -0.49; legM.castShadow = true;
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.44), bellyMat); paw.position.set(0, -1.02, 0.06);
        lg.add(legM, paw); grp.add(lg); parts.legs.push(lg);
      });

      const tail = new THREE.Group(); tail.position.set(0, 1.66, -1.42);
      const tRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 1.35, 6), furMat); tRod.position.set(0, -0.35, -0.45); tRod.rotation.x = 0.85;
      const tTuft = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), maneDark); tTuft.position.set(0, -0.72, -0.95);
      tail.add(tRod, tTuft); grp.add(tail); parts.tail = tail;
      labelY = 3.45;

    } else if (animalId === "monkey") {
      // === AGILE JUNGLE MONKEY (കുരങ്ങൻ) ===
      const brown = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.74 });
      const tan = new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.65 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x1c1917 });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.12, 0.64), brown); torso.position.set(0, 1.48, 0); torso.rotation.x = 0.16; torso.castShadow = true;
      const belly = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.86, 0.22), tan); belly.position.set(0, 1.44, 0.28); belly.rotation.x = 0.16;
      grp.add(torso, belly);

      const head = new THREE.Group(); head.position.set(0, 2.34, 0.18);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 12), brown); skull.castShadow = true;
      const faceMask = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), tan); faceMask.scale.set(1.0, 0.86, 0.55); faceMask.position.set(0, -0.02, 0.30);
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), tan); muzzle.scale.set(1.1, 0.82, 0.9); muzzle.position.set(0, -0.16, 0.42);
      const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.06), dark); mouth.position.set(0, -0.24, 0.62);
      [-0.48, 0.48].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8), brown); ear.scale.set(0.45, 1.0, 0.9); ear.position.set(ex, 0.04, 0);
        const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), tan); earIn.scale.set(0.45, 0.85, 0.8); earIn.position.set(ex * 1.04, 0.04, 0.05);
        head.add(ear, earIn);
      });
      addAnimalEyes(head, 0.15, 0.08, 0.46, 0.085, 0x1c1917);
      head.add(skull, faceMask, muzzle, mouth);
      grp.add(head); parts.headGroup = head;

      // Long Agile Arms (legs[0], legs[1]) & Dexterous Legs (legs[2], legs[3])
      [[-0.56, 1.94, 0.08, 1.18], [0.56, 1.94, 0.08, 1.18], [-0.28, 0.98, -0.04, 0.96], [0.28, 0.98, -0.04, 0.96]].forEach((p, idx) => {
        const limb = new THREE.Group(); limb.position.set(p[0], p[1], p[2]);
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.24, p[3], 0.24), brown); m.position.y = -p[3] / 2; m.castShadow = true;
        const hand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.30), tan); hand.position.set(0, -p[3], 0.04);
        limb.add(m, hand); grp.add(limb); parts.legs.push(limb);
      });

      // Long Iconic Curved Swinging Monkey Tail!
      const tail = new THREE.Group(); tail.position.set(0, 1.10, -0.34);
      const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.85, 8), brown); t1.position.set(0, 0.18, -0.35); t1.rotation.x = -1.1;
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.82, 8), brown); t2.position.set(0, 0.72, -0.78); t2.rotation.x = -0.25;
      const t3 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 6, 12, Math.PI * 1.2), brown); t3.rotation.y = Math.PI / 2; t3.position.set(0, 1.18, -0.68);
      tail.add(t1, t2, t3); grp.add(tail); parts.tail = tail;
      labelY = 3.35;

    } else if (animalId === "tiger") {
      // === ROYAL BENGAL TIGER (കടുവ) ===
      const tigerMat = new THREE.MeshStandardMaterial({ map: getTigerStripeTexture(), roughness: 0.7 });
      const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x09090b });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.10, 2.68), tigerMat); torso.position.set(0, 1.44, 0); torso.castShadow = true;
      const belly = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 2.3), whiteMat); belly.position.set(0, 0.90, 0);
      grp.add(torso, belly);

      const head = new THREE.Group(); head.position.set(0, 1.76, 1.46);
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.82, 0.86), tigerMat); skull.castShadow = true;
      const cheekL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.38, 0.42), whiteMat); cheekL.position.set(-0.46, -0.14, 0.15);
      const cheekR = cheekL.clone(); cheekR.position.x = 0.46;
      const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.46), whiteMat); muzzle.position.set(0, -0.16, 0.56);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.12), new THREE.MeshStandardMaterial({ color: 0xf43f5e })); nose.position.set(0, -0.04, 0.80);
      [-0.36, 0.36].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.16), darkMat); ear.position.set(ex, 0.48, -0.05); head.add(ear);
      });
      addAnimalEyes(head, 0.26, 0.15, 0.42, 0.095, 0xeab308);
      head.add(skull, cheekL, cheekR, muzzle, nose);
      grp.add(head); parts.headGroup = head;

      [[-0.42, 0.96], [0.42, 0.96], [-0.42, -0.96], [0.42, -0.96]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.08, pos[1]);
        const legM = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.94, 0.34), tigerMat); legM.position.y = -0.47; legM.castShadow = true;
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.44), whiteMat); paw.position.set(0, -0.98, 0.06);
        lg.add(legM, paw); grp.add(lg); parts.legs.push(lg);
      });

      const tail = new THREE.Group(); tail.position.set(0, 1.62, -1.36);
      const tRod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 1.48, 8), tigerMat); tRod.position.set(0, -0.25, -0.58); tRod.rotation.x = 1.05;
      tail.add(tRod); grp.add(tail); parts.tail = tail;
      labelY = 3.35;

    } else if (animalId === "elephant") {
      // === GIANT ASIAN ELEPHANT (ആന) ===
      const grey = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.82 });
      const greyDark = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 });
      const ivory = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.25, metalness: 0.1 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.25, 3.65), grey); body.position.set(0, 2.55, 0); body.castShadow = true;
      const backDome = new THREE.Mesh(new THREE.SphereGeometry(1.32, 14, 10), grey); backDome.scale.set(0.92, 0.55, 1.45); backDome.position.set(0, 3.55, 0);
      grp.add(body, backDome);

      const head = new THREE.Group(); head.position.set(0, 3.05, 2.05);
      const skull = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.72, 1.62), grey); skull.castShadow = true;
      // Huge Articulated Flapping Ears!
      const earL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.55, 1.32), greyDark); earL.position.set(-0.98, 0.12, -0.15); earL.rotation.y = 0.25;
      const earR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.55, 1.32), greyDark); earR.position.set(0.98, 0.12, -0.15); earR.rotation.y = -0.25;
      parts.leftEar = earL; parts.rightEar = earR;
      // Articulated Swaying Multi-Segment Trunk!
      const trunk = new THREE.Group(); trunk.position.set(0, -0.35, 0.78);
      const tr1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 1.35, 10), grey); tr1.position.set(0, -0.62, 0.16); tr1.rotation.x = 0.22;
      const tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 1.15, 10), grey); tr2.position.set(0, -1.65, 0.44); tr2.rotation.x = 0.48;
      trunk.add(tr1, tr2); parts.trunk = trunk;
      // Twin Gleaming Curved Ivory Tusks!
      [-0.52, 0.52].forEach(tx => {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.15, 1.45, 8), ivory);
        tusk.rotation.x = Math.PI / 2 - 0.35; tusk.rotation.z = tx > 0 ? -0.12 : 0.12;
        tusk.position.set(tx, -0.58, 1.18); head.add(tusk);
      });
      addAnimalEyes(head, 0.68, 0.24, 0.65, 0.13, 0x09090b);
      head.add(skull, earL, earR, trunk);
      grp.add(head); parts.headGroup = head;

      [[-0.82, 1.25], [0.82, 1.25], [-0.82, -1.25], [0.82, -1.25]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.65, pos[1]);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.65, 10), greyDark); pillar.position.y = -0.82; pillar.castShadow = true;
        lg.add(pillar); grp.add(lg); parts.legs.push(lg);
      });

      const tail = new THREE.Group(); tail.position.set(0, 2.45, -1.86);
      const tRod = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 1.25, 6), greyDark); tRod.position.y = -0.6;
      tail.add(tRod); grp.add(tail); parts.tail = tail;
      labelY = 5.1;

    } else if (animalId === "giraffe") {
      const spotMat = new THREE.MeshStandardMaterial({ map: getGiraffeSpotTexture(), roughness: 0.62 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.68 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.65 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.24, 2.38), spotMat); body.position.set(0, 2.65, 0); body.castShadow = true;
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), spotMat); chest.scale.set(0.95, 1.0, 1.05); chest.position.set(0, 2.75, 1.05);
      const belly = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 2.05), bellyMat); belly.position.set(0, 2.04, 0);
      grp.add(body, chest, belly);
      const headGroup = new THREE.Group(); headGroup.position.set(0, 3.05, 1.02);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 3.45, 10), spotMat); neck.position.set(0, 1.65, 0.28); neck.rotation.x = 0.14; neck.castShadow = true;
      const mane = new THREE.Mesh(new THREE.BoxGeometry(0.10, 3.15, 0.18), darkMat); mane.position.set(0, 1.68, -0.02); mane.rotation.x = 0.14;
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.88), spotMat); skull.position.set(0, 3.42, 0.66); skull.castShadow = true;
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.36, 0.54), bellyMat); snout.position.set(0, 3.30, 1.18);
      const oL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 8), darkMat); oL.position.set(-0.15, 3.84, 0.52);
      const oR = oL.clone(); oR.position.x = 0.15;
      const eL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.18), spotMat); eL.position.set(-0.40, 3.58, 0.46); eL.rotation.z = 0.24;
      const eR = eL.clone(); eR.position.x = 0.40; eR.rotation.z = -0.24;
      addAnimalEyes(headGroup, 0.24, 3.46, 0.96, 0.085, 0x291811);
      headGroup.add(neck, mane, skull, snout, oL, oR, eL, eR);
      grp.add(headGroup); parts.headGroup = headGroup;
      [[-0.42, 0.88], [0.42, 0.88], [-0.42, -0.88], [0.42, -0.88]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 2.15, pos[1]);
        const up = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 1.12, 8), spotMat); up.position.y = -0.56; up.castShadow = true;
        const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.96, 8), bellyMat); lo.position.y = -1.56; lo.castShadow = true;
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.18, 8), darkMat); hoof.position.y = -2.06;
        lg.add(up, lo, hoof); grp.add(lg); parts.legs.push(lg);
      });
      const tail = new THREE.Group(); tail.position.set(0, 2.55, -1.20);
      const tRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 1.15, 6), spotMat); tRod.position.y = -0.55;
      const tTuft = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), darkMat); tTuft.position.y = -1.16;
      tail.add(tRod, tTuft); grp.add(tail); parts.tail = tail;
      labelY = 7.4;
    } else if (animalId === "deer") {
      const coatMat = new THREE.MeshStandardMaterial({ map: getDeerDappleTexture(), roughness: 0.58 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65 });
      const hoofMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.55 });
      const antlerMat = new THREE.MeshStandardMaterial({ color: 0xf5e6c8, roughness: 0.42 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.46, 1.65, 12), coatMat);
      body.rotation.x = Math.PI / 2; body.scale.set(0.95, 1.0, 1.05); body.position.set(0, 1.48, 0); body.castShadow = true;
      const rump = new THREE.Mesh(new THREE.SphereGeometry(0.44, 10, 8), coatMat); rump.position.set(0, 1.48, -0.78);
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), bellyMat); chest.position.set(0, 1.46, 0.72);
      grp.add(body, rump, chest);
      const headGroup = new THREE.Group(); headGroup.position.set(0, 1.72, 0.78);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.92, 10), coatMat); neck.position.set(0, 0.42, 0.12); neck.rotation.x = 0.24; neck.castShadow = true;
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.40, 0.66), coatMat); skull.position.set(0, 0.92, 0.36); skull.castShadow = true;
      const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.34), bellyMat); muzzle.position.set(0, 0.84, 0.74);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), hoofMat); nose.position.set(0, 0.88, 0.92);
      const eL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 6), coatMat); eL.position.set(-0.28, 1.16, 0.22); eL.rotation.z = 0.68;
      const eR = eL.clone(); eR.position.x = 0.28; eR.rotation.z = -0.68;
      [-1, 1].forEach(s => {
        const mainA = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.62, 6), antlerMat);
        mainA.position.set(s * 0.20, 1.38, 0.22); mainA.rotation.set(-0.22, 0, -s * 0.42);
        const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.30, 6), antlerMat);
        tine.position.set(s * 0.34, 1.48, 0.32); tine.rotation.set(0.35, 0, -s * 0.15);
        headGroup.add(mainA, tine);
      });
      addAnimalEyes(headGroup, 0.19, 0.96, 0.56, 0.075, 0x1c1917);
      headGroup.add(neck, skull, muzzle, nose, eL, eR);
      grp.add(headGroup); parts.headGroup = headGroup;
      [[-0.27, 0.62], [0.27, 0.62], [-0.27, -0.62], [0.27, -0.62]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.24, pos[1]);
        const legM = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.075, 1.14, 8), coatMat); legM.position.y = -0.57; legM.castShadow = true;
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.14, 8), hoofMat); hoof.position.y = -1.16;
        lg.add(legM, hoof); grp.add(lg); parts.legs.push(lg);
      });
      const tail = new THREE.Group(); tail.position.set(0, 1.52, -1.04);
      const tMesh = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 6), bellyMat); tMesh.rotation.x = -2.4; tMesh.position.set(0, -0.08, -0.14);
      tail.add(tMesh); grp.add(tail); parts.tail = tail;
      labelY = 3.4;
    } else if (animalId === "rat") {
      // === HIGH-DETAIL SCURRYING RAT (എലി) ===
      const furMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.74 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.72 });
      const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.48 });
      const whiskMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.6 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 10), furMat);
      body.scale.set(0.86, 0.74, 1.55); body.position.set(0, 0.36, 0); body.castShadow = true;
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), bellyMat);
      belly.scale.set(0.76, 0.52, 1.35); belly.position.set(0, 0.24, 0.02);
      grp.add(body, belly);

      const head = new THREE.Group(); head.position.set(0, 0.40, 0.68);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), furMat); skull.scale.set(0.95, 0.85, 1.15);
      const snout = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.46, 10), furMat); snout.rotation.x = Math.PI / 2; snout.position.set(0, -0.04, 0.34);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), pinkMat); nose.position.set(0, -0.02, 0.56);
      [-1, 1].forEach(s => {
        const earO = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 12), furMat); earO.rotation.x = Math.PI / 2 - 0.25; earO.position.set(s * 0.22, 0.22, -0.04);
        const earI = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.045, 10), pinkMat); earI.rotation.x = Math.PI / 2 - 0.25; earI.position.set(s * 0.22, 0.22, -0.03);
        const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.014), whiskMat); w1.position.set(s * 0.22, -0.04, 0.42); w1.rotation.y = -s * 0.28;
        const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.014, 0.014), whiskMat); w2.position.set(s * 0.21, -0.08, 0.40); w2.rotation.y = -s * 0.12;
        head.add(earO, earI, w1, w2);
      });
      addAnimalEyes(head, 0.14, 0.08, 0.20, 0.055, 0x09090b);
      head.add(skull, snout, nose);
      grp.add(head); parts.headGroup = head;

      [[-0.24, 0.36], [0.24, 0.36], [-0.26, -0.34], [0.26, -0.34]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 0.22, pos[1]);
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.22), pinkMat); paw.position.set(0, -0.10, 0.04);
        lg.add(paw); grp.add(lg); parts.legs.push(lg);
      });

      const tail = new THREE.Group(); tail.position.set(0, 0.28, -0.68);
      const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.032, 0.95, 8), pinkMat); t1.rotation.x = Math.PI / 2 - 0.15; t1.position.set(0, -0.04, -0.45);
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.014, 0.72, 8), pinkMat); t2.rotation.x = Math.PI / 2 + 0.12; t2.position.set(0, -0.08, -1.24);
      tail.add(t1, t2); grp.add(tail); parts.tail = tail;
      labelY = 1.45;
    } else if (animalId === "ant_man" || animalId === "kid") {
      // === ANT-SIZE SHRINK HUMAN (ഉറുമ്പ് സൈസ്) OR YOUNG KID (കുഞ്ഞി പിള്ളേർ) ===
      const isAnt = (animalId === "ant_man");
      const scaleVal = isAnt ? 0.14 : 0.64;
      const aOpts = appearanceOpts || {};
      const col = aOpts.outfitColor || (isAnt ? "#06b6d4" : "#38bdf8");
      const gnd = aOpts.gender || "male";
      const gls = aOpts.glasses || "none";
      const cust = aOpts.custom || null;
      let innerChar;
      if (W3D && W3D.createDudeCharacter) {
        innerChar = W3D.createDudeCharacter(col, "", !!isVIP, gls, gnd, cust);
        innerChar.scale.setScalar(scaleVal);
        if (!isAnt && innerChar.userData && innerChar.userData.parts && innerChar.userData.parts.headGroup) {
          // Slightly larger cute kid head ratio!
          innerChar.userData.parts.headGroup.scale.setScalar(1.18);
        }
        grp.add(innerChar);
        parts.miniHumanParts = innerChar.userData ? innerChar.userData.parts : null;
        grp.userData.parts = parts.miniHumanParts;
      }
      if (isAnt) {
        // Subtle glowing cyan quantum shrink aura ring on ground so normal-sized friends can spot their ant-sized buddy!
        const antRing = new THREE.Mesh(
          new THREE.RingGeometry(0.18, 0.24, 18),
          new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
        );
        antRing.rotation.x = -Math.PI / 2; antRing.position.y = 0.03;
        grp.add(antRing);
        grp.userData.antRing = antRing;
      }
      labelY = isAnt ? 0.92 : 3.15;
    } else if (animalId === "baby_form") {
      // === CRAWLING 3D BABY ON HANDS & KNEES (മുട്ടിലിഴയുന്ന ബേബി) ===
      const skinMat = new THREE.MeshStandardMaterial({ color: 0xfde2cc, roughness: 0.56 });
      const onesieCol = (appearanceOpts && appearanceOpts.outfitColor) ? appearanceOpts.outfitColor : "#f472b6";
      const onesieMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(onesieCol), roughness: 0.45 });
      const diaperMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
      const paciMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.15 });
      const hairMat = new THREE.MeshStandardMaterial({ color: 0x291811, roughness: 0.65 });

      const crawlRoot = new THREE.Group();
      // Horizontal crawling baby torso + cute padded diaper!
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.72), onesieMat); torso.position.set(0, 0.42, 0.04); torso.castShadow = true;
      const diaper = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.46, 0.34), diaperMat); diaper.position.set(0, 0.43, -0.36); diaper.castShadow = true;
      crawlRoot.add(torso, diaper);

      // Cute Big Baby Head looking forward while crawling!
      const head = new THREE.Group(); head.position.set(0, 0.68, 0.52);
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.58, 0.58), skinMat); skull.castShadow = true;
      const curl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), hairMat); curl.position.set(0, 0.33, 0.10);
      const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf9a8d4 })); cheekL.position.set(-0.20, -0.06, 0.28);
      const cheekR = cheekL.clone(); cheekR.position.x = 0.20;
      const paci = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.024, 6, 12), paciMat); paci.position.set(0, -0.14, 0.31);
      addAnimalEyes(head, 0.16, 0.05, 0.27, 0.078, 0x0284c7);
      head.add(skull, curl, cheekL, cheekR, paci);
      crawlRoot.add(head); parts.headGroup = head;

      // 2 Front Crawling Arms + 2 Back Crawling Knees/Legs!
      [[-0.28, 0.32], [0.28, 0.32]].forEach(pos => {
        const arm = new THREE.Group(); arm.position.set(pos[0], 0.36, pos[1]);
        const aM = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.36, 0.17), skinMat); aM.position.y = -0.18;
        arm.add(aM); crawlRoot.add(arm); parts.legs.push(arm);
      });
      [[-0.25, -0.38], [0.25, -0.38]].forEach(pos => {
        const leg = new THREE.Group(); leg.position.set(pos[0], 0.34, pos[1]);
        const knee = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.32, 0.22), skinMat); knee.position.set(0, -0.16, 0);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.26), onesieMat); foot.position.set(0, -0.26, -0.16);
        leg.add(knee, foot); crawlRoot.add(leg); parts.legs.push(leg);
      });

      grp.add(crawlRoot);
      parts.crawlRoot = crawlRoot;
      labelY = 1.85;
    } else if (animalId === "rock") {
      // === SOLID SCULPTED GRANITE ROCK / BOULDER (കല്ല് — IMMOBILE!) ===
      const rockMain = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.94, metalness: 0.06 });
      const rockDark = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.96 });
      const mossMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.90 });

      const b1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.18, 1), rockMain);
      b1.scale.set(1.15, 0.88, 1.05); b1.position.set(0, 0.88, 0); b1.castShadow = true; b1.receiveShadow = true;
      const b2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.76, 0), rockDark);
      b2.scale.set(1.2, 0.78, 1.0); b2.position.set(0.68, 0.56, 0.42); b2.rotation.set(0.4, 0.7, 0.2); b2.castShadow = true;
      const b3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), rockMain);
      b3.position.set(-0.62, 0.48, -0.35); b3.rotation.set(-0.3, 1.1, 0.4); b3.castShadow = true;
      const moss = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), mossMat);
      moss.scale.set(1.4, 0.35, 1.2); moss.position.set(-0.22, 1.72, 0.18);
      grp.add(b1, b2, b3, moss);
      labelY = 2.8;
    } else if (animalId === "banana_tree") {
      // === LUSH KERALA BANANA TREE (വാഴമരം — IMMOBILE!) ===
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.84, envMapIntensity: 0.10 });
      const stemLight = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.80, envMapIntensity: 0.10 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x1ea844, roughness: 0.76, envMapIntensity: 0.10, side: THREE.DoubleSide });
      const bananaMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.38 });
      const flowerMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.55 });

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.46, 3.8, 10), stemMat);
      trunk.position.y = 1.9; trunk.castShadow = true;
      const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.36, 1.4, 10), stemLight);
      sheath.position.y = 3.1;
      grp.add(trunk, sheath);

      const crown = new THREE.Group(); crown.position.y = 3.75;
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const leafPiv = new THREE.Group(); leafPiv.rotation.y = ang;
        const petiole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.9, 6), stemLight);
        petiole.position.set(0, 0.32, 0.36); petiole.rotation.x = 0.72;
        const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 1.75), leafMat);
        blade1.position.set(0, 0.58, 1.38); blade1.rotation.x = 0.18; blade1.castShadow = true;
        const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.045, 1.35), leafMat);
        blade2.position.set(0, 0.14, 2.75); blade2.rotation.x = 0.62; blade2.castShadow = true;
        leafPiv.add(petiole, blade1, blade2);
        crown.add(leafPiv);
      }
      // Hanging Golden Banana Bunch (വാഴക്കുല) + Maroon Banana Blossom (കൂമ്പ്)!
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 1.3, 6), stemMat);
      stalk.position.set(0, -0.35, 0.68); stalk.rotation.x = 0.25;
      crown.add(stalk);
      for (let row = 0; row < 3; row++) {
        for (let b = -2; b <= 2; b++) {
          const ban = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.38, 6), bananaMat);
          ban.position.set(b * 0.12, -0.30 - row * 0.28, 0.78 + Math.abs(b) * -0.02);
          ban.rotation.set(0.5, 0, b * 0.15);
          crown.add(ban);
        }
      }
      const bud = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.45, 8), flowerMat);
      bud.rotation.x = Math.PI; bud.position.set(0, -1.25, 0.78);
      crown.add(bud);

      grp.add(crown);
      parts.swayCrown = crown;
      labelY = 6.0;
    } else if (animalId === "coconut_tree") {
      // === TALL KERALA COCONUT PALM TREE (തെങ്ങ് — IMMOBILE!) ===
      const barkMat = new THREE.MeshStandardMaterial({ color: 0x7c451e, roughness: 0.92, envMapIntensity: 0.08 });
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x542c10, roughness: 0.94, envMapIntensity: 0.08 });
      const frondMat = new THREE.MeshStandardMaterial({ color: 0x1a8f3c, roughness: 0.78, envMapIntensity: 0.10, side: THREE.DoubleSide });
      const nutGreen = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.45 });
      const nutGold = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.40 });

      // Gracefully curved segmented coconut trunk!
      let curX = 0, curY = 0;
      const segs = 8;
      for (let s = 0; s < segs; s++) {
        const rBot = 0.42 - s * 0.028, rTop = 0.40 - s * 0.028;
        const lean = s * 0.045;
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 1.18, 9), s % 2 === 0 ? barkMat : ringMat);
        seg.position.set(curX, curY + 0.55, 0);
        seg.rotation.z = -lean; seg.castShadow = true;
        grp.add(seg);
        curX += Math.sin(lean) * 1.12;
        curY += Math.cos(lean) * 1.10;
      }

      const crown = new THREE.Group(); crown.position.set(curX, curY + 0.15, 0);
      for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2;
        const fPiv = new THREE.Group(); fPiv.rotation.y = ang;
        const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 2.3), frondMat); f1.position.set(0, 0.42, 1.25); f1.rotation.x = -0.18; f1.castShadow = true;
        const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 2.2), frondMat); f2.position.set(0, 0.02, 3.25); f2.rotation.x = 0.48; f2.castShadow = true;
        const f3 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 1.3), frondMat); f3.position.set(0, -0.82, 4.55); f3.rotation.x = 0.92;
        fPiv.add(f1, f2, f3);
        crown.add(fPiv);
      }
      // Cluster of Kerala Coconuts (തേങ്ങാക്കുല) tucked right under the fronds!
      for (let c = 0; c < 6; c++) {
        const ca = (c / 6) * Math.PI * 2;
        const nut = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), c % 2 === 0 ? nutGreen : nutGold);
        nut.scale.set(0.92, 1.12, 0.92);
        nut.position.set(Math.cos(ca) * 0.44, -0.35 - (c % 2) * 0.18, Math.sin(ca) * 0.44);
        crown.add(nut);
      }
      grp.add(crown);
      parts.swayCrown = crown;
      labelY = curY + 3.2;
    } else if (animalId === "banana") {
      // === BRIGHT YELLOW CURVED 3D BANANA (പഴം) ===
      const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.32, metalness: 0.06 });
      const tipMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.78 });
      const banGrp = new THREE.Group();
      // Curved 5-segment crescent banana silhouette!
      const segs = [
        { y: 0.25, z: 0.28, rx: 0.65, r1: 0.12, r2: 0.24 },
        { y: 0.60, z: 0.06, rx: 0.28, r1: 0.24, r2: 0.29 },
        { y: 1.00, z: -0.02, rx: -0.05, r1: 0.29, r2: 0.27 },
        { y: 1.40, z: 0.08, rx: -0.38, r1: 0.27, r2: 0.19 },
        { y: 1.72, z: 0.28, rx: -0.72, r1: 0.19, r2: 0.08 }
      ];
      segs.forEach(s => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(s.r2, s.r1, 0.44, 10), yellowMat);
        m.position.set(0, s.y, s.z); m.rotation.x = s.rx; m.castShadow = true;
        banGrp.add(m);
      });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.24, 8), tipMat);
      stem.position.set(0, 1.94, 0.44); stem.rotation.x = -0.85;
      const botTip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), tipMat);
      botTip.position.set(0, 0.12, 0.42);
      banGrp.add(stem, botTip);
      grp.add(banGrp);
      parts.bounceBody = banGrp;
      labelY = 2.65;
    } else if (animalId === "poop") {
      // === HILARIOUS GLOSSY 3D POOP SWIRL + BUZZING FLIES (തീട്ടം / അപ്പി) ===
      const poopMat = new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.34, metalness: 0.08 });
      const poopDark = new THREE.MeshStandardMaterial({ color: 0x5c2e0a, roughness: 0.36 });
      const flyMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
      const stinkMat = new THREE.MeshBasicMaterial({ color: 0x84cc16, transparent: true, opacity: 0.55 });

      const poopGrp = new THREE.Group();
      const tier1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.26, 12, 20), poopMat); tier1.rotation.x = Math.PI / 2; tier1.position.y = 0.26; tier1.castShadow = true;
      const tier2 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.23, 12, 18), poopDark); tier2.rotation.x = Math.PI / 2; tier2.position.y = 0.62; tier2.castShadow = true;
      const tier3 = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.18, 10, 16), poopMat); tier3.rotation.x = Math.PI / 2; tier3.position.y = 0.94; tier3.castShadow = true;
      const core = new THREE.Mesh(new THREE.ConeGeometry(0.56, 1.15, 14), poopMat); core.position.y = 0.58;
      const swirlTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 10), poopDark); swirlTip.position.set(0.05, 1.25, 0.04); swirlTip.rotation.z = -0.35;
      poopGrp.add(tier1, tier2, tier3, core, swirlTip);

      // Orbiting Buzzing Flies + Stink Clouds!
      const fliesGrp = new THREE.Group(); fliesGrp.position.y = 1.45;
      for (let f = 0; f < 3; f++) {
        const fa = (f / 3) * Math.PI * 2;
        const fly = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), flyMat);
        fly.position.set(Math.cos(fa) * 0.72, (f % 2) * 0.22, Math.sin(fa) * 0.72);
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), stinkMat);
        puff.position.set(Math.cos(fa + 1) * 0.36, 0.15 + f * 0.18, Math.sin(fa + 1) * 0.36);
        fliesGrp.add(fly, puff);
      }
      grp.add(poopGrp, fliesGrp);
      parts.bounceBody = poopGrp;
      parts.fliesGrp = fliesGrp;
      labelY = 2.45;
    } else {
      // === ARCTIC SILVER WOLF (ചെന്നായ) ===
      const silver = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.72 });
      const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.74 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.95, 2.38), silver); torso.position.set(0, 1.34, 0); torso.castShadow = true;
      const ruff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), white); ruff.scale.set(0.95, 0.92, 0.85); ruff.position.set(0, 1.48, 0.96);
      grp.add(torso, ruff);

      const head = new THREE.Group(); head.position.set(0, 1.78, 1.36);
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.68, 0.78), silver); skull.castShadow = true;
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.68), white); snout.position.set(0, -0.10, 0.64);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), dark); nose.position.set(0, -0.02, 0.98);
      [-0.26, 0.26].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.44, 4), dark); ear.position.set(ex, 0.50, -0.06); head.add(ear);
      });
      addAnimalEyes(head, 0.22, 0.14, 0.36, 0.085, 0xfacc15);
      head.add(skull, snout, nose);
      grp.add(head); parts.headGroup = head;

      [[-0.36, 0.84], [0.36, 0.84], [-0.36, -0.84], [0.36, -0.84]].forEach(pos => {
        const lg = new THREE.Group(); lg.position.set(pos[0], 1.02, pos[1]);
        const legM = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.92, 0.26), silver); legM.position.y = -0.46; legM.castShadow = true;
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.36), white); paw.position.set(0, -0.95, 0.05);
        lg.add(legM, paw); grp.add(lg); parts.legs.push(lg);
      });

      const tail = new THREE.Group(); tail.position.set(0, 1.52, -1.24);
      const bush = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.28, 8), white); bush.rotation.x = -2.1; bush.position.set(0, -0.16, -0.52);
      tail.add(bush); grp.add(tail); parts.tail = tail;
      labelY = 3.2;
    }

    const SHD = window.XyroxShaders;
    if (SHD && SHD.getContactShadowTexture) {
      const shRad = animalId === "ant_man" ? 0.32 : animalId === "rat" ? 1.1 : animalId === "baby_form" ? 1.35 : animalId === "kid" ? 1.2 : animalId === "banana" || animalId === "poop" ? 1.4 : animalId === "elephant" ? 4.4 : animalId === "coconut_tree" ? 3.8 : animalId === "giraffe" ? 2.8 : animalId === "eagle" ? 1.8 : 2.6;
      const sh = new THREE.Mesh(
        new THREE.PlaneGeometry(shRad, shRad * 1.15),
        new THREE.MeshBasicMaterial({ map: SHD.getContactShadowTexture(), transparent: true, opacity: 0.44, depthWrite: false })
      );
      sh.rotation.x = -Math.PI / 2; sh.position.y = 0.04; grp.add(sh);
    }

    grp.traverse(obj => {
      if (obj.isMesh && obj.material && obj.material.isMeshStandardMaterial) {
        const m = obj.material;
        if (m.roughness > 0.66) m.roughness = 0.62;
        if (m.envMapIntensity === undefined || m.envMapIntensity === 1) m.envMapIntensity = 0.78;
        if (m.emissive && m.emissive.getHex() === 0x000000 && m.color) {
          m.emissive = m.color.clone().multiplyScalar(0.085);
        }
      }
    });

    if (labelName && W3D && W3D.makeLabelSprite) {
      const sInfo = getSerum(animalId);
      const tag = `${isVIP ? "VIP " : ""}${labelName} [${sInfo ? sInfo.animalName : animalId.toUpperCase()}]`;
      const lbl = W3D.makeLabelSprite(tag, "rgba(6, 78, 59, 0.88)", isVIP ? "#facc15" : "#4ade80");
      lbl.scale.set(animalId === "ant_man" ? 2.6 : 6.4, animalId === "ant_man" ? 0.45 : 1.05, 1); lbl.position.y = labelY;
      grp.add(lbl);
    }

    grp.userData.animalId = animalId;
    grp.userData.animalParts = parts;
    return grp;
  }

  // Smooth Real-Time Limb, Wing, Trunk & Tail Animation for All 7 Animals!
  function animateAnimalMesh(mesh, phase, moving, flying, frameNum) {
    if (!mesh || !mesh.userData || !mesh.userData.animalParts) return;
    const p = mesh.userData.animalParts;
    const id = mesh.userData.animalId;

    if (id === "ant_man" || id === "kid") {
      const hp = p.miniHumanParts;
      if (hp) {
        const sw = moving ? Math.sin(phase) * 0.72 : 0;
        if (hp.leftLeg) hp.leftLeg.rotation.x = sw;
        if (hp.rightLeg) hp.rightLeg.rotation.x = -sw;
        if (hp.leftArm) hp.leftArm.rotation.x = -sw * 0.95;
        if (hp.rightArm) hp.rightArm.rotation.x = sw * 0.95;
        if (hp.upperBody) hp.upperBody.position.y = 1.18 + Math.sin(frameNum * 0.08) * 0.025;
      }
      return;
    }
    if (id === "banana_tree" || id === "coconut_tree") {
      if (p.swayCrown) {
        p.swayCrown.rotation.z = Math.sin(frameNum * 0.032) * 0.055;
        p.swayCrown.rotation.x = Math.cos(frameNum * 0.026) * 0.04;
      }
      return;
    }
    if (id === "rock") return;
    if (id === "banana" || id === "poop") {
      // Strictly stationary inanimate objects — ZERO walking, ZERO bouncing, ZERO hopping!
      if (p.bounceBody) {
        p.bounceBody.position.y = 0;
        p.bounceBody.rotation.z = 0;
      }
      if (p.fliesGrp) {
        p.fliesGrp.rotation.y = frameNum * 0.08;
        p.fliesGrp.position.y = 1.45 + Math.sin(frameNum * 0.12) * 0.10;
      }
      return;
    }
    if (id === "baby_form") {
      // Cute hands-and-knees crawling stride!
      const sw = moving ? Math.sin(phase * 1.15) * 0.78 : Math.sin(frameNum * 0.06) * 0.05;
      if (p.legs.length >= 4) {
        p.legs[0].rotation.x = sw;
        p.legs[1].rotation.x = -sw;
        p.legs[2].rotation.x = -sw * 0.85;
        p.legs[3].rotation.x = sw * 0.85;
      }
      if (p.crawlRoot) {
        p.crawlRoot.rotation.z = moving ? Math.sin(phase * 1.15) * 0.09 : 0;
      }
      if (p.headGroup) {
        p.headGroup.rotation.y = moving ? Math.sin(phase * 0.6) * 0.14 : Math.sin(frameNum * 0.05) * 0.18;
      }
      return;
    }

    if (id === "eagle") {
      if (flying) {
        const flap = Math.sin(frameNum * 0.26) * 0.72;
        if (p.leftWing) p.leftWing.rotation.z = flap;
        if (p.rightWing) p.rightWing.rotation.z = -flap;
        if (p.legs[0]) p.legs[0].rotation.x = 0.85;
        if (p.legs[1]) p.legs[1].rotation.x = 0.85;
        if (p.tail) p.tail.rotation.x = Math.sin(frameNum * 0.14) * 0.14;
      } else {
        // Fold wings neatly against back when walking on ground!
        const fold = moving ? 0.58 + Math.sin(phase) * 0.08 : 0.72;
        if (p.leftWing) p.leftWing.rotation.z = fold;
        if (p.rightWing) p.rightWing.rotation.z = -fold;
        const sw = moving ? Math.sin(phase) * 0.65 : 0;
        if (p.legs[0]) p.legs[0].rotation.x = sw;
        if (p.legs[1]) p.legs[1].rotation.x = -sw;
      }
      return;
    }

    // 4-legged stride (or Monkey 2-arm/2-leg stride)
    const sw = moving ? Math.sin(phase) * 0.72 : 0;
    if (p.legs.length >= 4) {
      p.legs[0].rotation.x = sw;
      p.legs[1].rotation.x = -sw;
      p.legs[2].rotation.x = -sw;
      p.legs[3].rotation.x = sw;
    }
    if (p.tail) {
      p.tail.rotation.y = Math.sin(frameNum * 0.12) * 0.34;
    }
    if (p.trunk) {
      p.trunk.rotation.x = Math.sin(frameNum * 0.08) * 0.18;
      p.trunk.rotation.z = Math.cos(frameNum * 0.06) * 0.12;
    }
    if (p.leftEar && p.rightEar) {
      const eFlap = Math.sin(frameNum * 0.1) * 0.22;
      p.leftEar.rotation.y = 0.28 + eFlap;
      p.rightEar.rotation.y = -0.28 - eFlap;
    }
    if (p.headGroup) {
      p.headGroup.rotation.x = moving ? Math.sin(phase * 2) * 0.07 : Math.sin(frameNum * 0.05) * 0.04;
    }
  }

  // ---------------- GLOWING 3D THROWABLE CHEMICAL FLASK ----------------
  function createChemicalFlaskMesh(colorHex = 0x4ade80) {
    const grp = new THREE.Group();
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.48, metalness: 0.7, roughness: 0.08 });
    const liqMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const corkMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), glassMat);
    const liq = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), liqMat); liq.position.y = -0.02;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.26, 8), glassMat); neck.position.y = 0.26;
    const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.10, 8), corkMat); cork.position.y = 0.40;
    grp.add(bulb, liq, neck, cork);
    if (window.XyroxShaders && window.XyroxShaders.createGlowSprite) {
      const gl = window.XyroxShaders.createGlowSprite(colorHex, 1.45, 0.72);
      grp.add(gl);
    }
    return grp;
  }

  // ---------------- ICONIC HUGE "HQ LABS" 3D BUILDING EXTERIOR ----------------
  function createHQLabsBuilding3D(b) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const w = b.w || 58, h = b.h || 46, d = b.d || 38;

    const marble = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.18, metalness: 0.28, envMapIntensity: 1.5 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.22, metalness: 0.82 });
    const bioGlass = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.06, metalness: 0.86, transparent: true, opacity: 0.62 });
    const neonGreen = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
    const neonCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Wide Research Campus Plaza
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(w + 14, 0.5, d + 14), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 }));
    plaza.position.y = 0.25; plaza.receiveShadow = true; grp.add(plaza);

    // Main Lab Podium + Upper Bio-Research Tower
    const podium = new THREE.Mesh(new THREE.BoxGeometry(w, 16, d), marble); podium.position.y = 8.5; podium.castShadow = true; podium.receiveShadow = true;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(w * 0.66, h - 14, d * 0.74), darkSteel); tower.position.y = 16 + (h - 14) / 2; tower.castShadow = true;
    const glassCurtain = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, h - 18, d * 0.68), bioGlass); glassCurtain.position.y = 16 + (h - 14) / 2;
    const rim1 = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 0.55, d + 1.4), neonGreen); rim1.position.y = 16.5;
    const rim2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68 + 1.2, 0.55, d * 0.76 + 1.2), neonCyan); rim2.position.y = h + 2.0;
    grp.add(podium, tower, glassCurtain, rim1, rim2);

    // Twin Giant Glowing Bio-Chemical Glass Containment Silos on Left & Right Wings!
    [-w * 0.42, w * 0.42].forEach((sx, i) => {
      const baseC = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.2, 2.2, 16), darkSteel); baseC.position.set(sx, 17.5, 0);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 18, 16), bioGlass); tube.position.set(sx, 27.5, 0);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 16, 14), i === 0 ? neonGreen : neonCyan); core.position.set(sx, 27.5, 0);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 5.6, 2.0, 16), darkSteel); cap.position.set(sx, 37.2, 0);
      grp.add(baseC, tube, core, cap);
    });

    // Giant Rotating 3D Glowing DNA Double-Helix Crown on Roof!
    const dnaGroup = new THREE.Group(); dnaGroup.position.set(0, h + 3.2, 0);
    const dnaMatA = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
    const dnaMatB = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const rungMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let k = 0; k < 12; k++) {
      const ang = k * 0.58, y = k * 1.65;
      const r = 3.8;
      const sA = new THREE.Mesh(new THREE.SphereGeometry(0.62, 8, 8), dnaMatA); sA.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
      const sB = new THREE.Mesh(new THREE.SphereGeometry(0.62, 8, 8), dnaMatB); sB.position.set(-Math.cos(ang) * r, y, -Math.sin(ang) * r);
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, r * 2, 6), rungMat);
      rung.rotation.z = Math.PI / 2; rung.rotation.y = -ang; rung.position.set(0, y, 0);
      dnaGroup.add(sA, sB, rung);
    }
    grp.add(dnaGroup);

    // Mega Illuminated "HQ LABS" Signboard + Airlock Entrance Portal
    const signTex = W3D.makeSignTexture("HQ LABS • BIO-CHEMICALS", "#052e16", "#4ade80");
    const signMesh = new THREE.Mesh(new THREE.BoxGeometry(28, 4.2, 0.8), new THREE.MeshBasicMaterial({ map: signTex }));
    signMesh.position.set(0, 13.5, d / 2 + 0.8);
    const entCanopy = new THREE.Mesh(new THREE.BoxGeometry(11, 0.55, 5.2), darkSteel); entCanopy.position.set(0, 6.8, d / 2 + 2.6);
    const door = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.8, 0.6), bioGlass); door.position.set(0, 3.4, d / 2 + 0.3);
    const portal = new THREE.Mesh(new THREE.RingGeometry(2.2, 3.1, 24), new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.62, d / 2 + 4.4);
    grp.add(signMesh, entCanopy, door, portal);

    const lbl = W3D.makeLabelSprite("HQ LABS (ANIMAL CHEMICALS & ANTIDOTE)", "rgba(5, 46, 22, 0.92)", "#4ade80");
    lbl.scale.set(20, 2.9, 1); lbl.position.y = h + 26; grp.add(lbl);

    grp.position.set(b.x, 0, b.z);
    grp.userData = { roofCar: dnaGroup, portal, keepNeon: true };
    return grp;
  }

  // ---------------- WALK-IN 3D "HQ LABS" INTERIOR (7 CHEMICAL STATIONS + ANTIDOTE CHAMBER!) ----------------
  function buildHQLabsInterior3D(building) {
    const W3D = window.XyroxWorld3D;
    const grp = new THREE.Group();
    const hotspots = [];
    const colliders = [];
    const displayCars = []; // Reused by engine3d.js to gently rotate showcase animal holograms & antidote crystal!
    const rw = 64, rd = 74, rh = 14.5;

    // Bright Sterile Sci-Fi Lab Lighting
    grp.add(new THREE.AmbientLight(0xdcfce7, 0.78));
    const p1 = new THREE.PointLight(0xffffff, 1.25, 72); p1.position.set(0, rh - 1.5, 0);
    const p2 = new THREE.PointLight(0x4ade80, 0.95, 52); p2.position.set(-18, 8, -4);
    const p3 = new THREE.PointLight(0x38bdf8, 0.95, 52); p3.position.set(18, 8, -4);
    grp.add(p1, p2, p3);

    // Sterile Lab Tile Floor + Glowing Green Circuit Grid Lines
    const fc = document.createElement("canvas"); fc.width = 256; fc.height = 256;
    const fx = fc.getContext("2d");
    fx.fillStyle = "#0f172a"; fx.fillRect(0, 0, 256, 256);
    fx.fillStyle = "#1e293b"; fx.fillRect(4, 4, 120, 120); fx.fillRect(132, 132, 120, 120);
    fx.strokeStyle = "rgba(74,222,128,0.28)"; fx.lineWidth = 3;
    fx.strokeRect(0, 0, 256, 256); fx.strokeRect(128, 0, 128, 256); fx.strokeRect(0, 128, 256, 128);
    const fTex = new THREE.CanvasTexture(fc); fTex.wrapS = fTex.wrapT = THREE.RepeatWrapping; fTex.repeat.set(7, 6);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.22, metalness: 0.35 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; grp.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshLambertMaterial({ color: 0x0b1120, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = rh; grp.add(ceil);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.22 });
    const bW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); bW.position.set(0, rh / 2, -rd / 2);
    const fW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); fW.position.set(0, rh / 2, rd / 2);
    const lW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); lW.position.set(-rw / 2, rh / 2, 0);
    const rW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); rW.position.set(rw / 2, rh / 2, 0);
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(rw - 2, 0.35, 0.35), new THREE.MeshBasicMaterial({ color: 0x4ade80 })); ledStrip.position.set(0, rh - 1.2, -rd / 2 + 0.6);
    grp.add(bW, fW, lW, rW, ledStrip);

    // Exit Airlock Door (+Z)
    const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(5.4, 5.8, 0.5), new THREE.MeshStandardMaterial({ color: 0x0f172a })); exitDoor.position.set(0, 2.9, rd / 2 - 0.65);
    const exitSign = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.2, 0.3), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("EXIT TO CITY", "#14532d", "#4ade80") })); exitSign.position.set(0, 6.5, rd / 2 - 0.7);
    const exitRing = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.2, 20), new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide })); exitRing.rotation.x = -Math.PI / 2; exitRing.position.set(0, 0.14, rd / 2 - 3.0);
    grp.add(exitDoor, exitSign, exitRing);
    hotspots.push({ type: "exit", label: "EXIT HQ LABS TO CITY", x: 0, z: rd / 2 - 3.0 });

    // === CENTER BACK: HUMAN ANTIDOTE / CURE STATION (ONLY PLACE TO RETURN TO HUMAN!) ===
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.9, roughness: 0.14 });
    const cureDesk = new THREE.Mesh(new THREE.BoxGeometry(13.5, 2.2, 2.8), darkMetal); cureDesk.position.set(0, 1.1, -rd / 2 + 7.5);
    const cureTop = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.28, 3.0), goldMat); cureTop.position.set(0, 2.28, -rd / 2 + 7.5);
    const cureSign = new THREE.Mesh(new THREE.BoxGeometry(15.5, 2.4, 0.35), new THREE.MeshBasicMaterial({ map: W3D.makeSignTexture("HUMAN ANTIDOTE / CURE CHAMBER", "#713f12", "#fef08a") }));
    cureSign.position.set(0, 8.6, -rd / 2 + 1.2);
    const curePod = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 5.5, 18), new THREE.MeshStandardMaterial({ color: 0xfef08a, transparent: true, opacity: 0.35, metalness: 0.7 }));
    curePod.position.set(0, 3.2, -rd / 2 + 3.2);
    const cureFlask = createChemicalFlaskMesh(0xfacc15); cureFlask.scale.setScalar(2.6); cureFlask.position.set(0, 3.6, -rd / 2 + 3.2);
    displayCars.push(cureFlask);
    const scientist = W3D.createDudeCharacter("#f8fafc", "Dr. Vikram (Antidote Chief)", false, "gold", "male");
    scientist.position.set(4.5, 0, -rd / 2 + 5.0);
    const cureRing = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.6, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
    cureRing.rotation.x = -Math.PI / 2; cureRing.position.set(0, 0.12, -rd / 2 + 11.4);
    grp.add(cureDesk, cureTop, cureSign, curePod, cureFlask, scientist, cureRing);
    colliders.push({ minX: -7.0, maxX: 7.0, minZ: -rd / 2 + 5.9, maxZ: -rd / 2 + 9.1 });
    hotspots.push({ type: "lab_antidote", label: "HUMAN ANTIDOTE CURE & ALL CHEMICALS MENU", x: 0, z: -rd / 2 + 11.4 });

    // === 16 GLOWING BIO-SERUM CHEMICAL STATIONS (8 LEFT WING + 8 RIGHT WING!) ===
    SERUMS.forEach((s, idx) => {
      const isLeft = (idx < 8);
      const row = isLeft ? idx : (idx - 8);
      const pos = { x: isLeft ? -23.5 : 23.5, z: -24.5 + row * 7.4, side: isLeft ? 1 : -1 };
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 1.25, 16), darkMetal); base.position.set(pos.x, 0.625, pos.z);
      const vatGlass = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 4.5, 16), new THREE.MeshStandardMaterial({ color: s.liquidHex, transparent: true, opacity: 0.26, metalness: 0.7, roughness: 0.1 }));
      vatGlass.position.set(pos.x, 3.5, pos.z);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.95, 0.5, 16), darkMetal); cap.position.set(pos.x, 5.95, pos.z);
      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.11, 8, 20), new THREE.MeshBasicMaterial({ color: s.liquidHex }));
      glowRing.rotation.x = Math.PI / 2; glowRing.position.set(pos.x, 1.28, pos.z);

      // Rotating Miniature 3D Specimen Hologram Preview inside each Lab Vat!
      const preview = createDetailedAnimalMesh(s.id, "", false);
      const sc = s.id === "coconut_tree" ? 0.22
               : s.id === "banana_tree" ? 0.34
               : s.id === "elephant" ? 0.32
               : s.id === "eagle" ? 0.42
               : s.id === "ant_man" ? 2.4
               : s.id === "rat" ? 1.15
               : s.id === "baby_form" ? 1.05
               : s.id === "banana" || s.id === "poop" ? 0.85
               : s.id === "kid" ? 0.65
               : 0.50;
      preview.scale.setScalar(sc);
      preview.position.set(pos.x, 1.55, pos.z);
      displayCars.push(preview);

      // Glowing Chemical Flask Sitting on Pedestal Front
      const vial = createChemicalFlaskMesh(s.liquidHex);
      vial.scale.setScalar(1.35);
      vial.position.set(pos.x + pos.side * 2.4, 1.35, pos.z);
      displayCars.push(vial);

      const sLbl = W3D.makeLabelSprite(`${s.animalName} CHEMICAL (${s.malName})`, "rgba(15,23,42,0.88)", "#fef08a");
      sLbl.scale.set(6.5, 1.05, 1); sLbl.position.set(pos.x, 7.3, pos.z);

      const interactX = pos.x + pos.side * 4.2;
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.55, 18), new THREE.MeshBasicMaterial({ color: s.liquidHex, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(interactX, 0.12, pos.z);

      grp.add(base, vatGlass, cap, glowRing, preview, vial, sLbl, ring);
      colliders.push({ minX: pos.x - 2.5, maxX: pos.x + 2.5, minZ: pos.z - 2.5, maxZ: pos.z + 2.5 });
      hotspots.push({
        type: "lab_chemical",
        serumId: s.id,
        label: `${s.animalName} LAB (BUY DRINK VIAL OR 5-SHOT BIO-GUN)`,
        x: interactX,
        z: pos.z
      });
    });

    return { group: grp, bounds: { halfW: rw / 2 - 2.2, halfD: rd / 2 - 2.2 }, hotspots, displayCars, colliders, stairs: [], upperFloors: [] };
  }


  // ---------------- 3D GLOWING BIO-CHEMICAL DART GUN (5-SHOT BLASTER!) ----------------
  function createBioDartGunMesh(colorHex = 0x4ade80) {
    const grp = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.78, roughness: 0.25 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
    const glowMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, 0.78), bodyMat); body.position.set(0, 0.08, 0.22);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.56, 8), railMat); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.11, 0.78);
    const chamber = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.36, 10), glowMat); chamber.rotation.x = Math.PI / 2; chamber.position.set(0, 0.19, 0.28);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.16), bodyMat); grip.position.set(0, -0.10, -0.02); grip.rotation.x = 0.22;
    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.02, 6, 10), glowMat); muzzleRing.position.set(0, 0.11, 1.06);
    grp.add(body, barrel, chamber, grip, muzzleRing);
    return grp;
  }

  function createBioDartBoltMesh(colorHex = 0x4ade80) {
    const grp = new THREE.Group();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.45, 8), new THREE.MeshBasicMaterial({ color: colorHex }));
    core.rotation.x = Math.PI / 2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    tip.rotation.x = Math.PI / 2; tip.position.z = 0.85;
    grp.add(core, tip);
    if (window.XyroxShaders && window.XyroxShaders.createGlowSprite) {
      grp.add(window.XyroxShaders.createGlowSprite(colorHex, 1.65, 0.85));
    }
    return grp;
  }

  return {
    SERUMS, getSerum,
    createBioDartGunMesh, createBioDartBoltMesh,
    createDetailedAnimalMesh, animateAnimalMesh,
    createChemicalFlaskMesh,
    createHQLabsBuilding3D, buildHQLabsInterior3D
  };
})();
