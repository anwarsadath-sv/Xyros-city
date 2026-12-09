// ============================================================
// ANWAR'S XYROX CITY v38.0 — MYSTERIOUS MINIATURE WORLD CENTER (ULTIMATE EDITION)
// - Walk-INSIDE Hollow Mysterious Portal Tree beside EVERY Home
//   (Ant-Size Open Root Archway -> Cozy Glowing Tree Chamber ->
//    Hinged 3D Inner Fairy Portal Door that swings open before Oz Vortex!)
// - 25+ Interactive Magical & Mysterious Wonders:
//   * 3 Peaceful Gentle-Giant Monsters (22m Moss Golem, 18m Spirit Stag, 3 Sky-Jellyfish)
//   * 5 Colossal Giant Fruits (Strawberry, Watermelon, Golden Apple, Mango, Berries)
//   * Floating Crystal Sky-Islands + Walkable Rainbow Light Bridge
//   * 7 Musical Singing Glow-Mushrooms (Playable Pentatonic Chimes!)
//   * Giant Golden Hourglass of Time (Flippable Slow-Motion Time-Warp!)
//   * Secret Bioluminescent Crystal Cave + Animated Waterfall + Openable $5,000 Treasure Chest!
//   * Whispering Ancient Face Tree (Talking Forest Guardian + $1,500 Blessing!)
//   * Enchanted Fairy Lantern Circle (4 Magical Sky Mood Switcher!)
//   * Floating Giant Iridescent Soap Bubbles (Pop & Boost!)
//   * Animated Giant Butterfly Swarm & Glowing Dandelion Puffball Towers
//   * Mysterious Center Obelisk, 7 Floating Rune Stones, Sunken Ticking Pocket Watch,
//     Giant Fairy Teacup, Zero-G Levitation Rings, Bouncy Trampoline Mushrooms,
//     Linked Mirror Portals, 6 Mystery Relics, Phantom Wisps & Shooting Stars!
//   * Survival Hut (Closeable 3D Door, Bed & Cozy Ember Hearth) + Rideable Bees,
//     Commandable Ants & Miniature Jungle Horses!
// ============================================================

window.XyroxMiniWorld = (function() {

  function makeMiniGroundTexture() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(256, 256, 15, 256, 256, 256);
    g.addColorStop(0, "#1d5e34");
    g.addColorStop(0.55, "#144728");
    g.addColorStop(1, "#0b2d1b");
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 420; i++) {
      const px = Math.random() * 512, py = Math.random() * 512, r = 6 + Math.random() * 24;
      x.fillStyle = i % 3 === 0 ? "rgba(52, 211, 153, 0.12)" : i % 3 === 1 ? "rgba(120, 72, 34, 0.16)" : "rgba(6, 36, 20, 0.18)";
      x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
    }
    for (let i = 0; i < 6500; i++) {
      x.fillStyle = i % 4 === 0 ? "rgba(167, 243, 208, 0.16)" : "rgba(4, 24, 14, 0.16)";
      x.fillRect(Math.random() * 512, Math.random() * 512, 2, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    return tex;
  }

  function makeMushroomCapTexture(baseHex, spotHex) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = baseHex; x.fillRect(0, 0, 256, 256);
    x.fillStyle = spotHex;
    for (let i = 0; i < 28; i++) {
      const r = 6 + Math.random() * 14;
      x.beginPath(); x.arc(Math.random() * 256, Math.random() * 220, r, 0, Math.PI * 2); x.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeStrawberryTexture() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#f43f5e"); g.addColorStop(0.55, "#dc2626"); g.addColorStop(1, "#991b1b");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#fde047";
    for (let row = 16; row < 245; row += 22) {
      for (let col = (row % 44 === 16 ? 12 : 24); col < 248; col += 26) {
        x.beginPath(); x.ellipse(col, row, 3.2, 5.2, 0, 0, Math.PI * 2); x.fill();
      }
    }
    return new THREE.CanvasTexture(c);
  }

  function makeClockDialTexture() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#fef9c3"; x.beginPath(); x.arc(128, 128, 122, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "#92400e"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#1e293b"; x.font = "bold 20px serif"; x.textAlign = "center"; x.textBaseline = "middle";
    const nums = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      x.fillText(nums[i], 128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92);
    }
    return new THREE.CanvasTexture(c);
  }

  function makeWaterfallTexture() {
    const c = document.createElement("canvas"); c.width = 128; c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "rgba(186,230,253,0.92)");
    g.addColorStop(0.5, "rgba(34,211,238,0.78)");
    g.addColorStop(1, "rgba(14,165,233,0.90)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 40; i++) {
      x.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.45)" : "rgba(103,232,249,0.35)";
      x.fillRect(Math.random() * 124, Math.random() * 256, 3 + Math.random() * 5, 22 + Math.random() * 44);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  // ---------------- 1. WALK-INSIDE HOLLOW MYSTERIOUS PORTAL TREE (BESIDE EVERY HOME!) ----------------
  // Ant-Size players walk RIGHT INSIDE the open root hollow into a glowing wooden chamber,
  // where the hinged 3D Inner Magic Fairy Door stands — opening & stepping through it teleports you!
  function createMysteriousPortalTree3D(x, z, rotY = 0, labelText = "MYSTERIOUS MINIATURE TREE") {
    const grp = new THREE.Group();
    const SHD = window.XyroxShaders || {};
    const W3D = window.XyroxWorld3D || {};
    const bark = SHD.createTreeBarkMaps ? SHD.createTreeBarkMaps() : { map: null, bump: null };

    const barkMat = new THREE.MeshStandardMaterial({
      color: 0x5c341d, map: bark.map, bumpMap: bark.bump, bumpScale: 0.25,
      roughness: 0.92, metalness: 0.0, envMapIntensity: 0.10
    });
    const innerBarkMat = new THREE.MeshStandardMaterial({
      color: 0x3b2011, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.06
    });
    const mossMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.88, envMapIntensity: 0.10 });
    const canopyMat1 = new THREE.MeshStandardMaterial({ color: 0x0d9488, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.72, envMapIntensity: 0.15 });
    const canopyMat2 = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x14532d, emissiveIntensity: 0.25, roughness: 0.74, envMapIntensity: 0.12 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const violetGlow = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.2 });

    // 1) UPPER SOLID TRUNK starting ABOVE the walk-in hollow (y = 1.65 .. 9.0) so the ground base is genuinely HOLLOW!
    const upperTrunk = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 2.05, 7.4, 12), barkMat);
    upperTrunk.position.y = 5.35; upperTrunk.castShadow = true; upperTrunk.receiveShadow = true;
    grp.add(upperTrunk);

    // 2) HOLLOW BASE TRUNK WALLS (Left Wall, Right Wall, Back Wall & Arched Roof — OPEN FRONT ARCHWAY at +Z!)
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.1, 3.2), barkMat);
    wallL.position.set(-1.18, 1.05, 0.25); wallL.castShadow = true;
    const wallR = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.1, 3.2), barkMat);
    wallR.position.set(1.18, 1.05, 0.25); wallR.castShadow = true;
    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.2, 1.15), barkMat);
    wallBack.position.set(0, 1.1, -1.35); wallBack.castShadow = true;
    const hollowRoof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.75, 3.4), barkMat);
    hollowRoof.position.set(0, 1.82, 0.25);
    const hollowFloor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 3.45), innerBarkMat);
    hollowFloor.position.set(0, 0.04, 0.35); hollowFloor.receiveShadow = true;
    grp.add(wallL, wallR, wallBack, hollowRoof, hollowFloor);

    // 3) FRONT OPEN ANT-SIZE ROOT ARCHWAY (+Z = +1.85) — Wide enough ONLY for Ant-Size (~1.3m wide x 1.25m high)
    const archRim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.20, 8, 16, Math.PI), barkMat);
    archRim.position.set(0, 0.65, 1.85);
    const entryRuneMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.72 });
    const entryPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.75, 0.22), barkMat); entryPillarL.position.set(-0.72, 0.38, 1.85);
    const entryPillarR = entryPillarL.clone(); entryPillarR.position.x = 0.72;
    const entryMoss = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.38), mossMat); entryMoss.position.set(0, 1.38, 1.88);
    grp.add(archRim, entryPillarL, entryPillarR, entryMoss);

    // 4) COZY GLOWING INTERIOR CHAMBER DECOR (Tiny hanging cyan lanterns + glowing moss runes along inner walls!)
    [-0.64, 0.64].forEach(lx => {
      [1.15, 0.25].forEach((lz, li) => {
        const lOrb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 7, 7), li === 0 ? glowMat : new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        lOrb.position.set(lx, 0.92, lz);
        grp.add(lOrb);
      });
    });
    const innerGlowLight = new THREE.PointLight(0x2dd4bf, 1.1, 4.5);
    innerGlowLight.position.set(0, 0.95, 0.45);
    grp.add(innerGlowLight);

    // 5) INNER HINGED 3D MAGIC FAIRY PORTAL DOOR (DEEP INSIDE THE TREE TRUNK AT z = -0.58!)
    // Behind the door sits a swirling glowing Emerald-Cyan portal plane!
    const innerPortalSwirl = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 1.08),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    );
    innerPortalSwirl.position.set(0, 0.58, -0.72);
    const doorFrameGlow = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.18, 0.10), glowMat);
    doorFrameGlow.position.set(0, 0.60, -0.66);

    const innerDoorPivot = new THREE.Group();
    innerDoorPivot.position.set(-0.46, 0.08, -0.58);
    const doorWood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 });
    const innerDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.06, 0.10), doorWood);
    innerDoorMesh.position.set(0.46, 0.53, 0);
    const doorRune = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 6, 14), entryRuneMat);
    doorRune.position.set(0.46, 0.62, 0.065);
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 7, 7), goldMat);
    doorKnob.position.set(0.78, 0.50, 0.075);
    innerDoorPivot.add(innerDoorMesh, doorRune, doorKnob);
    grp.add(innerPortalSwirl, doorFrameGlow, innerDoorPivot);

    // 6) 6 Twisted Sprawling Roots (Strictly around sides & back so Front Hollow Entrance stays 100% clear!)
    for (let r = 0; r < 6; r++) {
      const ang = 0.75 + (r / 5) * (Math.PI * 2 - 1.50); // skips front -0.75..+0.75 rad!
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.62, 3.8, 7), barkMat);
      root.position.set(Math.sin(ang) * 2.15, 0.75, Math.cos(ang) * 2.15);
      root.rotation.z = -Math.sin(ang) * 0.92;
      root.rotation.x = Math.cos(ang) * 0.92;
      root.castShadow = true;
      grp.add(root);
    }

    // 7) Lush Mystical Emerald & Turquoise Bioluminescent Canopy Clusters + Hanging Glowing Vines!
    const crowns = [
      [0, 9.6, 0, 4.6, 3.2, 4.6, canopyMat1],
      [-2.8, 8.6, 1.4, 3.2, 2.5, 3.2, canopyMat2],
      [2.8, 8.8, -1.2, 3.4, 2.6, 3.4, canopyMat2],
      [0.4, 11.4, -0.5, 3.0, 2.3, 3.0, canopyMat1]
    ];
    crowns.forEach(c => {
      const cm = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), c[6]);
      cm.position.set(c[0], c[1], c[2]); cm.scale.set(c[3], c[4], c[5]);
      cm.castShadow = true; grp.add(cm);
    });

    for (let v = 0; v < 8; v++) {
      const va = (v / 8) * Math.PI * 2, vr = 2.6 + (v % 2) * 1.1;
      const vine = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 2.6 + (v % 3) * 0.6, 5), mossMat);
      vine.position.set(Math.sin(va) * vr, 6.8, Math.cos(va) * vr);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), v % 2 === 0 ? glowMat : violetGlow);
      orb.position.set(Math.sin(va) * vr, 5.4 - (v % 3) * 0.3, Math.cos(va) * vr);
      grp.add(vine, orb);
    }

    // Tiny Glowing Guide Mushrooms & Portal Entry Rune Ring outside the open root hollow
    const tinyMushMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    [-0.95, 0.95].forEach((mx, i) => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      st.position.set(mx, 0.11, 2.15);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), i === 0 ? tinyMushMat : violetGlow);
      cap.position.set(mx, 0.21, 2.15);
      grp.add(st, cap);
    });

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.50, 0.72, 22),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.05, 2.55);

    const fireflies = new THREE.Group();
    for (let f = 0; f < 14; f++) {
      const fm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), f % 2 === 0 ? glowMat : new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      const fa = (f / 14) * Math.PI * 2;
      fm.position.set(Math.cos(fa) * (2.6 + (f % 3) * 0.9), 1.4 + (f % 5) * 1.4, Math.sin(fa) * (2.6 + (f % 3) * 0.9));
      fireflies.add(fm);
    }
    grp.add(ring, fireflies);

    if (W3D && W3D.makeLabelSprite) {
      const lbl = W3D.makeLabelSprite(labelText + " (WALK INSIDE -> MAGIC DOOR)", "rgba(6, 36, 48, 0.90)", "#5eead4");
      lbl.scale.set(12.2, 1.8, 1);
      lbl.position.set(0, 14.5, 0);
      grp.add(lbl);
    }

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;

    const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
    const toWorld = (lx, lz) => ({ x: x + lx * cosR + lz * sinR, z: z - lx * sinR + lz * cosR });
    const entryPos = toWorld(0, 2.35);
    const innerDoorPos = toWorld(0, -0.15); // Standing right inside the hollow in front of the Inner Magic Door!
    const exitOutsidePos = toWorld(0, 3.6);

    // Axis-aligned bark wall colliders for the hollow (rotY kept near 0 so AABBs align tightly!)
    const wallAABBs = [
      { minX: x - 1.72, maxX: x - 0.66, minZ: z - 1.85, maxZ: z + 1.85, topY: 9.0, walkableTop: false }, // Left bark wall
      { minX: x + 0.66, maxX: x + 1.72, minZ: z - 1.85, maxZ: z + 1.85, topY: 9.0, walkableTop: false }, // Right bark wall
      { minX: x - 1.72, maxX: x + 1.72, minZ: z - 1.95, maxZ: z - 0.65, topY: 9.0, walkableTop: false }  // Back bark wall behind door
    ];

    return {
      group: grp,
      x, z, rotY,
      entryPos,
      doorPos: entryPos,
      innerDoorPos,
      exitOutsidePos,
      innerDoorPivot,
      innerPortalSwirl,
      wallAABBs,
      ring,
      fireflies
    };
  }

  // ---------------- 2. PSYCHEDELIC OZ-STYLE 3D DIMENSIONAL VORTEX TUNNEL ----------------
  function createVortexTravelTunnel3D() {
    const grp = new THREE.Group();
    const uniforms = { uTime: { value: 0.0 }, uDir: { value: 1.0 } };
    const vShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
    const fShader = `
      uniform float uTime; uniform float uDir; varying vec2 vUv;
      void main() {
        float ang = vUv.x * 6.2831853;
        float depth = vUv.y * 8.0 - uTime * 4.6 * uDir;
        float spiral1 = sin(ang * 5.0 + depth * 2.6);
        float spiral2 = cos(ang * 3.0 - depth * 3.4 + sin(depth) * 1.5);
        float rings = sin(depth * 7.5 + sin(ang * 4.0) * 0.8);
        vec3 colA = vec3(0.03, 0.22, 0.28);
        vec3 colB = vec3(0.06, 0.86, 0.68);
        vec3 colC = vec3(0.72, 0.22, 0.96);
        vec3 colD = vec3(0.99, 0.84, 0.25);
        vec3 col = mix(colA, colB, smoothstep(-0.4, 0.7, spiral1));
        col = mix(col, colC, smoothstep(0.1, 0.85, spiral2) * 0.68);
        col += colD * smoothstep(0.72, 0.98, rings * spiral1) * 0.95;
        float centerGlow = smoothstep(0.68, 1.0, vUv.y);
        col = mix(col, vec3(0.85, 1.0, 0.96), centerGlow * 0.85);
        gl_FragColor = vec4(col, 1.0);
      }
    `;
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vShader, fragmentShader: fShader, side: THREE.BackSide });
    const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 110, 28, 1, true), mat);
    tunnel.rotation.x = Math.PI / 2; tunnel.position.z = -46;
    grp.add(tunnel);

    const shards = [];
    const shardGeo = new THREE.OctahedronGeometry(0.42, 0);
    const cols = [0x22d3ee, 0x4ade80, 0xc084fc, 0xfacc15];
    for (let i = 0; i < 48; i++) {
      const sm = new THREE.Mesh(shardGeo, new THREE.MeshBasicMaterial({ color: cols[i % cols.length] }));
      const a = (i / 48) * Math.PI * 2 * 3, r = 2.6 + (i % 4) * 1.25, z = -i * 2.1;
      sm.position.set(Math.cos(a) * r, Math.sin(a) * r, z);
      grp.add(sm);
      shards.push({ mesh: sm, a, r, z });
    }
    return { group: grp, uniforms, shards };
  }

  // ---------------- 3. POLISHED RIDEABLE CREATURES ----------------
  function createGiantAntMesh(colorHex = 0x5c190c) {
    const grp = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.30, metalness: 0.22, envMapIntensity: 0.35 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a0905, roughness: 0.38, metalness: 0.22 });
    const eyeMat  = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const saddleMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65, envMapIntensity: 0.12 });
    const reinMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4, metalness: 0.5 });

    const gaster = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), bodyMat);
    gaster.scale.set(0.95, 0.85, 1.38); gaster.position.set(0, 0.40, -0.48); gaster.castShadow = true;
    const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), bodyMat);
    thorax.scale.set(0.88, 0.86, 1.35); thorax.position.set(0, 0.38, 0.05); thorax.castShadow = true;
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.38), saddleMat);
    saddle.position.set(0, 0.57, 0.02);
    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.16, 6), reinMat);
    pommel.position.set(0, 0.65, 0.18);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), bodyMat);
    head.scale.set(1.05, 0.92, 1.15); head.position.set(0, 0.43, 0.48); head.castShadow = true;

    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat); eyeL.position.set(-0.15, 0.49, 0.60);
    const eyeR = eyeL.clone(); eyeR.position.x = 0.15;
    const mandL = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.19, 5), darkMat);
    mandL.rotation.set(Math.PI / 2, 0, -0.35); mandL.position.set(-0.08, 0.36, 0.72);
    const mandR = mandL.clone(); mandR.position.x = 0.08; mandR.rotation.z = 0.35;
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.40, 5), darkMat);
    antL.position.set(-0.12, 0.62, 0.65); antL.rotation.set(0.65, 0, 0.42);
    const antR = antL.clone(); antR.position.x = 0.12; antR.rotation.z = -0.42;
    grp.add(gaster, thorax, saddle, pommel, head, eyeL, eyeR, mandL, mandR, antL, antR);

    const legs = [];
    [-0.14, 0.04, 0.24].forEach((lz, row) => {
      [-1, 1].forEach(side => {
        const legPiv = new THREE.Group(); legPiv.position.set(side * 0.18, 0.34, lz);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.36, 5), darkMat);
        upper.position.set(side * 0.15, 0.04, 0); upper.rotation.z = -side * 1.15;
        const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.014, 0.42, 5), darkMat);
        lower.position.set(side * 0.32, -0.15, 0); lower.rotation.z = side * 0.25;
        legPiv.add(upper, lower); grp.add(legPiv);
        legs.push({ piv: legPiv, side, row });
      });
    });
    grp.userData = { legs, antL, antR, head };
    return grp;
  }

  function createGiantBeeMesh() {
    const grp = new THREE.Group();
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.48, envMapIntensity: 0.22 });
    const blackMat  = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.15 });
    const wingMat   = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.56, roughness: 0.12, metalness: 0.4, side: THREE.DoubleSide });
    const eyeMat    = new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.08, metalness: 0.8 });
    const saddleMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.62 });
    const goldGrip  = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.78, roughness: 0.25 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), yellowMat);
    body.scale.set(0.96, 0.90, 1.58); body.position.set(0, 0.44, 0); body.castShadow = true;
    grp.add(body);
    [-0.26, 0.0, 0.24].forEach(sz => {
      const r = sz === 0 ? 0.355 : 0.30;
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.12, 12), blackMat);
      stripe.rotation.x = Math.PI / 2; stripe.position.set(0, 0.44, sz);
      grp.add(stripe);
    });
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.36), saddleMat); saddle.position.set(0, 0.74, -0.08);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.32, 8), goldGrip); bar.rotation.z = Math.PI / 2; bar.position.set(0, 0.84, 0.14);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.12, 6), goldGrip); post.position.set(0, 0.78, 0.14);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), blackMat); head.position.set(0, 0.47, 0.56);
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), eyeMat); eyeL.position.set(-0.15, 0.51, 0.67);
    const eyeR = eyeL.clone(); eyeR.position.x = 0.15;
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.26, 6), blackMat); stinger.rotation.x = -Math.PI / 2; stinger.position.set(0, 0.40, -0.64);
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 5), blackMat); antL.position.set(-0.09, 0.67, 0.66); antL.rotation.set(0.55, 0, 0.3);
    const antR = antL.clone(); antR.position.x = 0.09; antR.rotation.z = -0.3;

    const wingLPiv = new THREE.Group(); wingLPiv.position.set(-0.22, 0.70, 0.22);
    const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.44), wingMat); wL.rotation.x = -Math.PI / 2; wL.position.set(-0.46, 0, -0.05);
    wingLPiv.add(wL);
    const wingRPiv = new THREE.Group(); wingRPiv.position.set(0.22, 0.70, 0.22);
    const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.44), wingMat); wR.rotation.x = -Math.PI / 2; wR.position.set(0.46, 0, -0.05);
    wingRPiv.add(wR);

    grp.add(saddle, bar, post, head, eyeL, eyeR, stinger, antL, antR, wingLPiv, wingRPiv);
    grp.userData = { wingLPiv, wingRPiv };
    return grp;
  }

  function createMiniJungleHorseMesh(coatHex = 0x92400e, maneHex = 0x1c1917) {
    const grp = new THREE.Group();
    const coat = new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.72, envMapIntensity: 0.16 });
    const mane = new THREE.MeshStandardMaterial({ color: maneHex, roughness: 0.85, envMapIntensity: 0.08 });
    const hoof = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.8 });
    const harness = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.38, 0.90), coat); body.position.set(0, 0.58, 0); body.castShadow = true;
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.09, 0.38), new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.6 })); saddle.position.set(0, 0.78, -0.03);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.44, 0.25), coat); neck.position.set(0, 0.86, 0.40); neck.rotation.x = 0.42;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.21, 0.40), coat); head.position.set(0, 1.03, 0.57); head.rotation.x = 0.24;
    const maneStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.12), mane); maneStrip.position.set(0, 0.90, 0.30); maneStrip.rotation.x = 0.42;
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 5), coat); earL.position.set(-0.07, 1.16, 0.46);
    const earR = earL.clone(); earR.position.x = 0.07;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.10), mane); tail.position.set(0, 0.50, -0.49); tail.rotation.x = 0.35;
    const glowCollar = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 0.28), harness); glowCollar.position.set(0, 0.74, 0.38);

    const legs = [];
    [[-0.14, 0.30], [0.14, 0.30], [-0.14, -0.32], [0.14, -0.32]].forEach((lp, idx) => {
      const piv = new THREE.Group(); piv.position.set(lp[0], 0.43, lp[1]);
      const lg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.40, 0.10), coat); lg.position.y = -0.20;
      const hf = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.11), hoof); hf.position.y = -0.41;
      piv.add(lg, hf); grp.add(piv);
      legs.push({ piv, idx });
    });
    grp.add(body, saddle, neck, head, maneStrip, earL, earR, tail, glowCollar);
    grp.userData = { legs, tail };
    return grp;
  }

  function createMiniBeetleMesh(isLadybug = true) {
    const grp = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.20, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: isLadybug ? 0xef4444 : 0x10b981, roughness: 0.22, metalness: isLadybug ? 0.15 : 0.72 })
    );
    shell.scale.set(1.0, 0.85, 1.25); shell.position.y = 0.05;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 }));
    head.position.set(0, 0.09, 0.22);
    grp.add(shell, head);
    if (isLadybug) {
      const dotMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
      [[-0.08, 0.18, 0.04], [0.08, 0.18, 0.04], [-0.07, 0.16, -0.10], [0.07, 0.16, -0.10]].forEach(dp => {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), dotMat);
        d.position.set(dp[0], dp[1], dp[2]); grp.add(d);
      });
    }
    return grp;
  }

  // Animated Enchanted Giant Butterfly Mesh
  function createButterflyMesh(wingHex = 0xf97316) {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.45, 6), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    body.rotation.x = Math.PI / 2;
    const wMat = new THREE.MeshStandardMaterial({ color: wingHex, emissive: wingHex, emissiveIntensity: 0.45, side: THREE.DoubleSide, roughness: 0.3 });
    const wL = new THREE.Group();
    const wl1 = new THREE.Mesh(new THREE.CircleGeometry(0.38, 8), wMat); wl1.rotation.x = -Math.PI / 2; wl1.position.set(-0.34, 0, 0.12);
    const wl2 = new THREE.Mesh(new THREE.CircleGeometry(0.26, 8), wMat); wl2.rotation.x = -Math.PI / 2; wl2.position.set(-0.24, 0, -0.18);
    wL.add(wl1, wl2);
    const wR = new THREE.Group();
    const wr1 = new THREE.Mesh(new THREE.CircleGeometry(0.38, 8), wMat); wr1.rotation.x = -Math.PI / 2; wr1.position.set(0.34, 0, 0.12);
    const wr2 = new THREE.Mesh(new THREE.CircleGeometry(0.26, 8), wMat); wr2.rotation.x = -Math.PI / 2; wr2.position.set(0.24, 0, -0.18);
    wR.add(wr1, wr2);
    grp.add(body, wL, wR);
    grp.userData = { wL, wR };
    return grp;
  }

  // ---------------- 4. COLOSSAL PEACEFUL FOREST MONSTERS ----------------
  function createMossGolemTitanMesh() {
    const grp = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.92, envMapIntensity: 0.12 });
    const mossMat  = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.88, envMapIntensity: 0.08 });
    const runeGlow = new THREE.MeshBasicMaterial({ color: 0x2dd4bf });
    const eyeGlow  = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const leftLeg = new THREE.Group(); leftLeg.position.set(-2.4, 7.6, 0);
    const llM = new THREE.Mesh(new THREE.BoxGeometry(2.6, 7.8, 2.8), stoneMat); llM.position.y = -3.8; llM.castShadow = true;
    const llMoss = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 3.0), mossMat); llMoss.position.y = -0.8;
    leftLeg.add(llM, llMoss);

    const rightLeg = new THREE.Group(); rightLeg.position.set(2.4, 7.6, 0);
    const rlM = new THREE.Mesh(new THREE.BoxGeometry(2.6, 7.8, 2.8), stoneMat); rlM.position.y = -3.8; rlM.castShadow = true;
    const rlMoss = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 3.0), mossMat); rlMoss.position.y = -0.8;
    rightLeg.add(rlM, rlMoss);

    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(4.8, 1), stoneMat);
    torso.scale.set(1.25, 1.35, 0.95); torso.position.set(0, 12.8, 0); torso.castShadow = true;
    const shoulderMoss = new THREE.Mesh(new THREE.BoxGeometry(10.8, 2.2, 5.2), mossMat); shoulderMoss.position.set(0, 16.4, -0.3);
    const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.45, 0), runeGlow); chestCore.position.set(0, 13.2, 4.1);
    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 8, 18), runeGlow); chestRing.position.set(0, 13.2, 4.0);

    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(2.5, 0), stoneMat); head.position.set(0, 19.2, 0.9);
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), eyeGlow); e1.position.set(-0.95, 19.4, 3.05);
    const e2 = e1.clone(); e2.position.x = 0.95;
    const e3 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), runeGlow); e3.position.set(0, 20.3, 2.95);
    [-1.4, 1.4].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 6), runeGlow);
      horn.position.set(hx, 21.8, 0.6); horn.rotation.z = -hx * 0.22; grp.add(horn);
    });

    const leftArm = new THREE.Group(); leftArm.position.set(-6.2, 15.6, 0);
    const laM = new THREE.Mesh(new THREE.BoxGeometry(2.2, 9.6, 2.4), stoneMat); laM.position.y = -4.6; laM.castShadow = true;
    const laFist = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 0), mossMat); laFist.position.y = -9.2;
    leftArm.add(laM, laFist);

    const rightArm = new THREE.Group(); rightArm.position.set(6.2, 15.6, 0);
    const raM = new THREE.Mesh(new THREE.BoxGeometry(2.2, 9.6, 2.4), stoneMat); raM.position.y = -4.6; raM.castShadow = true;
    const raFist = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 0), mossMat); raFist.position.y = -9.2;
    rightArm.add(raM, raFist);

    grp.add(leftLeg, rightLeg, torso, shoulderMoss, chestCore, chestRing, head, e1, e2, e3, leftArm, rightArm);
    grp.userData = { leftLeg, rightLeg, leftArm, rightArm, chestCore };
    return grp;
  }

  function createSpiritStagGiantMesh() {
    const grp = new THREE.Group();
    const darkSpirit = new THREE.MeshStandardMaterial({ color: 0x0f293a, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.55 });
    const crystalMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const eyeMat     = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.8, 9.6), darkSpirit); body.position.set(0, 9.6, 0); body.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.7, 6.4, 8), darkSpirit); neck.position.set(0, 13.6, 4.4); neck.rotation.x = 0.35;
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.0, 3.6), darkSpirit); head.position.set(0, 16.4, 6.2);
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), eyeMat); eL.position.set(-0.98, 16.7, 7.2);
    const eR = eL.clone(); eR.position.x = 0.98;
    [-1, 1].forEach(side => {
      const aMain = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 6.8, 6), crystalMat);
      aMain.position.set(side * 1.8, 19.6, 5.6); aMain.rotation.z = -side * 0.42; aMain.rotation.x = -0.22;
      const aBr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 3.8, 6), eyeMat);
      aBr.position.set(side * 2.8, 20.6, 6.2); aBr.rotation.z = -side * 0.85;
      grp.add(aMain, aBr);
    });

    const legs = [];
    [[-1.4, 3.4], [1.4, 3.4], [-1.4, -3.4], [1.4, -3.4]].forEach((lp, idx) => {
      const piv = new THREE.Group(); piv.position.set(lp[0], 8.2, lp[1]);
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.38, 8.4, 7), darkSpirit); lg.position.y = -4.1; lg.castShadow = true;
      const hf = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.8, 7), eyeMat); hf.position.y = -8.0;
      piv.add(lg, hf); grp.add(piv);
      legs.push({ piv, idx });
    });
    grp.add(body, neck, head, eL, eR);
    grp.userData = { legs };
    return grp;
  }

  function createSkyJellyfishMesh(colHex = 0x22d3ee) {
    const grp = new THREE.Group();
    const bellMat = new THREE.MeshStandardMaterial({
      color: colHex, emissive: colHex, emissiveIntensity: 0.65,
      transparent: true, opacity: 0.62, roughness: 0.15, side: THREE.DoubleSide
    });
    const bell = new THREE.Mesh(new THREE.SphereGeometry(5.5, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), bellMat);
    const core = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 }));
    core.position.y = 1.6; grp.add(bell, core);
    const tentacles = [];
    for (let t = 0; t < 8; t++) {
      const a = (t / 8) * Math.PI * 2, r = 2.6 + (t % 2) * 1.2;
      const tn = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.04, 11.5, 6), bellMat);
      tn.position.set(Math.cos(a) * r, -5.4, Math.sin(a) * r);
      grp.add(tn); tentacles.push(tn);
    }
    grp.userData = { bell, tentacles };
    return grp;
  }

  // ---------------- 5. COLOSSAL GIANT FRUITS GROVE ----------------
  function buildGiantFruitsGrove(parentGroup, circles) {
    const W3D = window.XyroxWorld3D || {};
    const fruits = [];

    const sbX = -24, sbZ = 18;
    const sbGrp = new THREE.Group(); sbGrp.position.set(sbX, 0, sbZ);
    const sbBody = new THREE.Mesh(new THREE.ConeGeometry(4.8, 10.2, 16), new THREE.MeshStandardMaterial({ map: makeStrawberryTexture(), roughness: 0.42, envMapIntensity: 0.25 }));
    sbBody.rotation.x = Math.PI; sbBody.position.y = 5.1; sbBody.castShadow = true;
    const sbLeafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.72, envMapIntensity: 0.10 });
    for (let l = 0; l < 6; l++) {
      const a = (l / 6) * Math.PI * 2;
      const lf = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.4, 5), sbLeafMat);
      lf.position.set(Math.cos(a) * 2.1, 10.1, Math.sin(a) * 2.1); lf.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1);
      sbGrp.add(lf);
    }
    const sbStem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 2.2, 7), sbLeafMat); sbStem.position.y = 11.1;
    sbGrp.add(sbBody, sbStem); parentGroup.add(sbGrp);
    circles.push({ x: sbX, z: sbZ, r: 4.5, topY: 10.5 });
    fruits.push({ name: "Giant Strawberry", x: sbX, z: sbZ });

    const wmX = 24, wmZ = 16;
    const wmGrp = new THREE.Group(); wmGrp.position.set(wmX, 0, wmZ); wmGrp.rotation.y = -0.45;
    const wmRind = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.2, 2.8, 18, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65, envMapIntensity: 0.15 }));
    wmRind.rotation.z = Math.PI / 2; wmRind.rotation.x = Math.PI / 2; wmRind.position.y = 7.2; wmRind.castShadow = true;
    const wmFlesh = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 6.3, 2.9, 18, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.42, envMapIntensity: 0.25 }));
    wmFlesh.rotation.z = Math.PI / 2; wmFlesh.rotation.x = Math.PI / 2; wmFlesh.position.y = 7.2;
    const seedMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
    for (let s = 0; s < 10; s++) {
      const sa = 0.35 + (s / 10) * (Math.PI - 0.7);
      const sd = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 6), seedMat);
      sd.position.set(Math.cos(sa) * 4.2, 7.2 - Math.sin(sa) * 4.2, 1.52);
      const sd2 = sd.clone(); sd2.position.z = -1.52; wmGrp.add(sd, sd2);
    }
    wmGrp.add(wmRind, wmFlesh); parentGroup.add(wmGrp);
    circles.push({ x: wmX, z: wmZ, r: 6.2, topY: 7.4 });
    fruits.push({ name: "Giant Watermelon", x: wmX, z: wmZ });

    const apX = 28, apZ = -18;
    const apGrp = new THREE.Group(); apGrp.position.set(apX, 0, apZ);
    const apBody = new THREE.Mesh(new THREE.SphereGeometry(4.8, 18, 14), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x92400e, emissiveIntensity: 0.28, roughness: 0.22, metalness: 0.35, envMapIntensity: 0.9 }));
    apBody.scale.set(1.06, 0.94, 1.06); apBody.position.y = 4.4; apBody.castShadow = true;
    const apStem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.85 })); apStem.position.set(0.3, 9.4, 0); apStem.rotation.z = -0.25;
    const apLeaf = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), sbLeafMat); apLeaf.scale.set(1.4, 0.22, 0.75); apLeaf.position.set(2.0, 9.8, 0.3); apLeaf.rotation.z = 0.28;
    apGrp.add(apBody, apStem, apLeaf); parentGroup.add(apGrp);
    circles.push({ x: apX, z: apZ, r: 4.8, topY: 9.2 });
    fruits.push({ name: "Colossal Golden Apple", x: apX, z: apZ });

    const mgX = -26, mgZ = -22;
    const mgGrp = new THREE.Group(); mgGrp.position.set(mgX, 0, mgZ);
    const mgBody = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 14), new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0x7c2d12, emissiveIntensity: 0.22, roughness: 0.32, envMapIntensity: 0.45 }));
    mgBody.scale.set(0.95, 1.32, 0.88); mgBody.position.y = 5.2; mgBody.rotation.z = 0.28; mgBody.castShadow = true;
    const mgTop = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })); mgTop.position.set(0.8, 7.8, 0.4);
    mgGrp.add(mgBody, mgTop); parentGroup.add(mgGrp);
    circles.push({ x: mgX, z: mgZ, r: 4.1, topY: 9.8 });
    fruits.push({ name: "Giant Tropical Mango", x: mgX, z: mgZ });

    const bbX = -4, bbZ = 30;
    const bbGrp = new THREE.Group(); bbGrp.position.set(bbX, 0, bbZ);
    const bbMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.38, roughness: 0.25, envMapIntensity: 0.65 });
    [[0, 2.8, 0, 3.0], [-3.8, 2.4, 1.5, 2.6], [3.6, 2.5, 1.2, 2.7], [0.4, 5.6, 0.8, 2.4]].forEach(bp => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(bp[3], 14, 12), bbMat); b.position.set(bp[0], bp[1], bp[2]); b.castShadow = true; bbGrp.add(b);
    });
    parentGroup.add(bbGrp);
    circles.push({ x: bbX, z: bbZ, r: 5.2, topY: 7.5 });
    fruits.push({ name: "Giant Glowing Berries", x: bbX, z: bbZ });

    if (W3D && W3D.makeLabelSprite) {
      fruits.forEach(fr => {
        const l = W3D.makeLabelSprite(fr.name.toUpperCase(), "rgba(48, 12, 24, 0.84)", "#fde047");
        l.scale.set(6.5, 1.05, 1); l.position.set(fr.x, 12.2, fr.z); parentGroup.add(l);
      });
    }
    return fruits;
  }


  function makeChessboardTexture() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const cell = 64;
    for (let r = 0; r < 8; r++) {
      for (let col = 0; col < 8; col++) {
        const isW = (r + col) % 2 === 0;
        x.fillStyle = isW ? "#f0fdfa" : "#111827";
        x.fillRect(col * cell, r * cell, cell, cell);
        x.strokeStyle = isW ? "rgba(45,212,191,0.35)" : "rgba(192,132,252,0.45)";
        x.lineWidth = 2;
        x.strokeRect(col * cell + 2, r * cell + 2, cell - 4, cell - 4);
      }
    }
    return new THREE.CanvasTexture(c);
  }

  function makeSwirlCandyTexture(c1 = "#ec4899", c2 = "#fef08a") {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = c1; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = c2; x.lineWidth = 14;
    x.beginPath();
    for (let a = 0; a < 28; a += 0.15) {
      const r = a * 4.4;
      const px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r;
      if (a === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
    return new THREE.CanvasTexture(c);
  }

  // Colossal Translucent Bioluminescent Celestial Sky-Whale!
  function createCelestialSkyWhaleMesh() {
    const grp = new THREE.Group();
    const whaleMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.72,
      transparent: true, opacity: 0.72, roughness: 0.15, metalness: 0.35
    });
    const bellyMat = new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.80 });
    const glowMark = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(4.4, 18, 14), whaleMat);
    body.scale.set(0.95, 0.82, 2.75);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(3.8, 14, 10), bellyMat);
    belly.scale.set(0.85, 0.45, 2.4); belly.position.set(0, -1.6, 0.8);

    const finL = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.45, 3.2), whaleMat);
    finL.position.set(-6.5, -0.5, 1.5); finL.rotation.set(0.1, 0.35, -0.18);
    const finR = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.45, 3.2), whaleMat);
    finR.position.set(6.5, -0.5, 1.5); finR.rotation.set(0.1, -0.35, 0.18);

    const tailPiv = new THREE.Group(); tailPiv.position.set(0, 0.2, -10.5);
    const tailStem = new THREE.Mesh(new THREE.ConeGeometry(2.4, 7.5, 10), whaleMat);
    tailStem.rotation.x = -Math.PI / 2; tailStem.position.z = -3.2;
    const fluke = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.42, 3.4), whaleMat);
    fluke.position.set(0, 0, -6.8);
    tailPiv.add(tailStem, fluke);

    // Glowing Starlight Constellation Spots along the Whale's back!
    for (let s = 0; s < 8; s++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.42, 6, 6), s % 2 === 0 ? glowMark : bellyMat);
      sp.position.set((s % 2 === 0 ? -1.8 : 1.8), 2.4 - s * 0.12, 6.5 - s * 1.9);
      grp.add(sp);
    }
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.48, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); eyeL.position.set(-3.3, 0.4, 7.6);
    const eyeR = eyeL.clone(); eyeR.position.x = 3.3;

    if (window.XyroxShaders && window.XyroxShaders.createGlowSprite) {
      const aura = window.XyroxShaders.createGlowSprite(0x38bdf8, 28, 0.42);
      aura.position.set(0, 1.0, 2.0);
      grp.add(aura);
    }
    grp.add(body, belly, finL, finR, tailPiv, eyeL, eyeR);
    grp.userData = { tailPiv, finL, finR };
    return grp;
  }

  function createChessPieceMesh(kind, isWhite) {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: isWhite ? 0xf8fafc : 0x1e1b4b,
      emissive: isWhite ? 0x0ea5e9 : 0x9333ea,
      emissiveIntensity: 0.35,
      roughness: 0.18, metalness: 0.55
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 0.55, 12), mat); base.position.y = 0.28;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.78, 2.4, 12), mat); body.position.y = 1.7;
    grp.add(base, body);
    if (kind === "king") {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.48, 0.85, 12), mat); crown.position.y = 3.2;
      const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.95, 0.22), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); c1.position.y = 4.0;
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.22), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); c2.position.y = 4.15;
      grp.add(crown, c1, c2);
    } else if (kind === "queen") {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.48, 0.75, 12), mat); crown.position.y = 3.15;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf472b6 })); orb.position.y = 3.85;
      grp.add(crown, orb);
    } else if (kind === "rook") {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.62, 0.78, 8), mat); top.position.y = 3.15;
      grp.add(top);
    } else {
      // Knight
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.0, 1.25), mat); head.position.set(0, 3.2, 0.22); head.rotation.x = 0.28;
      grp.add(head);
    }
    return grp;
  }

  // ---------------- 6. FULL WALKABLE & FLYABLE MYSTERIOUS MINIATURE CENTER WORLD (v38.0 — 25+ WONDERS!) ----------------
  function buildMiniatureWorld3D(parentGroup) {
    const W3D = window.XyroxWorld3D || {};
    const colliders = [];
    const circles = [];
    const surfaces = [];
    const SHD = window.XyroxShaders || {};
    const worldRadius = 235; // v40.0 GRAND INTERACTIVE WONDERLAND EXPANSION!

    // 1) Lush High-Clarity Mossy Miniature Forest Floor with Micro-Bump + Luminous Outer Rune Ring!
    const groundTex = makeMiniGroundTexture();
    groundTex.repeat.set(30, 30);
    const groundBump = SHD.createTerrainMicroBump ? SHD.createTerrainMicroBump() : null;
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(worldRadius + 24, 48),
      new THREE.MeshStandardMaterial({ map: groundTex, bumpMap: groundBump, bumpScale: 0.16, roughness: 0.88, metalness: 0.04, envMapIntensity: 0.12 })
    );
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    parentGroup.add(ground);

    // Subtle Glowing Mystical Rim Ring marking the outer wonderland horizon
    const rimRune = new THREE.Mesh(
      new THREE.RingGeometry(worldRadius - 1.5, worldRadius + 0.8, 64),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
    );
    rimRune.rotation.x = -Math.PI / 2; rimRune.position.y = 0.05;
    parentGroup.add(rimRune);

    // 2) v39.0 ULTRA-GLARE NORTHERN AURORA, TWIN MOONS & PRISMATIC STARLIGHT SKY DOME!
    const skyUni = {
      uTime: { value: 0.0 },
      uMoodA: { value: new THREE.Color(0x0c3d35) },
      uMoodB: { value: new THREE.Color(0x1b0d42) },
      uAurA:  { value: new THREE.Color(0x14f5c2) },
      uAurB:  { value: new THREE.Color(0xd946ef) },
      uUlta:  { value: 0.0 }
    };
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUni,
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uMoodA; uniform vec3 uMoodB; uniform vec3 uAurA; uniform vec3 uAurB; uniform float uUlta; varying vec3 vD;
        float h3(vec3 p){ p = fract(p * 0.31831 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        void main() {
          vec3 d = normalize(vD);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 baseA = mix(uMoodA, vec3(0.32, 0.06, 0.38), uUlta * 0.7);
          vec3 baseB = mix(uMoodB, vec3(0.05, 0.24, 0.42), uUlta * 0.7);
          vec3 col = mix(baseA, baseB, smoothstep(0.0, 0.82, h));

          // Sweeping Dual-Ribbon Aurora Glare
          float w1 = sin(d.x * 6.5 + uTime * 0.36) * cos(d.z * 5.2 - uTime * 0.28);
          float w2 = cos((d.x - d.z) * 9.0 - uTime * 0.42);
          float band = smoothstep(0.06, 0.38, h) * (1.0 - smoothstep(0.46, 0.90, h));
          vec3 aur = mix(uAurA, uAurB, w1 * 0.5 + 0.5);
          col += aur * band * (0.42 + 0.22 * w2);

          // Giant Mystical Golden-Cyan Twin Moons with Dreamy Glare Halos!
          vec3 m1Dir = normalize(vec3(0.48, 0.52, -0.70));
          float m1 = max(dot(d, m1Dir), 0.0);
          col += vec3(0.55, 0.96, 1.0) * pow(m1, 18.0) * 0.45;
          col += vec3(0.95, 0.99, 1.0) * smoothstep(0.994, 0.997, m1);

          vec3 m2Dir = normalize(vec3(-0.62, 0.38, 0.68));
          float m2 = max(dot(d, m2Dir), 0.0);
          col += vec3(0.98, 0.62, 0.95) * pow(m2, 22.0) * 0.42;
          col += vec3(1.0, 0.92, 0.78) * smoothstep(0.9965, 0.9985, m2);

          // Twinkling Prismatic Starfield
          if (h > 0.06) {
            float n = h3(floor(d * 185.0));
            if (n > 0.993) {
              float tw = 0.55 + 0.45 * sin(uTime * 3.8 + n * 90.0);
              col += mix(vec3(0.75, 0.98, 1.0), vec3(1.0, 0.85, 0.95), fract(n * 73.0)) * tw * smoothstep(0.06, 0.24, h);
            }
          }
          // Horizon Dream Bloom Glare
          col += uAurA * pow(1.0 - h, 5.5) * 0.26;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const miniSky = new THREE.Mesh(new THREE.SphereGeometry(350, 28, 18), skyMat);
    miniSky.renderOrder = -999;
    parentGroup.add(miniSky);

    // 3) Shimmering Miniature Dew Pond & Giant Lily Pads
    const pondX = -15, pondZ = -9, pondR = 8.2;
    const pondWater = new THREE.Mesh(
      new THREE.CircleGeometry(pondR, 28),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0e7490, emissiveIntensity: 0.40, roughness: 0.12, metalness: 0.65 })
    );
    pondWater.rotation.x = -Math.PI / 2; pondWater.position.set(pondX, 0.04, pondZ);
    parentGroup.add(pondWater);
    const lilyMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.72, envMapIntensity: 0.10 });
    [[-17, -8, 1.6], [-13, -11, 1.9], [-12, -6, 1.4], [-18, -12, 1.5]].forEach(lp => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(lp[2], lp[2], 0.08, 14), lilyMat);
      pad.position.set(lp[0], 0.09, lp[1]); parentGroup.add(pad);
      if (lp[2] > 1.7) {
        const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.42, 7), new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xbe185d, emissiveIntensity: 0.45 }));
        lotus.rotation.x = Math.PI; lotus.position.set(lp[0], 0.35, lp[1]); parentGroup.add(lotus);
      }
    });

    // 4) COZY MINIATURE SURVIVAL HUT (കുടിൽ) WITH CLOSEABLE 3D DOOR, BED & COZY EMBER HEARTH!
    const hutX = 6.2, hutZ = 3.2;
    const hutW = 3.0, hutD = 2.8, hutH = 1.85;
    const hutGrp = new THREE.Group(); hutGrp.position.set(hutX, 0, hutZ);

    const logMat   = new THREE.MeshStandardMaterial({ color: 0x7c451e, roughness: 0.90, envMapIntensity: 0.08 });
    const leafRoof = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.80, envMapIntensity: 0.10 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x573014, roughness: 0.88, envMapIntensity: 0.08 });
    const rugMat   = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.90 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const hFloor = new THREE.Mesh(new THREE.BoxGeometry(hutW + 0.4, 0.16, hutD + 0.5), floorMat); hFloor.position.set(0, 0.08, 0.15); hFloor.receiveShadow = true;
    const hRug = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), rugMat); hRug.rotation.x = -Math.PI / 2; hRug.position.set(-0.2, 0.17, 0.0);
    const wallBack   = new THREE.Mesh(new THREE.BoxGeometry(hutW, hutH, 0.18), logMat); wallBack.position.set(0, hutH / 2 + 0.14, -hutD / 2); wallBack.castShadow = true;
    const wallLeft   = new THREE.Mesh(new THREE.BoxGeometry(0.18, hutH, hutD), logMat); wallLeft.position.set(-hutW / 2, hutH / 2 + 0.14, 0); wallLeft.castShadow = true;
    const wallRight  = new THREE.Mesh(new THREE.BoxGeometry(0.18, hutH, hutD), logMat); wallRight.position.set(hutW / 2, hutH / 2 + 0.14, 0); wallRight.castShadow = true;
    const wallFrontL = new THREE.Mesh(new THREE.BoxGeometry(1.02, hutH, 0.18), logMat); wallFrontL.position.set(-0.98, hutH / 2 + 0.14, hutD / 2);
    const wallFrontR = new THREE.Mesh(new THREE.BoxGeometry(1.02, hutH, 0.18), logMat); wallFrontR.position.set(0.98, hutH / 2 + 0.14, hutD / 2);
    const wallFrontTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.48, 0.18), logMat); wallFrontTop.position.set(0, hutH - 0.10, hutD / 2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.60, 1.40, 8), leafRoof); roof.position.set(0, hutH + 0.72, 0); roof.castShadow = true;
    const roofRim = new THREE.Mesh(new THREE.CylinderGeometry(2.60, 2.68, 0.12, 8), logMat); roofRim.position.set(0, hutH + 0.08, 0);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), lanternMat); lantern.position.set(0.75, 1.54, hutD / 2 + 0.26);
    const hutLight = new THREE.PointLight(0xfde68a, 1.3, 8.2); hutLight.position.set(0, 1.42, 0.2);

    // Cozy Miniature Glowing Campfire Ember Bowl inside Left Corner of Hut!
    const emberStone = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.08, 6, 12), new THREE.MeshStandardMaterial({ color: 0x475569 }));
    emberStone.rotation.x = Math.PI / 2; emberStone.position.set(-0.85, 0.22, -0.75);
    const emberFlame = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    emberFlame.position.set(-0.85, 0.34, -0.75);

    const hutDoorPivot = new THREE.Group(); hutDoorPivot.position.set(-0.47, 0.16, hutD / 2);
    const hDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.94, 1.32, 0.10), new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.78 }));
    hDoorMesh.position.set(0.47, 0.66, 0);
    const hKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8 }));
    hKnob.position.set(0.80, 0.64, 0.07);
    hutDoorPivot.add(hDoorMesh, hKnob);
    hutDoorPivot.rotation.y = -1.35;

    const bedGrp = new THREE.Group(); bedGrp.position.set(0.74, 0.16, -0.45);
    const bFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.16, 1.34), logMat); bFrame.position.y = 0.08;
    const bMatt  = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 1.24), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 })); bMatt.position.y = 0.22;
    const bBlanket = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.15, 0.78), new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.78 })); bBlanket.position.set(0, 0.23, 0.20);
    const bPillow = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.10, 0.26), new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.8 })); bPillow.position.set(0, 0.32, -0.42);
    bedGrp.add(bFrame, bMatt, bBlanket, bPillow);

    hutGrp.add(hFloor, hRug, wallBack, wallLeft, wallRight, wallFrontL, wallFrontR, wallFrontTop, roof, roofRim, lantern, hutLight, emberStone, emberFlame, hutDoorPivot, bedGrp);
    if (W3D && W3D.makeLabelSprite) {
      const hLbl = W3D.makeLabelSprite("SURVIVAL HUT (DOOR & BED)", "rgba(15, 42, 32, 0.90)", "#fef08a");
      hLbl.scale.set(3.2, 0.55, 1); hLbl.position.set(0, 3.7, 0); hutGrp.add(hLbl);
    }
    parentGroup.add(hutGrp);

    surfaces.push({ minX: hutX - hutW / 2 - 0.15, maxX: hutX + hutW / 2 + 0.15, minZ: hutZ - hutD / 2 - 0.15, maxZ: hutZ + hutD / 2 + 0.35, y: 0.16 });
    colliders.push({ minX: hutX - hutW / 2 - 0.14, maxX: hutX + hutW / 2 + 0.14, minZ: hutZ - hutD / 2 - 0.14, maxZ: hutZ - hutD / 2 + 0.14, topY: 3.2, walkableTop: false });
    colliders.push({ minX: hutX - hutW / 2 - 0.14, maxX: hutX - hutW / 2 + 0.14, minZ: hutZ - hutD / 2, maxZ: hutZ + hutD / 2, topY: 3.2, walkableTop: false });
    colliders.push({ minX: hutX + hutW / 2 - 0.14, maxX: hutX + hutW / 2 + 0.14, minZ: hutZ - hutD / 2, maxZ: hutZ + hutD / 2, topY: 3.2, walkableTop: false });
    colliders.push({ minX: hutX - hutW / 2, maxX: hutX - 0.48, minZ: hutZ + hutD / 2 - 0.14, maxZ: hutZ + hutD / 2 + 0.14, topY: 3.2, walkableTop: false });
    colliders.push({ minX: hutX + 0.48, maxX: hutX + hutW / 2, minZ: hutZ + hutD / 2 - 0.14, maxZ: hutZ + hutD / 2 + 0.14, topY: 3.2, walkableTop: false });
    const hutDoorCollider = { minX: hutX - 0.49, maxX: hutX + 0.49, minZ: hutZ + hutD / 2 - 0.14, maxZ: hutZ + hutD / 2 + 0.14, topY: 3.2, walkableTop: false };

    // 5) GLOWING RETURN PORTAL ARCH
    const retPos = { x: 0, z: -4.2 };
    const retGrp = new THREE.Group(); retGrp.position.set(retPos.x, 0, retPos.z);
    const retArch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.22, 8, 20, Math.PI), logMat); retArch.position.y = 0.88;
    const retSwirl = new THREE.Mesh(new THREE.CircleGeometry(0.88, 18), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.72, side: THREE.DoubleSide })); retSwirl.position.y = 0.90;
    const retRing = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.15, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
    retRing.rotation.x = -Math.PI / 2; retRing.position.y = 0.05;
    retGrp.add(retArch, retSwirl, retRing);
    if (W3D && W3D.makeLabelSprite) {
      const rLbl = W3D.makeLabelSprite("RETURN PORTAL -> HOME TREE", "rgba(6, 28, 44, 0.92)", "#38bdf8");
      rLbl.scale.set(3.4, 0.58, 1); rLbl.position.y = 2.45; retGrp.add(rLbl);
    }
    parentGroup.add(retGrp);

    // 6) THE MYSTERIOUS CENTER CRYSTAL OBELISK SPIRE & 7 FLOATING RUNE STONES
    const spireX = 0, spireZ = -26;
    const spireGrp = new THREE.Group(); spireGrp.position.set(spireX, 0, spireZ);
    const obeliskCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(3.2, 0),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.85, roughness: 0.12, metalness: 0.6 })
    );
    obeliskCrystal.scale.set(1.0, 2.8, 1.0); obeliskCrystal.position.y = 10.5;
    const obeliskBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 2.2, 95, 14, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.22, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    obeliskBeam.position.y = 48;
    const obeliskRing1 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.22, 8, 28), new THREE.MeshBasicMaterial({ color: 0xc084fc })); obeliskRing1.position.y = 10.5;
    const obeliskRing2 = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.18, 8, 28), new THREE.MeshBasicMaterial({ color: 0x22d3ee })); obeliskRing2.position.y = 10.5; obeliskRing2.rotation.x = Math.PI / 3;
    const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.6, 1.2, 18), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })); spireBase.position.y = 0.6;
    spireGrp.add(spireBase, obeliskCrystal, obeliskBeam, obeliskRing1, obeliskRing2);

    const floatingRunes = [];
    const runeStoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const runeStripMat = new THREE.MeshBasicMaterial({ color: 0x5eead4 });
    for (let r = 0; r < 7; r++) {
      const a = (r / 7) * Math.PI * 2;
      const mg = new THREE.Group();
      mg.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 5.2, 1.2), runeStoneMat), new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.8, 1.26), runeStripMat));
      mg.position.set(Math.cos(a) * 11.5, 4.5 + (r % 2) * 1.4, Math.sin(a) * 11.5); mg.rotation.y = -a;
      spireGrp.add(mg);
      floatingRunes.push({ mesh: mg, baseY: mg.position.y, phase: r * 0.9 });
    }
    if (W3D && W3D.makeLabelSprite) {
      const spLbl = W3D.makeLabelSprite("THE MYSTERIOUS CENTER SPIRE", "rgba(18, 12, 48, 0.90)", "#5eead4");
      spLbl.scale.set(9.5, 1.5, 1); spLbl.position.y = 21.5; spireGrp.add(spLbl);
    }
    parentGroup.add(spireGrp);
    circles.push({ x: spireX, z: spireZ, r: 6.2, topY: 18 });

    // 7) COLOSSAL GIANT FRUITS GROVE
    const giantFruits = buildGiantFruitsGrove(parentGroup, circles);

    // 8) SUNKEN TICKING POCKET WATCH & GIANT TEACUP
    const watchX = 16, watchZ = -10;
    const watchGrp = new THREE.Group(); watchGrp.position.set(watchX, 0.15, watchZ); watchGrp.rotation.x = -0.10; watchGrp.rotation.z = 0.06;
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const wCase = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 1.1, 28), brassMat);
    const wDial = new THREE.Mesh(new THREE.CircleGeometry(5.1, 28), new THREE.MeshBasicMaterial({ map: makeClockDialTexture() })); wDial.rotation.x = -Math.PI / 2; wDial.position.y = 0.57;
    const hourHand = new THREE.Group(); hourHand.position.y = 0.62; const hhM = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 2.5), new THREE.MeshBasicMaterial({ color: 0x0f172a })); hhM.position.z = -1.1; hourHand.add(hhM);
    const minHand  = new THREE.Group(); minHand.position.y = 0.65;  const mhM = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 3.8), new THREE.MeshBasicMaterial({ color: 0x1e293b })); mhM.position.z = -1.7; minHand.add(mhM);
    const secHand  = new THREE.Group(); secHand.position.y = 0.68;  const shM = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 4.3), new THREE.MeshBasicMaterial({ color: 0xef4444 })); shM.position.z = -1.9; secHand.add(shM);
    const wCrown   = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.22, 8, 16), brassMat); wCrown.position.set(0, 0.2, -6.4);
    watchGrp.add(wCase, wDial, hourHand, minHand, secHand, wCrown); parentGroup.add(watchGrp);
    surfaces.push({ minX: watchX - 5.2, maxX: watchX + 5.2, minZ: watchZ - 5.2, maxZ: watchZ + 5.2, y: 0.72 });

    const cupX = -19, cupZ = 4;
    const cupGrp = new THREE.Group(); cupGrp.position.set(cupX, 3.2, cupZ); cupGrp.rotation.z = 1.28; cupGrp.rotation.y = 0.5;
    const porcMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.12 });
    const cupBody = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 2.6, 5.2, 18, 1, true), porcMat); cupBody.material.side = THREE.DoubleSide;
    const cupBot  = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), porcMat); cupBot.rotation.x = Math.PI / 2; cupBot.position.y = -2.6;
    const cupGold = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.18, 8, 20), brassMat); cupGold.rotation.x = Math.PI / 2; cupGold.position.y = 2.6;
    const cupHand = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.26, 8, 14, Math.PI), porcMat); cupHand.position.set(3.6, 0.2, 0); cupHand.rotation.z = -Math.PI / 2;
    cupGrp.add(cupBody, cupBot, cupGold, cupHand); parentGroup.add(cupGrp);
    circles.push({ x: cupX, z: cupZ, r: 3.4, topY: 6.5 });

    // =========================================================================
    // === 10 BRAND-NEW v38.0 MAGICAL & MYSTERIOUS WONDERS! ===
    // =========================================================================

    // NEW WONDER #1: FLOATING CRYSTAL SKY-ISLANDS + WALKABLE RAINBOW LIGHT BRIDGE!
    const skyIslands = [];
    const islSpecs = [
      { x: 0, y: 9.5, z: 24, r: 6.2, col: 0x10b981 },
      { x: 16, y: 14.5, z: 28, r: 4.8, col: 0x38bdf8 },
      { x: -16, y: 13.5, z: 26, r: 4.6, col: 0xc084fc }
    ];
    islSpecs.forEach((is, idx) => {
      const ig = new THREE.Group(); ig.position.set(is.x, is.y, is.z);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(is.r, is.r * 0.85, 1.1, 14), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85, envMapIntensity: 0.10 }));
      const rock = new THREE.Mesh(new THREE.ConeGeometry(is.r * 0.85, is.r * 1.35, 10), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 }));
      rock.rotation.x = Math.PI; rock.position.y = -is.r * 0.68 - 0.5;
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshBasicMaterial({ color: is.col }));
      cry.position.y = 2.0;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(is.r + 0.4, 0.12, 6, 22), new THREE.MeshBasicMaterial({ color: is.col }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.55;
      ig.add(top, rock, cry, ring);
      parentGroup.add(ig);
      skyIslands.push({ group: ig, cry, baseY: is.y, phase: idx * 2.1, x: is.x, z: is.z, r: is.r });
      // Walkable sky-island top surface!
      surfaces.push({ minX: is.x - is.r + 0.4, maxX: is.x + is.r - 0.4, minZ: is.z - is.r + 0.4, maxZ: is.z + is.r - 0.4, y: is.y + 0.55 });
    });
    // Shimmering Walkable Rainbow Light Bridge climbing smoothly from (0, 0, 8) up to Sky-Island #1 (0, 10.0, 20)!
    const rainbowBridge = { x: 0, minX: -1.8, maxX: 1.8, zStart: 8.5, zEnd: 20.0, yStart: 0.1, yEnd: 10.05 };
    const rbCols = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7];
    const rbLen = Math.hypot(rainbowBridge.zEnd - rainbowBridge.zStart, rainbowBridge.yEnd - rainbowBridge.yStart);
    const rbPitch = Math.atan2(rainbowBridge.yEnd - rainbowBridge.yStart, rainbowBridge.zEnd - rainbowBridge.zStart);
    const rbGrp = new THREE.Group();
    rbGrp.position.set(0, (rainbowBridge.yStart + rainbowBridge.yEnd) / 2, (rainbowBridge.zStart + rainbowBridge.zEnd) / 2);
    rbGrp.rotation.x = -rbPitch;
    rbCols.forEach((rc, ri) => {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.14, rbLen),
        new THREE.MeshBasicMaterial({ color: rc, transparent: true, opacity: 0.78 })
      );
      strip.position.x = -1.4 + ri * 0.56;
      rbGrp.add(strip);
    });
    parentGroup.add(rbGrp);

    // NEW WONDER #2: 7 MUSICAL SINGING GLOW-MUSHROOMS (PLAYABLE PENTATONIC XYLOPHONE GLADE!)
    const musicalMushrooms = [];
    const musNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66]; // C5 D5 E5 G5 A5 C6 D6
    const musCols  = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0x818cf8, 0xe879f9];
    for (let m = 0; m < 7; m++) {
      const a = -0.9 + (m / 6) * 1.8;
      const mx = -8.5 + Math.cos(a) * 4.5, mz = 1.5 + Math.sin(a) * 5.2;
      const mh = 0.95 + m * 0.16;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, mh, 8), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      st.position.set(mx, mh / 2, mz);
      const capMat = new THREE.MeshStandardMaterial({ color: musCols[m], emissive: musCols[m], emissiveIntensity: 0.45, roughness: 0.25 });
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
      cap.position.set(mx, mh, mz);
      parentGroup.add(st, cap);
      musicalMushrooms.push({ x: mx, z: mz, freq: musNotes[m], cap, capMat, cd: 0, noteName: ["DO", "RE", "MI", "SOL", "LA", "DO+", "RE+"][m] });
    }

    // NEW WONDER #3: GIANT MAGICAL GOLDEN HOURGLASS OF TIME (TIME-SLOW TOGGLE!)
    const hgX = -6.5, hgZ = -19.5;
    const hgGrp = new THREE.Group(); hgGrp.position.set(hgX, 0, hgZ);
    const hgBody = new THREE.Group(); hgBody.position.y = 4.6;
    const hgGlassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.38, roughness: 0.08, metalness: 0.5 });
    const hgSandMat  = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const hgTopB = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.8, 14), hgGlassMat); hgTopB.rotation.x = Math.PI; hgTopB.position.y = 1.9;
    const hgBotB = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.8, 14), hgGlassMat); hgBotB.position.y = -1.9;
    const hgSandT = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.2, 12), hgSandMat); hgSandT.rotation.x = Math.PI; hgSandT.position.y = 1.2;
    const hgSandB = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.8, 12), hgSandMat); hgSandB.position.y = -2.8;
    const hgCapT = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.55, 16), brassMat); hgCapT.position.y = 4.0;
    const hgCapB = hgCapT.clone(); hgCapB.position.y = -4.0;
    [-2.4, 2.4].forEach(px => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 8.0, 8), brassMat); col.position.set(px, 0, 0);
      hgBody.add(col);
    });
    hgBody.add(hgTopB, hgBotB, hgSandT, hgSandB, hgCapT, hgCapB);
    hgGrp.add(hgBody);
    if (W3D && W3D.makeLabelSprite) {
      const hgL = W3D.makeLabelSprite("HOURGLASS OF TIME (SLOW-MO)", "rgba(56, 34, 6, 0.90)", "#fde047");
      hgL.scale.set(5.4, 0.85, 1); hgL.position.y = 10.2; hgGrp.add(hgL);
    }
    parentGroup.add(hgGrp);
    circles.push({ x: hgX, z: hgZ, r: 3.1, topY: 9.2 });

    // NEW WONDER #4 & #5: SECRET BIOLUMINESCENT CRYSTAL CAVE + ANIMATED WATERFALL + $5,000 TREASURE CHEST!
    const caveX = -26, caveZ = -9;
    const caveGrp = new THREE.Group(); caveGrp.position.set(caveX, 0, caveZ);
    const caveRockMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92, envMapIntensity: 0.12 });
    const caveArch = new THREE.Mesh(new THREE.TorusGeometry(4.6, 1.8, 8, 16, Math.PI), caveRockMat);
    caveArch.rotation.y = Math.PI / 2; caveArch.position.set(1.5, 0.6, 0);
    const caveDome = new THREE.Mesh(new THREE.SphereGeometry(6.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), caveRockMat);
    caveDome.position.set(-2.2, 0, 0); caveDome.material.side = THREE.DoubleSide;
    // Animated Shimmering Waterfall Curtain splashing into the Dew Pond!
    const wfTex = makeWaterfallTexture();
    const wfPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 8.5), new THREE.MeshBasicMaterial({ map: wfTex, transparent: true, opacity: 0.82, side: THREE.DoubleSide }));
    wfPlane.rotation.y = Math.PI / 2; wfPlane.position.set(3.2, 4.1, -3.2);
    // Glowing Amethyst & Cyan Crystals lining the cave interior!
    const cryCols = [0xc084fc, 0x22d3ee, 0x4ade80, 0xf472b6];
    [[-3.5, 0.9, -2.5], [-4.2, 1.1, 2.2], [-1.8, 0.8, 3.6], [-4.6, 1.2, 0]].forEach((cp, ci) => {
      const cr = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.4, 6), new THREE.MeshBasicMaterial({ color: cryCols[ci] }));
      cr.position.set(cp[0], cp[1], cp[2]); cr.rotation.z = (ci % 2 === 0 ? 0.25 : -0.25);
      caveGrp.add(cr);
    });
    // HIDDEN ANCIENT FAIRY TREASURE CHEST INSIDE THE CRYSTAL CAVE (+$5,000!)
    const chestPos = { x: caveX - 2.6, z: caveZ + 0.4 };
    const chestGrp = new THREE.Group(); chestGrp.position.set(-2.6, 0, 0.4); chestGrp.rotation.y = Math.PI / 2;
    const chBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 0.75), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 })); chBase.position.y = 0.28;
    const chGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.10, 0.78), brassMat); chGoldTrim.position.y = 0.54;
    const chLidPivot = new THREE.Group(); chLidPivot.position.set(0, 0.55, -0.37);
    const chLid = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.76), new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.6 })); chLid.position.set(0, 0.13, 0.37);
    chLidPivot.add(chLid);
    const chGlow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); chGlow.position.set(0, 0.58, 0);
    chestGrp.add(chBase, chGoldTrim, chLidPivot, chGlow);
    caveGrp.add(caveArch, caveDome, wfPlane, chestGrp);
    if (W3D && W3D.makeLabelSprite) {
      const cLbl = W3D.makeLabelSprite("SECRET CRYSTAL CAVE & TREASURE", "rgba(38, 12, 62, 0.90)", "#e879f9");
      cLbl.scale.set(6.5, 1.0, 1); cLbl.position.set(-1.5, 7.8, 0); caveGrp.add(cLbl);
    }
    parentGroup.add(caveGrp);

    // NEW WONDER #6: WHISPERING ANCIENT FACE TREE (TALKING FOREST GUARDIAN!)
    const ftX = 14.5, ftZ = 18.0;
    const ftGrp = new THREE.Group(); ftGrp.position.set(ftX, 0, ftZ); ftGrp.rotation.y = -2.4;
    const ftBark = new THREE.MeshStandardMaterial({ color: 0x4c2a15, roughness: 0.92, envMapIntensity: 0.08 });
    const ftTrunk = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.8, 9.2, 12), ftBark); ftTrunk.position.y = 4.6; ftTrunk.castShadow = true;
    const ftCrown = new THREE.Mesh(new THREE.IcosahedronGeometry(5.6, 1), new THREE.MeshStandardMaterial({ color: 0x0f766e, emissive: 0x115e59, emissiveIntensity: 0.32, roughness: 0.78 })); ftCrown.position.y = 10.2;
    // Glowing Ancient Carved Eyes, Eyebrows & Speaking Mouth!
    const ftEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); ftEyeL.position.set(-0.85, 4.4, 2.05);
    const ftEyeR = ftEyeL.clone(); ftEyeR.position.x = 0.85;
    const ftBrowL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 0.4), leafRoof); ftBrowL.position.set(-0.88, 5.05, 2.15); ftBrowL.rotation.z = 0.18;
    const ftBrowR = ftBrowL.clone(); ftBrowR.position.x = 0.88; ftBrowR.rotation.z = -0.18;
    const ftMouth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.38, 0.32), new THREE.MeshBasicMaterial({ color: 0x2dd4bf })); ftMouth.position.set(0, 2.85, 2.18);
    ftGrp.add(ftTrunk, ftCrown, ftEyeL, ftEyeR, ftBrowL, ftBrowR, ftMouth);
    if (W3D && W3D.makeLabelSprite) {
      const ftL = W3D.makeLabelSprite("WHISPERING ANCIENT GUARDIAN TREE", "rgba(12, 42, 34, 0.92)", "#5eead4");
      ftL.scale.set(6.8, 1.05, 1); ftL.position.y = 16.5; ftGrp.add(ftL);
    }
    parentGroup.add(ftGrp);
    circles.push({ x: ftX, z: ftZ, r: 2.7, topY: 14 });

    // NEW WONDER #7: ENCHANTED FAIRY LANTERN MOOD CIRCLE (SWITCH 4 MAGICAL SKY ATMOSPHERES!)
    const mlX = -4.5, mlZ = 9.5;
    const mlGrp = new THREE.Group(); mlGrp.position.set(mlX, 0, mlZ);
    const mlRing = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.25, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.82 }));
    mlRing.rotation.x = -Math.PI / 2; mlRing.position.y = 0.05;
    mlGrp.add(mlRing);
    for (let l = 0; l < 6; l++) {
      const la = (l / 6) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.15, 6), logMat); post.position.set(Math.cos(la) * 2.1, 0.58, Math.sin(la) * 2.1);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 7, 7), new THREE.MeshBasicMaterial({ color: l % 2 === 0 ? 0xfef08a : 0x22d3ee }));
      bulb.position.set(Math.cos(la) * 2.1, 1.22, Math.sin(la) * 2.1);
      mlGrp.add(post, bulb);
    }
    if (W3D && W3D.makeLabelSprite) {
      const mlL = W3D.makeLabelSprite("FAIRY LANTERN CIRCLE (SKY MAGIC)", "rgba(42, 18, 56, 0.88)", "#fde047");
      mlL.scale.set(4.2, 0.65, 1); mlL.position.y = 2.2; mlGrp.add(mlL);
    }
    parentGroup.add(mlGrp);

    // NEW WONDER #8: GIANT FLOATING IRIDESCENT SOAP BUBBLES (POP & BOUNCE!)
    const giantBubbles = [];
    const bubMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.35, transparent: true, opacity: 0.36, roughness: 0.04, metalness: 0.65 });
    for (let b = 0; b < 8; b++) {
      const bm = new THREE.Mesh(new THREE.SphereGeometry(1.05 + (b % 3) * 0.35, 14, 10), bubMat);
      const ba = (b / 8) * Math.PI * 2;
      const bx = pondX + Math.cos(ba) * (3 + (b % 3) * 2.5), bz = pondZ + Math.sin(ba) * (3 + (b % 3) * 2.5);
      const by = 1.4 + b * 1.4;
      bm.position.set(bx, by, bz);
      parentGroup.add(bm);
      giantBubbles.push({ mesh: bm, x: bx, y: by, z: bz, r: 1.05 + (b % 3) * 0.35, phase: b * 1.2, respCd: 0 });
    }

    // NEW WONDER #9: ENCHANTED GIANT BUTTERFLY SWARM (8 FLUTTERING 3D BUTTERFLIES!)
    const butterflies = [];
    const bfCols = [0xf97316, 0x22d3ee, 0xe879f9, 0xfacc15, 0x4ade80, 0xf43f5e, 0x38bdf8, 0xc084fc];
    for (let bf = 0; bf < 8; bf++) {
      const bm = createButterflyMesh(bfCols[bf]);
      const ba = (bf / 8) * Math.PI * 2;
      const br = 8 + (bf % 4) * 7;
      bm.position.set(Math.cos(ba) * br, 2.2 + (bf % 3) * 1.5, Math.sin(ba) * br);
      parentGroup.add(bm);
      butterflies.push({ mesh: bm, angle: ba, r: br, baseY: 2.2 + (bf % 3) * 1.8, speed: 0.012 + (bf % 3) * 0.005, phase: bf * 1.4 });
    }

    // NEW WONDER #10: GIANT GLOWING DANDELION PUFFBALL TOWERS (RELEASE DRIFTING PARACHUTE SEEDS!)
    const dandelions = [];
    const dandCoords = [[-11, 20], [18, 22], [22, -4], [-22, -2]];
    const puffMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xbae6fd, emissiveIntensity: 0.35, transparent: true, opacity: 0.78, roughness: 0.7 });
    dandCoords.forEach(dc => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 10.5, 8), leafRoof); st.position.set(dc[0], 5.25, dc[1]);
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(2.8, 1), puffMat); puff.position.set(dc[0], 11.2, dc[1]);
      parentGroup.add(st, puff);
      circles.push({ x: dc[0], z: dc[1], r: 0.55, topY: 11.5 });
      dandelions.push({ x: dc[0], z: dc[1], puff, cd: 0 });
    });

    // 9) ANTI-GRAVITY ZERO-G LEVITATION ZONES & BOUNCY TRAMPOLINE MUSHROOMS
    const zeroGRings = [];
    [{ x: -7.5, z: -16.5, r: 3.2 }, { x: 18.0, z: 2.5, r: 3.2 }, { x: -16.0, z: 24.0, r: 3.4 }].forEach(zg => {
      const r1 = new THREE.Mesh(new THREE.RingGeometry(zg.r - 0.35, zg.r, 24), new THREE.MeshBasicMaterial({ color: 0xc084fc, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
      r1.rotation.x = -Math.PI / 2; r1.position.set(zg.x, 0.08, zg.z);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(zg.r * 0.85, zg.r * 0.85, 11, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.14, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      col.position.set(zg.x, 5.5, zg.z);
      parentGroup.add(r1, col);
      zeroGRings.push({ ...zg, ring: r1, col });
    });

    const bounceShrooms = [
      { x: 10.5, z: 12.5, r: 2.6, y: 1.6 },
      { x: -9.5, z: 10.5, r: 2.6, y: 1.6 },
      { x: 11.5, z: -20.0, r: 2.8, y: 1.8 },
      { x: -12.0, z: -26.0, r: 2.8, y: 1.8 }
    ];
    const bCapMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xdb2777, emissiveIntensity: 0.65, roughness: 0.25 });
    const bStemMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.7 });
    bounceShrooms.forEach(bs => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, bs.y, 10), bStemMat); st.position.set(bs.x, bs.y / 2, bs.z);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(bs.r, bs.r * 0.85, 0.55, 16), bCapMat); cap.position.set(bs.x, bs.y + 0.15, bs.z);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(bs.r * 0.92, 0.12, 8, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      ring.rotation.x = Math.PI / 2; ring.position.set(bs.x, bs.y + 0.42, bs.z);
      parentGroup.add(st, cap, ring);
      bs.capMesh = cap;
    });

    // 10) LINKED SECRET MIRROR PORTALS, HEALING WELL & SPIDERWEB ARCH
    const mirrorPortals = [
      { id: "A", name: "Fruit Grove Mirror Portal", x: -20, z: 12, targetX: 22, targetZ: -12 },
      { id: "B", name: "Golden Apple Mirror Portal", x: 22, z: -12, targetX: -20, targetZ: 12 }
    ];
    mirrorPortals.forEach(mp => {
      const mg = new THREE.Group(); mg.position.set(mp.x, 0, mp.z);
      const frame = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.16, 8, 20), brassMat); frame.position.y = 1.15;
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.96, 18), new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.68, side: THREE.DoubleSide })); glass.position.y = 1.15;
      mg.add(frame, glass);
      if (W3D && W3D.makeLabelSprite) {
        const ml = W3D.makeLabelSprite("SECRET FAIRY MIRROR (WARP)", "rgba(58, 12, 72, 0.88)", "#f0abfc");
        ml.scale.set(3.4, 0.55, 1); ml.position.y = 2.65; mg.add(ml);
      }
      parentGroup.add(mg);
      mp.glass = glass;
    });

    const wellPos = { x: 1.5, z: 12.5 };
    const wellRim = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.35, 8, 18), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
    wellRim.rotation.x = Math.PI / 2; wellRim.position.set(wellPos.x, 0.35, wellPos.z);
    const wellPool = new THREE.Mesh(new THREE.CircleGeometry(1.45, 18), new THREE.MeshBasicMaterial({ color: 0x2dd4bf }));
    wellPool.rotation.x = -Math.PI / 2; wellPool.position.set(wellPos.x, 0.38, wellPos.z);
    parentGroup.add(wellRim, wellPool);

    const webGrp = new THREE.Group(); webGrp.position.set(-4, 0, -14);
    const webMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.45 });
    for (let r = 1; r <= 4; r++) {
      const wr = new THREE.Mesh(new THREE.TorusGeometry(r * 1.45, 0.04, 6, 12, Math.PI), webMat); wr.position.y = 0.2; webGrp.add(wr);
    }
    for (let s = 0; s <= 6; s++) {
      const a = (s / 6) * Math.PI;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 6.2, 4), webMat);
      spoke.position.set(Math.cos(a) * 3.1, Math.sin(a) * 3.1, 0); spoke.rotation.z = a - Math.PI / 2;
      webGrp.add(spoke);
    }
    parentGroup.add(webGrp);

    // 11) 6 COLLECTIBLE MYSTERY RELICS (+$2,000 EACH)
    const relicSpots = [
      { x: -21, z: 21, title: "Strawberry Dew Crystal", lore: "A glowing drop of Giant Strawberry Nectar!" },
      { x: 26, z: 11, title: "Emerald Melon Shard", lore: "Radiates ancient Miniature Jungle energy!" },
      { x: 16, z: -15, title: "Timeless Watch Gear", lore: "A golden gear from the Sunken Pocket Watch!" },
      { x: 0, z: -19, title: "Obelisk Rune Core", lore: "Hums with the voice of the Mysterious Center!" },
      { x: -24, z: -18, title: "Mango Sun Pearl", lore: "Warm golden light of the Tiny Forest!" },
      { x: 0, z: 24, y: 10.7, title: "Sky-Island Star Gem", lore: "Shining starlight atop the Rainbow Sky-Island!" }
    ];
    const mysteryRelics = [];
    const relicGeo = new THREE.OctahedronGeometry(0.45, 0);
    const relicMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    relicSpots.forEach((rs, idx) => {
      const ry = rs.y || 0.72;
      const rg = new THREE.Group(); rg.position.set(rs.x, ry, rs.z);
      const gem = new THREE.Mesh(relicGeo, relicMat);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 16), new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide }));
      halo.rotation.x = -Math.PI / 2; halo.position.y = -0.60;
      rg.add(gem, halo); parentGroup.add(rg);
      mysteryRelics.push({ ...rs, y: ry, id: "relic_" + idx, found: false, group: rg, gem });
    });

    // 12) PHANTOM WISPS, SHOOTING STARS & PEACEFUL GENTLE GIANTS
    const wisps = [];
    const wispCols = [0x22d3ee, 0xf472b6, 0xfacc15, 0x4ade80, 0xc084fc, 0x38bdf8];
    for (let w = 0; w < 6; w++) {
      const a = (w / 6) * Math.PI * 2;
      const wx = Math.cos(a) * (14 + w * 4), wz = Math.sin(a) * (14 + w * 4);
      const wm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), new THREE.MeshBasicMaterial({ color: wispCols[w] }));
      wm.position.set(wx, 1.4, wz); parentGroup.add(wm);
      wisps.push({ x: wx, y: 1.4, z: wz, phase: w * 1.5, mesh: wm });
    }

    const shootingStars = [];
    const ssGeo = new THREE.CylinderGeometry(0.05, 0.16, 4.5, 6); ssGeo.rotateZ(Math.PI / 4);
    const ssMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 });
    for (let s = 0; s < 5; s++) {
      const sm = new THREE.Mesh(ssGeo, ssMat);
      sm.position.set((Math.random() - 0.5) * 140, 35 + Math.random() * 45, (Math.random() - 0.5) * 140);
      parentGroup.add(sm);
      shootingStars.push({ mesh: sm, vx: 0.45 + Math.random() * 0.3, vy: -0.35 - Math.random() * 0.2, vz: (Math.random() - 0.5) * 0.4 });
    }

    const gentleGiants = [];
    const golemMesh = createMossGolemTitanMesh(); golemMesh.position.set(-42, 0, -12); parentGroup.add(golemMesh);
    gentleGiants.push({ type: "golem", name: "Ancient Moss Golem Titan", mesh: golemMesh, orbitR: 48, angle: 2.8, speed: 0.0022, phase: 0 });
    const stagMesh = createSpiritStagGiantMesh(); stagMesh.position.set(40, 0, -28); parentGroup.add(stagMesh);
    gentleGiants.push({ type: "stag", name: "Crystal-Antler Spirit Stag", mesh: stagMesh, orbitR: 50, angle: 0.6, speed: -0.0028, phase: 1.4 });
    [[0x22d3ee, 28, 22, 0.5], [0xc084fc, 38, 26, 2.6], [0xf472b6, 52, 24, 4.7]].forEach((jf, idx) => {
      const jm = createSkyJellyfishMesh(jf[0]); jm.position.set(Math.cos(jf[3]) * jf[1], jf[2], Math.sin(jf[3]) * jf[1]); parentGroup.add(jm);
      gentleGiants.push({ type: "jelly", name: "Sky-Jellyfish Leviathan", mesh: jm, orbitR: jf[1], baseY: jf[2], angle: jf[3], speed: 0.0024 * (idx % 2 === 0 ? 1 : -1), phase: idx * 2.1 });
    });

    // 13) COLOSSAL GIANT GRASS BLADES & GLOWING MUSHROOMS & FIREFLY SPORES
    const bladeGeo = new THREE.PlaneGeometry(1.15, 14.5, 1, 5);
    const bp = bladeGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i), by = bp.getY(i) + 7.25, t = by / 14.5;
      bp.setXYZ(i, bx * (1.0 - t * 0.92), by, t * t * 3.8);
    }
    bladeGeo.computeVertexNormals();
    const giantGrassMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78, envMapIntensity: 0.08, side: THREE.DoubleSide });
    const dummy = new THREE.Object3D();
    const grassMats = [];
    for (let i = 0; i < 220; i++) {
      const ang = (i * 2.39996) + (i % 7) * 0.1;
      const r = 12 + Math.sqrt(i / 220) * (worldRadius - 16);
      const gx = Math.cos(ang) * r, gz = Math.sin(ang) * r;
      if (Math.hypot(gx - hutX, gz - hutZ) < 6.0 || Math.hypot(gx - pondX, gz - pondZ) < pondR + 1.5 || Math.hypot(gx - spireX, gz - spireZ) < 13.5 || Math.hypot(gx - caveX, gz - caveZ) < 8.5) continue;
      if (Math.abs(gx) < 3.5 && gz > 6 && gz < 26) continue; // Keep Rainbow Bridge clear!
      dummy.position.set(gx, 0, gz); dummy.rotation.set((i % 3) * 0.05, ang + i, 0);
      const sc = 0.65 + (i % 5) * 0.28; dummy.scale.set(sc, sc * (0.8 + (i % 4) * 0.22), sc); dummy.updateMatrix();
      grassMats.push(dummy.matrix.clone());
    }
    if (grassMats.length && typeof THREE.InstancedMesh !== "undefined") {
      const gInst = new THREE.InstancedMesh(bladeGeo, giantGrassMat, grassMats.length);
      for (let i = 0; i < grassMats.length; i++) gInst.setMatrixAt(i, grassMats[i]);
      gInst.instanceMatrix.needsUpdate = true; parentGroup.add(gInst);
    }

    const mushStyles = [
      { cap: "#06b6d4", spot: "#e0f2fe", glow: 0x0891b2 },
      { cap: "#ec4899", spot: "#fce7f3", glow: 0xbe185d },
      { cap: "#8b5cf6", spot: "#ede9fe", glow: 0x6d28d9 },
      { cap: "#f59e0b", spot: "#fef3c7", glow: 0xb45309 }
    ];
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85, envMapIntensity: 0.10 });
    const mushCapMats = mushStyles.map(ms => new THREE.MeshStandardMaterial({
      map: makeMushroomCapTexture(ms.cap, ms.spot), emissive: new THREE.Color(ms.glow), emissiveIntensity: 0.42, roughness: 0.45, envMapIntensity: 0.22
    }));
    [[14.5, 25.0, 1.8], [-34.0, -4.0, 2.2], [34.0, -6.0, 2.1], [-12.0, 38.0, 1.9], [36.0, 24.0, 2.3], [-38.0, -28.0, 2.5], [44.0, 4.0, 2.0], [-30.0, 34.0, 2.2], [44.0, -34.0, 2.6]].forEach((mc, idx) => {
      const sc = mc[2], stemH = 3.2 * sc;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * sc, 0.72 * sc, stemH, 10), stemMat); st.position.set(mc[0], stemH / 2, mc[1]); st.castShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.1 * sc, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mushCapMats[idx % mushCapMats.length]); cap.position.set(mc[0], stemH - 0.1 * sc, mc[1]);
      parentGroup.add(st, cap);
      circles.push({ x: mc[0], z: mc[1], r: 0.75 * sc, topY: stemH + 1.5 });
    });

    const spPos = [];
    for (let i = 0; i < 360; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 98;
      spPos.push(Math.cos(a) * r, 0.4 + Math.random() * 16, Math.sin(a) * r);
    }
    const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute("position", new THREE.Float32BufferAttribute(spPos, 3));
    const spores = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0x6ee7b7, size: 0.36, transparent: true, opacity: 0.88 }));
    parentGroup.add(spores);


    // =========================================================================
    // === v39.0 11 MIND-BLOWING SURREAL "ULTA-PULTA" WONDERS + VOLUMETRIC GLARE! ===
    // =========================================================================

    // GLARE & VOLUMETRIC GOD-RAYS: Slanted Translucent Light Shafts + Additive Bloom Halos!
    const godRays = [];
    const rayGeo = new THREE.ConeGeometry(4.5, 46, 10, 1, true);
    [
      [0, -26, 0x2dd4bf, 0.14], [-24, 18, 0xfef08a, 0.11], [28, -18, 0xfacc15, 0.12],
      [-52, 28, 0x38bdf8, 0.14], [48, -42, 0xe879f9, 0.12], [0, 44, 0x4ade80, 0.13], [64, 4, 0xc084fc, 0.11]
    ].forEach((gr, gi) => {
      const rMat = new THREE.MeshBasicMaterial({
        color: gr[2], transparent: true, opacity: gr[3],
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false
      });
      const rMesh = new THREE.Mesh(rayGeo, rMat);
      rMesh.position.set(gr[0], 22, gr[1]);
      rMesh.rotation.set(0.16, gi * 0.8, -0.14);
      parentGroup.add(rMesh);
      godRays.push({ mesh: rMesh, mat: rMat, baseOp: gr[3], phase: gi * 1.1 });
    });

    // Additive Bioluminescent Glare Sprites on Hero Crystals, Spire, Cave & Fruits!
    if (SHD.createGlowSprite) {
      [
        [spireX, 11.5, spireZ, 0x22d3ee, 22, 0.62],
        [spireX, 11.5, spireZ, 0xc084fc, 13, 0.55],
        [hutX + 0.75, 1.65, hutZ + 1.65, 0xfef08a, 4.2, 0.65],
        [retPos.x, 1.1, retPos.z, 0x22d3ee, 5.2, 0.62],
        [wellPos.x, 0.8, wellPos.z, 0x2dd4bf, 5.5, 0.52],
        [caveX + 1.2, 3.8, caveZ, 0xe879f9, 14, 0.45],
        [28, 6.2, -18, 0xfacc15, 15, 0.42],
        [-24, 6.8, 18, 0xf43f5e, 14, 0.36]
      ].forEach(gl => {
        const sp = SHD.createGlowSprite(gl[3], gl[4], gl[5]);
        sp.position.set(gl[0], gl[1], gl[2]);
        parentGroup.add(sp);
      });
    }

    // SURREAL WONDER #1: UPSIDE-DOWN FLOATING SKY-FOREST ("ഉൽടാ പുൾടാ ആകാശക്കാട്"!)
    // Giant glowing trees & neon mushrooms hanging completely UPSIDE-DOWN from mossy sky rocks!
    const upsideDownForest = [];
    const udBarkMat = new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.90 });
    const udLeafMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x065f46, emissiveIntensity: 0.45, roughness: 0.65 });
    const udMushMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.65, roughness: 0.35 });
    const udRockMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.90 });
    [
      [-34, 24, -4, 1.15], [36, 26, 26, 1.25], [-18, 28, -56, 1.3], [58, 24, -22, 1.1], [-64, 25, -36, 1.2]
    ].forEach((ud, ui) => {
      const ug = new THREE.Group(); ug.position.set(ud[0], ud[1], ud[2]);
      const sc = ud[3];
      // Floating mossy sky-earth island flipped upside down!
      const slab = new THREE.Mesh(new THREE.CylinderGeometry(5.2 * sc, 3.2 * sc, 2.2 * sc, 10), udRockMat);
      const mossBot = new THREE.Mesh(new THREE.CylinderGeometry(5.4 * sc, 5.1 * sc, 0.65 * sc, 10), udLeafMat); mossBot.position.y = -1.1 * sc;
      // Roots sticking UPWARD into the sky!
      for (let rt = 0; rt < 4; rt++) {
        const ra = (rt / 4) * Math.PI * 2;
        const rM = new THREE.Mesh(new THREE.ConeGeometry(0.45 * sc, 3.4 * sc, 6), udBarkMat);
        rM.position.set(Math.cos(ra) * 1.6 * sc, 2.2 * sc, Math.sin(ra) * 1.6 * sc);
        rM.rotation.set(Math.sin(ra) * 0.45, 0, -Math.cos(ra) * 0.45);
        ug.add(rM);
      }
      // Giant Tree hanging straight DOWNWARD from the underside of the floating rock!
      const trk = new THREE.Mesh(new THREE.CylinderGeometry(0.85 * sc, 0.45 * sc, 6.2 * sc, 8), udBarkMat); trk.position.y = -4.2 * sc;
      const crw = new THREE.Mesh(new THREE.IcosahedronGeometry(3.8 * sc, 1), udLeafMat); crw.position.y = -8.4 * sc;
      // 2 Upside-Down Hanging Neon Mushrooms!
      [-2.8 * sc, 2.8 * sc].forEach(mx => {
        const ms = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * sc, 0.34 * sc, 2.2 * sc, 7), new THREE.MeshStandardMaterial({ color: 0xfef3c7 })); ms.position.set(mx, -2.2 * sc, 1.0 * sc);
        const mc = new THREE.Mesh(new THREE.SphereGeometry(1.15 * sc, 10, 7, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), udMushMat); mc.position.set(mx, -3.2 * sc, 1.0 * sc);
        ug.add(ms, mc);
      });
      if (SHD.createGlowSprite) {
        const gSp = SHD.createGlowSprite(ui % 2 === 0 ? 0x2dd4bf : 0xe879f9, 13 * sc, 0.38);
        gSp.position.y = -6.5 * sc; ug.add(gSp);
      }
      ug.add(slab, mossBot, trk, crw);
      parentGroup.add(ug);
      upsideDownForest.push({ group: ug, baseY: ud[1], phase: ui * 1.3 });
    });

    // SURREAL WONDER #2: FLOATING UPSIDE-DOWN MINI HOUSE & ORBITING FURNITURE ("തലകീഴായി പറക്കുന്ന വീട്")!
    const udHouseX = 42, udHouseZ = 38;
    const udHouseGrp = new THREE.Group(); udHouseGrp.position.set(udHouseX, 13.5, udHouseZ);
    const houseBody = new THREE.Group();
    houseBody.rotation.z = Math.PI + 0.14; // Completely UPSIDE-DOWN with dreamy tilt!
    const hWallM = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 });
    const hRoofM = new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0x881337, emissiveIntensity: 0.35, roughness: 0.4 });
    const hWinM  = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const hBox = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.4, 5.2), hWallM);
    const hRf  = new THREE.Mesh(new THREE.ConeGeometry(4.8, 3.6, 4), hRoofM); hRf.position.y = 3.9; hRf.rotation.y = Math.PI / 4;
    const hChim = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.2, 0.9), udRockMat); hChim.position.set(1.6, 4.2, 0.8);
    [-1.5, 1.5].forEach(wx => {
      const wn = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 5.32), hWinM); wn.position.set(wx, 0.4, 0); houseBody.add(wn);
    });
    const hDr = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 5.32), new THREE.MeshStandardMaterial({ color: 0x78350f })); hDr.position.set(0, -1.1, 0);
    houseBody.add(hBox, hRf, hChim, hDr);
    udHouseGrp.add(houseBody);

    // Orbiting Surreal Furniture (Glowing Chairs, Golden Frame & Giant Floating Key) circling the upside-down house!
    const orbitFurniture = new THREE.Group();
    for (let f = 0; f < 6; f++) {
      const fa = (f / 6) * Math.PI * 2;
      const fg = new THREE.Group();
      if (f % 2 === 0) {
        // Surreal floating chair
        const seat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 1.4), brassMat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 0.25), brassMat); back.position.set(0, 0.8, -0.6);
        fg.add(seat, back);
      } else {
        // Floating glowing picture frame
        const fr = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.16, 6, 4), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
        fg.add(fr);
      }
      fg.position.set(Math.cos(fa) * 8.2, Math.sin(fa * 2) * 2.2, Math.sin(fa) * 8.2);
      fg.rotation.set(f * 0.7, fa, f * 0.5);
      orbitFurniture.add(fg);
    }
    udHouseGrp.add(orbitFurniture);
    if (W3D && W3D.makeLabelSprite) {
      const uhL = W3D.makeLabelSprite("UPSIDE-DOWN FLOATING HOUSE", "rgba(72, 12, 38, 0.90)", "#fbcfe8");
      uhL.scale.set(7.5, 1.15, 1); uhL.position.y = 7.8; udHouseGrp.add(uhL);
    }
    parentGroup.add(udHouseGrp);

    // SURREAL WONDER #3: UPWARD-FLOWING REVERSE-GRAVITY WATERFALL ("മുകളിലേക്ക് ഒഴുകുന്ന വെള്ളച്ചാട്ടം"!)
    const rwfX = -52, rwfZ = 28;
    const rwfGrp = new THREE.Group(); rwfGrp.position.set(rwfX, 0, rwfZ);
    const rwfPool = new THREE.Mesh(new THREE.CircleGeometry(6.8, 24), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 }));
    rwfPool.rotation.x = -Math.PI / 2; rwfPool.position.y = 0.06;
    const rwfTex = makeWaterfallTexture();
    const rwfCol = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 3.2, 22, 14, 1, true),
      new THREE.MeshBasicMaterial({ map: rwfTex, color: 0x67e8f9, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    rwfCol.position.y = 11.0;
    // Floating Cloud Island at the top catching the upward river!
    const rwfTopIsl = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 4.5, 1.6, 16), new THREE.MeshStandardMaterial({ color: 0x0d9488, emissive: 0x065f46, emissiveIntensity: 0.4 }));
    rwfTopIsl.position.y = 22.2;
    const rwfRing = new THREE.Mesh(new THREE.TorusGeometry(6.9, 0.22, 8, 24), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    rwfRing.rotation.x = Math.PI / 2; rwfRing.position.y = 23.0;
    rwfGrp.add(rwfPool, rwfCol, rwfTopIsl, rwfRing);
    if (SHD.createGlowSprite) {
      const rSp = SHD.createGlowSprite(0x22d3ee, 18, 0.55); rSp.position.y = 11; rwfGrp.add(rSp);
    }
    if (W3D && W3D.makeLabelSprite) {
      const rwl = W3D.makeLabelSprite("REVERSE-GRAVITY UPWARD WATERFALL", "rgba(6, 44, 62, 0.92)", "#67e8f9");
      rwl.scale.set(8.2, 1.2, 1); rwl.position.y = 26.5; rwfGrp.add(rwl);
    }
    parentGroup.add(rwfGrp);
    surfaces.push({ minX: rwfX - 6.2, maxX: rwfX + 6.2, minZ: rwfZ - 6.2, maxZ: rwfZ + 6.2, y: 23.05 });

    // SURREAL WONDER #4: IMPOSSIBLE FLOATING ESCHER SPIRAL STAIRCASE TO SKY-GAZEBO!
    const esX = 48, esZ = -42;
    const esGrp = new THREE.Group(); esGrp.position.set(esX, 0, esZ);
    const stairMarble = new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0x38bdf8, emissiveIntensity: 0.22, roughness: 0.22, metalness: 0.35 });
    const stairSteps = 34;
    const escherStair = { cx: esX, cz: esZ, r: 7.2, maxH: 19.5, turns: 1.5 };
    for (let st = 0; st < stairSteps; st++) {
      const t = st / (stairSteps - 1);
      const a = t * escherStair.turns * Math.PI * 2;
      const sy = 0.4 + t * escherStair.maxH;
      const stepM = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 1.6), stairMarble);
      stepM.position.set(Math.sin(a) * escherStair.r, sy, Math.cos(a) * escherStair.r);
      stepM.rotation.y = a;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 0.14), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      trim.position.set(Math.sin(a) * escherStair.r, sy + 0.20, Math.cos(a) * escherStair.r); trim.rotation.y = a;
      esGrp.add(stepM, trim);
    }
    // Floating Golden Sky-Gazebo Platform at top (y = 20.0)!
    const gazDeck = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 6.2, 0.9, 18), stairMarble); gazDeck.position.y = 19.8;
    const gazDome = new THREE.Mesh(new THREE.SphereGeometry(5.6, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.48), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.18, wireframe: true }));
    gazDome.position.y = 24.4;
    for (let gp = 0; gp < 6; gp++) {
      const ga = (gp / 6) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.8, 8), brassMat);
      col.position.set(Math.cos(ga) * 5.2, 22.4, Math.sin(ga) * 5.2); esGrp.add(col);
    }
    esGrp.add(gazDeck, gazDome);
    if (W3D && W3D.makeLabelSprite) {
      const esL = W3D.makeLabelSprite("IMPOSSIBLE FLOATING SKY STAIRCASE", "rgba(38, 18, 62, 0.92)", "#fde047");
      esL.scale.set(8.2, 1.2, 1); esL.position.y = 29.5; esGrp.add(esL);
    }
    parentGroup.add(esGrp);
    surfaces.push({ minX: esX - 6.8, maxX: esX + 6.8, minZ: esZ - 6.8, maxZ: esZ + 6.8, y: 20.3 });

    // SURREAL WONDER #5: GIANT ROTATING COSMIC RUBIK'S MAGIC CUBE (INTERACTIVE REALITY SCRAMBLE!)
    const rbX = -46, rbZ = -48;
    const rubikRoot = new THREE.Group(); rubikRoot.position.set(rbX, 0, rbZ);
    const rubikPivot = new THREE.Group(); rubikPivot.position.y = 14.5;
    const rubikLayers = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
    const rubCols = [0xef4444, 0x3b82f6, 0x22c55e, 0xfacc15, 0xf97316, 0xe879f9];
    const cubieGeo = new THREE.BoxGeometry(2.65, 2.65, 2.65);
    for (let ly = -1; ly <= 1; ly++) {
      for (let lx = -1; lx <= 1; lx++) {
        for (let lz = -1; lz <= 1; lz++) {
          if (lx === 0 && ly === 0 && lz === 0) continue;
          const cCol = rubCols[Math.abs(lx * 3 + ly * 5 + lz * 7) % rubCols.length];
          const cm = new THREE.Mesh(cubieGeo, new THREE.MeshStandardMaterial({
            color: cCol, emissive: cCol, emissiveIntensity: 0.32, roughness: 0.18, metalness: 0.45
          }));
          cm.position.set(lx * 2.95, ly * 2.95, lz * 2.95);
          rubikLayers[ly + 1].add(cm);
        }
      }
      rubikPivot.add(rubikLayers[ly + 1]);
    }
    const rubAltar = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 0.9, 12), new THREE.MeshStandardMaterial({ color: 0x1e1b4b, emissive: 0x6d28d9, emissiveIntensity: 0.45 }));
    rubAltar.position.y = 0.45;
    const rubRing = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.2, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
    rubRing.rotation.x = -Math.PI / 2; rubRing.position.y = 0.08;
    if (SHD.createGlowSprite) { const rg = SHD.createGlowSprite(0xe879f9, 24, 0.48); rg.position.y = 14.5; rubikRoot.add(rg); }
    rubikRoot.add(rubAltar, rubRing, rubikPivot);
    if (W3D && W3D.makeLabelSprite) {
      const rbl = W3D.makeLabelSprite("GIANT COSMIC MAGIC CUBE (TAP ACT!)", "rgba(56, 12, 68, 0.92)", "#facc15");
      rbl.scale.set(8.5, 1.25, 1); rbl.position.y = 24.5; rubikRoot.add(rbl);
    }
    parentGroup.add(rubikRoot);
    circles.push({ x: rbX, z: rbZ, r: 3.4, topY: 1.0 });

    // SURREAL WONDER #6: GIANT LIVING MAGICAL CHESSBOARD PLAZA ("മാജിക്കൽ ചെസ്സ്ബോർഡ്")!
    const chX = 64, chZ = 4;
    const chessBoard = new THREE.Mesh(
      new THREE.BoxGeometry(22, 0.55, 22),
      new THREE.MeshStandardMaterial({ map: makeChessboardTexture(), roughness: 0.22, metalness: 0.35 })
    );
    chessBoard.position.set(chX, 0.28, chZ); chessBoard.receiveShadow = true;
    parentGroup.add(chessBoard);
    surfaces.push({ minX: chX - 11, maxX: chX + 11, minZ: chZ - 11, maxZ: chZ + 11, y: 0.56 });

    const chessPieces = [];
    [
      { kind: "king",   w: true,  lx: -6.5, lz: -6.5 },
      { kind: "queen",  w: false, lx:  6.5, lz:  6.5 },
      { kind: "rook",   w: true,  lx: -6.5, lz:  6.5 },
      { kind: "knight", w: false, lx:  6.5, lz: -6.5 },
      { kind: "knight", w: true,  lx:  0.0, lz: -3.5 },
      { kind: "queen",  w: true,  lx: -3.5, lz:  2.5 }
    ].forEach((cp, ci) => {
      const pm = createChessPieceMesh(cp.kind, cp.w);
      pm.position.set(chX + cp.lx, 0.65, chZ + cp.lz);
      parentGroup.add(pm);
      chessPieces.push({
        mesh: pm, baseX: chX, baseZ: chZ,
        curX: chX + cp.lx, curZ: chZ + cp.lz,
        targetX: chX + cp.lx, targetZ: chZ + cp.lz,
        timer: 60 + ci * 45, phase: ci * 1.1
      });
    });
    if (W3D && W3D.makeLabelSprite) {
      const chl = W3D.makeLabelSprite("GIANT LIVING WIZARD'S CHESSBOARD", "rgba(15, 23, 42, 0.92)", "#e2e8f0");
      chl.scale.set(8.5, 1.2, 1); chl.position.set(chX, 8.2, chZ); parentGroup.add(chl);
    }

    // SURREAL WONDER #7: COLOSSAL CELESTIAL SKY-WHALE LEVIATHAN SWIMMING HIGH OVERHEAD!
    const skyWhaleMesh = createCelestialSkyWhaleMesh();
    skyWhaleMesh.position.set(0, 38, -75);
    parentGroup.add(skyWhaleMesh);
    const skyWhale = { mesh: skyWhaleMesh, angle: 0.2, orbitR: 82, baseY: 36, speed: 0.0026, phase: 0 };

    // SURREAL WONDER #8: GIANT COSMIC EYE / RAINBOW PRISM STARGATE RING (FLY-THROUGH SPEED BOOST!)
    const sgX = 0, sgZ = 62, sgY = 12.5;
    const sgGrp = new THREE.Group(); sgGrp.position.set(sgX, sgY, sgZ);
    const sgR1 = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.36, 10, 32), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    const sgR2 = new THREE.Mesh(new THREE.TorusGeometry(5.5, 0.28, 10, 28), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    const sgR3 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.22, 8, 24), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
    const sgCore = new THREE.Mesh(new THREE.CircleGeometry(4.0, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    sgGrp.add(sgR1, sgR2, sgR3, sgCore);
    if (SHD.createGlowSprite) { sgGrp.add(SHD.createGlowSprite(0xfacc15, 22, 0.55)); }
    if (W3D && W3D.makeLabelSprite) {
      const sgl = W3D.makeLabelSprite("COSMIC PRISM STARGATE (FLY THROUGH!)", "rgba(42, 12, 68, 0.90)", "#fde047");
      sgl.scale.set(9.0, 1.25, 1); sgl.position.y = 9.5; sgGrp.add(sgl);
    }
    parentGroup.add(sgGrp);
    const prismStargate = { x: sgX, y: sgY, z: sgZ, r1: sgR1, r2: sgR2, r3: sgR3, boostCd: 0 };

    // SURREAL WONDER #9: GIANT LUMINOUS SINGING CRYSTAL HARP (PLAYABLE BY WALKING / FLYING PAST!)
    const hpX = -66, hpZ = -6;
    const harpGrp = new THREE.Group(); harpGrp.position.set(hpX, 0, hpZ); harpGrp.rotation.y = Math.PI / 2;
    const harpBase = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.9, 1.6), brassMat); harpBase.position.y = 0.45;
    const harpPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 12.5, 10), brassMat); harpPillar.position.set(-4.8, 6.2, 0);
    const harpArch = new THREE.Mesh(new THREE.TorusGeometry(5.8, 0.38, 8, 20, Math.PI * 0.62), brassMat);
    harpArch.position.set(0.6, 8.2, 0); harpArch.rotation.z = 0.62;
    harpGrp.add(harpBase, harpPillar, harpArch);
    const harpStrings = [];
    const harpFreqs = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99, 1046.5];
    const harpCols  = [0xef4444, 0xf97316, 0xfacc15, 0x4ade80, 0x22d3ee, 0x38bdf8, 0x818cf8, 0xe879f9];
    for (let hs = 0; hs < 8; hs++) {
      const sx = -3.6 + hs * 1.05;
      const sh = 11.4 - hs * 0.72;
      const sMat = new THREE.MeshBasicMaterial({ color: harpCols[hs], transparent: true, opacity: 0.82 });
      const strM = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, sh, 6), sMat);
      strM.position.set(sx, 0.9 + sh / 2, 0);
      harpGrp.add(strM);
      harpStrings.push({ mesh: strM, mat: sMat, wx: hpX, wz: hpZ - sx, freq: harpFreqs[hs], cd: 0 });
    }
    if (W3D && W3D.makeLabelSprite) {
      const hpl = W3D.makeLabelSprite("GIANT SINGING CRYSTAL HARP", "rgba(56, 36, 8, 0.90)", "#fde047");
      hpl.scale.set(7.5, 1.1, 1); hpl.position.y = 14.2; harpGrp.add(hpl);
    }
    parentGroup.add(harpGrp);

    // SURREAL WONDER #10: ULTA-PULTA REALITY SHRINE (KALEIDOSCOPE TOPSY-TURVY WONDERLAND MODE!)
    const upX = 0, upZ = 44;
    const upGrp = new THREE.Group(); upGrp.position.set(upX, 0, upZ);
    const upBase = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.2, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0x3b0764, emissive: 0x6b21a8, emissiveIntensity: 0.55, roughness: 0.25 }));
    upBase.position.y = 0.3;
    const upPyr = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.8, 4), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xea580c, emissiveIntensity: 0.65, metalness: 0.7, roughness: 0.15 }));
    upPyr.rotation.x = Math.PI; upPyr.position.y = 4.2; // Inverted pyramid hovering on its tip!
    const upRing = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.18, 8, 28), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
    upRing.rotation.x = Math.PI / 2; upRing.position.y = 4.2;
    if (SHD.createGlowSprite) { const ug = SHD.createGlowSprite(0xe879f9, 16, 0.58); ug.position.y = 4.2; upGrp.add(ug); }
    upGrp.add(upBase, upPyr, upRing);
    if (W3D && W3D.makeLabelSprite) {
      const upl = W3D.makeLabelSprite("ULTA-PULTA REALITY SHRINE (TAP ACT!)", "rgba(74, 12, 86, 0.94)", "#f0abfc");
      upl.scale.set(8.8, 1.3, 1); upl.position.y = 8.4; upGrp.add(upl);
    }
    parentGroup.add(upGrp);
    circles.push({ x: upX, z: upZ, r: 2.2, topY: 7.0 });

    // SURREAL WONDER #11: GIANT GLOWING CRYSTAL LOLLIPOP & CANDY FOREST (OUTER GLADE!)
    const lolliCoords = [
      [52, 62, "#ec4899", "#fef08a", 11.5],
      [62, 54, "#06b6d4", "#f8fafc", 13.0],
      [44, 72, "#a855f7", "#fde047", 10.5],
      [68, 68, "#22c55e", "#f0fdf4", 12.2],
      [-58, 62, "#f97316", "#fef9c3", 12.8],
      [-68, 52, "#38bdf8", "#f0abfc", 11.0]
    ];
    const lolliPops = [];
    const stickM = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    lolliCoords.forEach((lc, li) => {
      const lg = new THREE.Group(); lg.position.set(lc[0], 0, lc[1]);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, lc[4], 10), stickM); st.position.y = lc[4] / 2;
      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(3.4, 3.4, 0.95, 22),
        new THREE.MeshStandardMaterial({ map: makeSwirlCandyTexture(lc[2], lc[3]), emissive: new THREE.Color(lc[2]), emissiveIntensity: 0.35, roughness: 0.18 })
      );
      head.rotation.x = Math.PI / 2; head.position.y = lc[4] + 2.8;
      lg.add(st, head);
      if (SHD.createGlowSprite) { const gs = SHD.createGlowSprite(new THREE.Color(lc[2]).getHex(), 11, 0.35); gs.position.y = lc[4] + 2.8; lg.add(gs); }
      parentGroup.add(lg);
      circles.push({ x: lc[0], z: lc[1], r: 0.75, topY: lc[4] + 6 });
      lolliPops.push({ head, x: lc[0], z: lc[1], col: lc[2], phase: li, cd: 0 });
    });

    // Extra Giant Glowing Mushrooms & Floating Lanterns in the Expanded 185m Outer Glade!
    [
      [78, -56, 3.0], [-82, -52, 2.8], [84, 38, 2.9], [-88, 22, 3.1], [22, -84, 3.2], [-28, 86, 3.0]
    ].forEach((mc, idx) => {
      const sc = mc[2], stemH = 3.4 * sc;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.48 * sc, 0.78 * sc, stemH, 10), stemMat); st.position.set(mc[0], stemH / 2, mc[1]);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.2 * sc, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mushCapMats[idx % mushCapMats.length]); cap.position.set(mc[0], stemH - 0.1 * sc, mc[1]);
      parentGroup.add(st, cap);
      circles.push({ x: mc[0], z: mc[1], r: 0.8 * sc, topY: stemH + 1.8 });
    });


    // =========================================================================
    // === v40.0 6 BRAND-NEW INTERACTIVE RIDES & ENJOYABLE ACTIVITIES! ===
    // =========================================================================

    // RIDE #1: ENCHANTED BIOLUMINESCENT FAIRY FERRIS WHEEL (RIDEABLE 24m SKY GONDOLAS!)
    const fwX = -46, fwZ = 72;
    const fwGrp = new THREE.Group(); fwGrp.position.set(fwX, 0, fwZ);
    const fwFrameMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.65, roughness: 0.28 });
    const fwGoldMat  = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.18 });
    // Twin A-Frame Support Towers
    [-2.4, 2.4].forEach(sz => {
      const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, 16.5, 8), fwFrameMat);
      leg1.position.set(-4.2, 7.8, sz); leg1.rotation.z = -0.26;
      const leg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, 16.5, 8), fwFrameMat);
      leg2.position.set(4.2, 7.8, sz); leg2.rotation.z = 0.26;
      fwGrp.add(leg1, leg2);
    });
    const fwHub = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 5.4, 12), fwGoldMat);
    fwHub.rotation.x = Math.PI / 2; fwHub.position.y = 14.5;
    const fwWheelPivot = new THREE.Group(); fwWheelPivot.position.set(0, 14.5, 0);
    const fwRim1 = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.34, 8, 32), new THREE.MeshBasicMaterial({ color: 0x2dd4bf })); fwRim1.position.z = 1.4;
    const fwRim2 = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.34, 8, 32), new THREE.MeshBasicMaterial({ color: 0xe879f9 })); fwRim2.position.z = -1.4;
    fwWheelPivot.add(fwRim1, fwRim2);
    const fwGondolas = [];
    const gondCols = [0x22d3ee, 0xf472b6, 0xfacc15, 0x4ade80, 0xc084fc, 0xf97316, 0x38bdf8, 0xfb7185];
    for (let g = 0; g < 8; g++) {
      const a = (g / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 23.0, 6), fwGoldMat);
      spoke.rotation.z = a; fwWheelPivot.add(spoke);
      const gond = new THREE.Group();
      gond.position.set(Math.cos(a) * 11.5, Math.sin(a) * 11.5, 0);
      const basket = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 0.85, 1.1, 10),
        new THREE.MeshStandardMaterial({ color: gondCols[g], emissive: gondCols[g], emissiveIntensity: 0.48, roughness: 0.25 })
      );
      basket.position.y = -0.9;
      const roofG = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.65, 10), fwGoldMat); roofG.position.y = 0.45;
      gond.add(basket, roofG);
      fwWheelPivot.add(gond);
      fwGondolas.push({ group: gond, baseAng: a });
    }
    const fwDeck = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.55, 6.5), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 }));
    fwDeck.position.set(0, 0.28, 3.6);
    const fwRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.8, 20), new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide }));
    fwRing.rotation.x = -Math.PI / 2; fwRing.position.set(0, 0.60, 4.8);
    if (SHD.createGlowSprite) { const gs = SHD.createGlowSprite(0x2dd4bf, 24, 0.45); gs.position.y = 14.5; fwGrp.add(gs); }
    fwGrp.add(fwHub, fwWheelPivot, fwDeck, fwRing);
    if (W3D && W3D.makeLabelSprite) {
      const fwl = W3D.makeLabelSprite("ENCHANTED FAIRY FERRIS WHEEL (RIDE!)", "rgba(12, 42, 54, 0.92)", "#5eead4");
      fwl.scale.set(9.5, 1.35, 1); fwl.position.y = 28.5; fwGrp.add(fwl);
    }
    parentGroup.add(fwGrp);
    surfaces.push({ minX: fwX - 4.4, maxX: fwX + 4.4, minZ: fwZ + 0.2, maxZ: fwZ + 7.0, y: 0.56 });
    const ferrisWheel = { x: fwX, z: fwZ, boardX: fwX, boardZ: fwZ + 4.8, wheelPivot: fwWheelPivot, gondolas: fwGondolas, angle: 0 };

    // RIDE #2: GIANT GLOWING FOREST SWING SET (RIDEABLE & PUMPABLE SWING!)
    const swX = 34, swZ = 56;
    const swGrp = new THREE.Group(); swGrp.position.set(swX, 0, swZ);
    const swVineMat = new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.88 });
    [-4.2, 4.2].forEach(px => {
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 12.2, 8), swVineMat); p1.position.set(px, 5.8, -1.5); p1.rotation.x = 0.24;
      const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 12.2, 8), swVineMat); p2.position.set(px, 5.8,  1.5); p2.rotation.x = -0.24;
      swGrp.add(p1, p2);
    });
    const swBar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 9.6, 10), fwGoldMat); swBar.rotation.z = Math.PI / 2; swBar.position.y = 11.4;
    const swPivot = new THREE.Group(); swPivot.position.set(0, 11.4, 0);
    const ropeMat = new THREE.MeshBasicMaterial({ color: 0x5eead4 });
    [-1.1, 1.1].forEach(rx => {
      const rp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 9.4, 6), ropeMat); rp.position.set(rx, -4.7, 0);
      swPivot.add(rp);
    });
    const swSeat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 1.15), new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 }));
    swSeat.position.set(0, -9.4, 0);
    const swSeatGlow = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.08, 1.22), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    swSeatGlow.position.set(0, -9.52, 0);
    swPivot.add(swSeat, swSeatGlow);
    const swPad = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.7, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
    swPad.rotation.x = -Math.PI / 2; swPad.position.set(0, 0.06, 2.2);
    swGrp.add(swBar, swPivot, swPad);
    if (W3D && W3D.makeLabelSprite) {
      const swl = W3D.makeLabelSprite("GIANT GLOWING MAGIC SWING (RIDE!)", "rgba(56, 24, 12, 0.90)", "#fde047");
      swl.scale.set(8.2, 1.2, 1); swl.position.y = 13.6; swGrp.add(swl);
    }
    parentGroup.add(swGrp);
    const magicSwing = { x: swX, z: swZ, boardX: swX, boardZ: swZ + 2.2, pivot: swPivot, ang: 0, angVel: 0, armLen: 9.2 };

    // RIDE #3: RAINBOW CRYSTAL SPIRAL WATER-SLIDE (SLIDE DOWN INTO THE DEW POND!)
    const slPts = [];
    const slSegs = 28;
    for (let s = 0; s <= slSegs; s++) {
      const t = s / slSegs;
      const a = 0.4 + t * Math.PI * 1.45;
      const rad = 11.5 - t * 3.8;
      const px = pondX + Math.cos(a) * rad;
      const pz = pondZ + Math.sin(a) * rad;
      const py = (1 - t) * 14.5 + 0.55;
      slPts.push({ x: px, y: py, z: pz });
    }
    const slideCols = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x22d3ee, 0x818cf8, 0xe879f9];
    for (let s = 0; s < slSegs; s++) {
      const p0 = slPts[s], p1 = slPts[s + 1];
      const mx = (p0.x + p1.x) / 2, my = (p0.y + p1.y) / 2, mz = (p0.z + p1.z) / 2;
      const dx = p1.x - p0.x, dy = p1.y - p0.y, dz = p1.z - p0.z;
      const hLen = Math.hypot(dx, dz), segLen = Math.hypot(hLen, dy) + 0.35;
      const sg = new THREE.Group();
      sg.position.set(mx, my, mz);
      sg.rotation.order = "YXZ";
      sg.rotation.set(-Math.atan2(dy, hLen), Math.atan2(dx, dz), 0);
      const col = slideCols[s % slideCols.length];
      const matS = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, transparent: true, opacity: 0.86, roughness: 0.14 });
      const trough = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.18, segLen), matS);
      const wallL  = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, segLen), matS); wallL.position.set(-0.88, 0.25, 0);
      const wallR  = wallL.clone(); wallR.position.x = 0.88;
      sg.add(trough, wallL, wallR);
      parentGroup.add(sg);
    }
    // Slide Start Warp Pad right at ground level beside the slide base so you can launch onto the slide effortlessly!
    const slStartPadX = slPts[0].x, slStartPadZ = slPts[0].z;
    const slGroundPortal = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.5, 22), new THREE.MeshBasicMaterial({ color: 0xe879f9, side: THREE.DoubleSide }));
    slGroundPortal.rotation.x = -Math.PI / 2; slGroundPortal.position.set(slStartPadX, 0.08, slStartPadZ);
    const slTowerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 14.5, 10), new THREE.MeshStandardMaterial({ color: 0x0f766e, emissive: 0x065f46, emissiveIntensity: 0.3 }));
    slTowerCol.position.set(slStartPadX, 7.25, slStartPadZ);
    parentGroup.add(slGroundPortal, slTowerCol);
    if (W3D && W3D.makeLabelSprite) {
      const sll = W3D.makeLabelSprite("RAINBOW CRYSTAL WATER-SLIDE (TAP ACT!)", "rgba(68, 14, 72, 0.92)", "#f0abfc");
      sll.scale.set(8.2, 1.2, 1); sll.position.set(slStartPadX, 3.2, slStartPadZ); parentGroup.add(sll);
    }
    const rainbowSlide = { pts: slPts, entryX: slStartPadX, entryZ: slStartPadZ };

    // RIDE #4: ENCHANTED MAGIC FLYING CARPET (RIDEABLE & FLYABLE 3D CARPET!)
    const carpX = -5.5, carpZ = -1.5;
    const carpGrp = new THREE.Group(); carpGrp.position.set(carpX, 0.45, carpZ);
    const carpBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.07, 1.85),
      new THREE.MeshStandardMaterial({ color: 0x6d28d9, emissive: 0x4c1d95, emissiveIntensity: 0.55, roughness: 0.45 })
    );
    const carpBorder = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 1.94), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    const carpCenter = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.085, 1.12), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    const tassels = [];
    [[-0.58, -0.94], [0.58, -0.94], [-0.58, 0.94], [0.58, 0.94]].forEach(tp => {
      const ts = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 5), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      ts.position.set(tp[0], -0.05, tp[1]); ts.rotation.x = Math.PI;
      carpGrp.add(ts); tassels.push(ts);
    });
    if (SHD.createGlowSprite) { const cg = SHD.createGlowSprite(0xc084fc, 3.2, 0.52); cg.position.y = -0.1; carpGrp.add(cg); }
    carpGrp.add(carpBorder, carpBase, carpCenter);
    if (W3D && W3D.makeLabelSprite) {
      const cl = W3D.makeLabelSprite("MAGIC FLYING CARPET (FLY!)", "rgba(48, 12, 74, 0.92)", "#fde047");
      cl.scale.set(3.2, 0.55, 1); cl.position.y = 1.45; carpGrp.add(cl);
    }
    parentGroup.add(carpGrp);
    const magicCarpet = { id: "magic_carpet", name: "Enchanted Flying Carpet", type: "carpet", x: carpX, y: 0.45, z: carpZ, rotY: 0, bankRoll: 0, pitch: 0, mesh: carpGrp };

    // ACTIVITY #5: FLOWER-PETAL SKY CANNON (BLAST YOURSELF ACROSS THE WONDERLAND!)
    const canX = 52, canZ = -18;
    const canGrp = new THREE.Group(); canGrp.position.set(canX, 0, canZ); canGrp.rotation.y = -2.25;
    const canBase = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.8, 1.4, 12), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 })); canBase.position.y = 0.7;
    const canTube = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.55, 4.8, 14),
      new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0x9d174d, emissiveIntensity: 0.45, roughness: 0.3 })
    );
    canTube.position.set(0, 2.8, 0.8); canTube.rotation.x = 0.82;
    const canRim = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.20, 8, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    canRim.position.set(0, 4.45, 2.55); canRim.rotation.x = 0.82 - Math.PI / 2;
    canGrp.add(canBase, canTube, canRim);
    if (W3D && W3D.makeLabelSprite) {
      const cnl = W3D.makeLabelSprite("FLOWER-PETAL SKY CANNON (LAUNCH!)", "rgba(76, 12, 42, 0.92)", "#f9a8d4");
      cnl.scale.set(7.5, 1.15, 1); cnl.position.y = 6.8; canGrp.add(cnl);
    }
    parentGroup.add(canGrp);
    circles.push({ x: canX, z: canZ, r: 2.3, topY: 4.0 });
    const petalCannon = { x: canX, z: canZ, dirX: -0.78, dirZ: -0.62, group: canGrp, cd: 0 };

    // ACTIVITY #6: MAGICAL GLOW-POND FISHING PIER (CAST & CATCH SURREAL TREASURES!)
    const pierX = pondX + 6.8, pierZ = pondZ + 1.8;
    const pierGrp = new THREE.Group(); pierGrp.position.set(pierX, 0, pierZ);
    const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.20, 1.8), new THREE.MeshStandardMaterial({ color: 0x7c451e, roughness: 0.85 }));
    pierDeck.position.set(-0.8, 0.24, 0);
    const pierLantern = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    pierLantern.position.set(-2.4, 1.35, -0.75);
    const pierPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 1.35, 6), new THREE.MeshStandardMaterial({ color: 0x5c341d }));
    pierPost.position.set(-2.4, 0.68, -0.75);
    const fishRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 2.6, 6), fwGoldMat);
    fishRod.position.set(-2.6, 1.1, 0.4); fishRod.rotation.z = 0.85;
    pierGrp.add(pierDeck, pierPost, pierLantern, fishRod);
    if (W3D && W3D.makeLabelSprite) {
      const fpl = W3D.makeLabelSprite("MAGICAL FISHING PIER (TAP ACT!)", "rgba(8, 38, 52, 0.92)", "#67e8f9");
      fpl.scale.set(4.8, 0.72, 1); fpl.position.set(-1.0, 2.4, 0); pierGrp.add(fpl);
    }
    parentGroup.add(pierGrp);
    surfaces.push({ minX: pierX - 2.7, maxX: pierX + 1.1, minZ: pierZ - 0.9, maxZ: pierZ + 0.9, y: 0.34 });
    const fishingPier = { x: pierX - 1.2, z: pierZ, waterX: pondX + 2.5, waterZ: pondZ + 1.8, rod: fishRod, cd: 0 };

    // Extra Giant Outer-Ring Glowing Mushrooms & Fairy Crystals in the New 185m..230m Expanded Border!
    [
      [115, -45, 3.4], [-118, -32, 3.2], [95, 92, 3.3], [-96, 98, 3.5], [14, -128, 3.6], [-24, 126, 3.3], [132, 24, 3.2], [-134, 42, 3.4]
    ].forEach((mc, idx) => {
      const sc = mc[2], stemH = 3.5 * sc;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.5 * sc, 0.82 * sc, stemH, 10), stemMat); st.position.set(mc[0], stemH / 2, mc[1]);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.3 * sc, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mushCapMats[idx % mushCapMats.length]); cap.position.set(mc[0], stemH - 0.1 * sc, mc[1]);
      parentGroup.add(st, cap);
      circles.push({ x: mc[0], z: mc[1], r: 0.85 * sc, topY: stemH + 2.0 });
    });

    // 14) LIVING MINIATURE CREATURES: 6 ANTS, 4 FLYABLE BEES, 3 MINI HORSES & 6 BEETLES
    const ants = [];
    const antColors = [0x6b1e0e, 0x4a1208, 0x7c2d12, 0x3b0e08, 0x5c190c, 0x6b1e0e];
    for (let i = 0; i < 6; i++) {
      const aMesh = createGiantAntMesh(antColors[i % antColors.length]);
      const aa = (i / 6) * Math.PI * 2;
      const ax = -2.5 + Math.cos(aa) * (4.5 + (i % 2) * 3.5), az = 3.5 + Math.sin(aa) * (4.5 + (i % 2) * 3.5);
      aMesh.position.set(ax, 0, az); parentGroup.add(aMesh);
      ants.push({ id: "ant_" + i, name: `Worker Ant #${i + 1}`, type: "ant", x: ax, y: 0, z: az, rotY: aa, bankRoll: 0, vx: Math.cos(aa) * 0.05, vz: Math.sin(aa) * 0.05, phase: i * 1.3, gatherTarget: null, mesh: aMesh });
    }

    const bees = [];
    [[-4.2, 0.9, 6.2], [11.5, 1.1, -2.5], [-10.5, 1.2, -3.0], [2.0, 1.0, 14.0]].forEach((bc, i) => {
      const bMesh = createGiantBeeMesh(); bMesh.position.set(bc[0], bc[1], bc[2]); parentGroup.add(bMesh);
      bees.push({ id: "bee_" + i, name: `Jungle Bee #${i + 1}`, type: "bee", x: bc[0], y: bc[1], z: bc[2], homeX: bc[0], homeZ: bc[2], rotY: i * 1.5, bankRoll: 0, pitch: 0, phase: i * 2.1, mesh: bMesh });
    });

    const horses = [];
    [
      { x: 13.0, z: 7.5, coat: 0x92400e, mane: 0x1c1917, name: "Chestnut Mini Horse" },
      { x: -8.5, z: 12.5, coat: 0xf8fafc, mane: 0xfacc15, name: "Mystic White Pony" },
      { x: 3.5, z: -12.0, coat: 0x27272a, mane: 0x38bdf8, name: "Shadow Forest Pony" }
    ].forEach((hs, i) => {
      const hMesh = createMiniJungleHorseMesh(hs.coat, hs.mane); hMesh.position.set(hs.x, 0, hs.z); parentGroup.add(hMesh);
      horses.push({ id: "mhorse_" + i, name: hs.name, type: "horse", x: hs.x, y: 0, z: hs.z, rotY: i * 2.0, bankRoll: 0, vx: Math.cos(i) * 0.04, vz: Math.sin(i) * 0.04, phase: i * 1.7, mesh: hMesh });
    });

    const beetles = [];
    for (let i = 0; i < 6; i++) {
      const bm = createMiniBeetleMesh(i % 2 === 0);
      const ba = (i / 6) * Math.PI * 2 + 0.5;
      const bx = Math.cos(ba) * (9 + i * 3), bz = Math.sin(ba) * (9 + i * 3);
      bm.position.set(bx, 0, bz); parentGroup.add(bm);
      beetles.push({ x: bx, z: bz, vx: Math.cos(ba) * 0.025, vz: Math.sin(ba) * 0.025, mesh: bm });
    }

    return {
      worldRadius, colliders, circles, surfaces,
      miniSky, skyUni, spores,
      retPos, retSwirl, retRing,
      spire: { x: spireX, z: spireZ, crystal: obeliskCrystal, ring1: obeliskRing1, ring2: obeliskRing2, floatingRunes },
      giantFruits,
      pocketWatch: { x: watchX, z: watchZ, hourHand, minHand, secHand, spinBoost: 0, cd: 0 },
      giantTeacup: { x: cupX, z: cupZ, cd: 0 },
      pondLotus: { x: -13, z: -11, cd: 0 },
      chessBoardCenter: { x: chX, z: chZ, cd: 0 },
      ferrisWheel,
      magicSwing,
      rainbowSlide,
      magicCarpet,
      petalCannon,
      fishingPier,
      skyIslands, rainbowBridge,
      musicalMushrooms,
      hourglass: { x: hgX, z: hgZ, body: hgBody, slowMo: false, targetFlip: 0, curFlip: 0 },
      waterfall: { tex: wfTex },
      treasureChest: { x: chestPos.x, z: chestPos.z, lidPivot: chLidPivot, glow: chGlow, opened: false, lidAng: 0 },
      faceTree: { x: ftX, z: ftZ, mouth: ftMouth, blessed: false },
      lanternCircle: { x: mlX, z: mlZ, ring: mlRing, moodIdx: 0 },
      giantBubbles,
      butterflies,
      dandelions,
      godRays,
      upsideDownForest,
      upsideDownHouse: { group: udHouseGrp, orbitFurniture, baseY: 13.5 },
      reverseWaterfall: { x: rwfX, z: rwfZ, tex: rwfTex, r: 3.4, topY: 23.05 },
      escherStair,
      rubikCube: { x: rbX, z: rbZ, pivot: rubikPivot, layers: rubikLayers, scrambleT: 0, cd: 0 },
      chessPieces,
      skyWhale,
      prismStargate,
      harpStrings,
      ultaShrine: { x: upX, z: upZ, pyr: upPyr, ring: upRing, active: false },
      lolliPops,
      zeroGRings,
      bounceShrooms,
      mirrorPortals,
      wellPos,
      mysteryRelics,
      wisps,
      shootingStars,
      gentleGiants,
      hut: {
        x: hutX, z: hutZ,
        doorPos: { x: hutX, z: hutZ + hutD / 2 },
        bedPos: { x: hutX + 0.74, y: 0.44, z: hutZ - 0.45 },
        doorPivot: hutDoorPivot,
        doorCollider: hutDoorCollider,
        emberFlame,
        doorOpen: true,
        doorAngle: -1.35
      },
      ants, bees, horses, beetles,
      antCommand: "follow"
    };
  }

  return {
    createMysteriousPortalTree3D,
    createVortexTravelTunnel3D,
    createGiantAntMesh,
    createGiantBeeMesh,
    createMiniJungleHorseMesh,
    buildMiniatureWorld3D
  };
})();
