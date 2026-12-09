// ============================================================
// ANWAR'S XYROX CITY v37.0 — MYSTERIOUS MINIATURE WORLD CENTER
// - Special Mysterious Ancient Glowing Tree beside EVERY Home
// - Psychedelic Oz-Style 3D Swirling Dimensional Vortex Cutscene
// - 3 Colossal Peaceful Gentle-Giant Monsters (Moss Golem Titan,
//   Crystal-Antler Spirit Stag & Floating Sky-Jellyfish Leviathans)
// - Colossal Giant Fruits (Strawberry, Watermelon, Golden Apple, Mango, Berries)
// - 15+ Mysterious Wonders: Mysterious Center Crystal Obelisk, Floating
//   Rune Stonehenge, Zero-G Levitation Rings, Bouncy Trampoline Mushrooms,
//   Linked Fairy Mirror Portals, Ticking Giant Pocket Watch, Giant Teacup,
//   Mystic Healing Well, 6 Collectible Mystery Relics, Phantom Wisps,
//   Giant Spiderweb Arch, Shooting Star Spores & Shifting Aurora Sky!
// - Survival Hut (Closeable 3D Door & Bed) + Polished Rideable Bees,
//   Commandable Ants & Miniature Jungle Horses with Saddles & Reins!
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
      x.fillStyle = i % 3 === 0 ? "rgba(52, 211, 153, 0.11)" : i % 3 === 1 ? "rgba(120, 72, 34, 0.16)" : "rgba(6, 36, 20, 0.18)";
      x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
    }
    for (let i = 0; i < 6500; i++) {
      x.fillStyle = i % 4 === 0 ? "rgba(167, 243, 208, 0.15)" : "rgba(4, 24, 14, 0.16)";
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

  // ---------------- 1. MYSTERIOUS PORTAL TREE (PLACED BESIDE EVERY HOME!) ----------------
  function createMysteriousPortalTree3D(x, z, rotY = 0, labelText = "MYSTERIOUS MINIATURE TREE") {
    const grp = new THREE.Group();
    const SHD = window.XyroxShaders || {};
    const W3D = window.XyroxWorld3D || {};
    const bark = SHD.createTreeBarkMaps ? SHD.createTreeBarkMaps() : { map: null, bump: null };

    const barkMat = new THREE.MeshStandardMaterial({
      color: 0x5c341d, map: bark.map, bumpMap: bark.bump, bumpScale: 0.25,
      roughness: 0.92, metalness: 0.0, envMapIntensity: 0.10
    });
    const mossMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.88, envMapIntensity: 0.10 });
    const canopyMat1 = new THREE.MeshStandardMaterial({ color: 0x0d9488, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.72, envMapIntensity: 0.15 });
    const canopyMat2 = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x14532d, emissiveIntensity: 0.25, roughness: 0.74, envMapIntensity: 0.12 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const violetGlow = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.2 });

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.05, 8.6, 10), barkMat);
    trunk.position.y = 4.3; trunk.castShadow = true; trunk.receiveShadow = true;
    grp.add(trunk);

    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2 + 0.52;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.62, 3.8, 7), barkMat);
      root.position.set(Math.sin(ang) * 1.9, 0.75, Math.cos(ang) * 1.9);
      root.rotation.z = -Math.sin(ang) * 0.92;
      root.rotation.x = Math.cos(ang) * 0.92;
      root.castShadow = true;
      grp.add(root);
    }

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
      const va = (v / 8) * Math.PI * 2;
      const vr = 2.6 + (v % 2) * 1.1;
      const vine = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 2.6 + (v % 3) * 0.6, 5), mossMat);
      vine.position.set(Math.sin(va) * vr, 6.8, Math.cos(va) * vr);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), v % 2 === 0 ? glowMat : violetGlow);
      orb.position.set(Math.sin(va) * vr, 5.4 - (v % 3) * 0.3, Math.cos(va) * vr);
      grp.add(vine, orb);
    }

    const archRim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.13, 8, 16, Math.PI), barkMat);
    archRim.position.set(0, 0.42, 1.88);
    const holeBack = new THREE.Mesh(new THREE.CircleGeometry(0.44, 14), new THREE.MeshBasicMaterial({ color: 0x061626 }));
    holeBack.position.set(0, 0.44, 1.80);

    const doorWood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 });
    const miniDoor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.08), doorWood);
    miniDoor.position.set(0, 0.36, 1.88);
    const doorGlowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.74, 0.05), glowMat);
    doorGlowFrame.position.set(0, 0.36, 1.84);
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 7), goldMat);
    doorKnob.position.set(0.18, 0.36, 1.95);

    const tinyMushMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    [-0.68, 0.72].forEach((mx, i) => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      st.position.set(mx, 0.11, 2.05 + i * 0.15);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), i === 0 ? tinyMushMat : violetGlow);
      cap.position.set(mx, 0.21, 2.05 + i * 0.15);
      grp.add(st, cap);
    });

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.68, 22),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.06, 2.55);

    const fireflies = new THREE.Group();
    for (let f = 0; f < 14; f++) {
      const fm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), f % 2 === 0 ? glowMat : new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      const fa = (f / 14) * Math.PI * 2;
      fm.position.set(Math.cos(fa) * (2.6 + (f % 3) * 0.9), 1.0 + (f % 5) * 1.4, Math.sin(fa) * (2.6 + (f % 3) * 0.9));
      fireflies.add(fm);
    }

    grp.add(archRim, holeBack, doorGlowFrame, miniDoor, doorKnob, ring, fireflies);

    if (W3D && W3D.makeLabelSprite) {
      const lbl = W3D.makeLabelSprite(labelText + " (ANT-SIZE PORTAL)", "rgba(6, 36, 48, 0.90)", "#5eead4");
      lbl.scale.set(11.5, 1.75, 1);
      lbl.position.set(0, 14.5, 0);
      grp.add(lbl);
    }

    grp.position.set(x, 0, z);
    grp.rotation.y = rotY;
    const doorWX = x + Math.sin(rotY) * 2.55;
    const doorWZ = z + Math.cos(rotY) * 2.55;
    return { group: grp, x, z, rotY, doorPos: { x: doorWX, z: doorWZ }, ring, fireflies };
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

  // ---------------- 3. POLISHED RIDEABLE CREATURES (WITH REAL SADDLES, REINS & PROPER PROPORTIONS!) ----------------
  // 3A. Giant Rideable & Commandable Ant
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
    // Crafted Leaf Riding Saddle + Front Grip Pommel!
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

  // 3B. Giant Rideable Flying Bee (With Golden Honey-Silk Saddle & Front Handlebar Grip!)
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
    // Comfortable Bee Riding Saddle + Golden Front Handlebar behind the wings!
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.36), saddleMat);
    saddle.position.set(0, 0.74, -0.08);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.32, 8), goldGrip);
    bar.rotation.z = Math.PI / 2; bar.position.set(0, 0.84, 0.14);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.12, 6), goldGrip);
    post.position.set(0, 0.78, 0.14);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), blackMat);
    head.position.set(0, 0.47, 0.56);
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), eyeMat); eyeL.position.set(-0.15, 0.51, 0.67);
    const eyeR = eyeL.clone(); eyeR.position.x = 0.15;
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.26, 6), blackMat);
    stinger.rotation.x = -Math.PI / 2; stinger.position.set(0, 0.40, -0.64);
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 5), blackMat);
    antL.position.set(-0.09, 0.67, 0.66); antL.rotation.set(0.55, 0, 0.3);
    const antR = antL.clone(); antR.position.x = 0.09; antR.rotation.z = -0.3;

    // Wings positioned forward of rider seat so wings flutter cleanly without clipping the rider!
    const wingLPiv = new THREE.Group(); wingLPiv.position.set(-0.22, 0.70, 0.22);
    const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.44), wingMat);
    wL.rotation.x = -Math.PI / 2; wL.position.set(-0.46, 0, -0.05);
    wingLPiv.add(wL);
    const wingRPiv = new THREE.Group(); wingRPiv.position.set(0.22, 0.70, 0.22);
    const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.44), wingMat);
    wR.rotation.x = -Math.PI / 2; wR.position.set(0.46, 0, -0.05);
    wingRPiv.add(wR);

    grp.add(saddle, bar, post, head, eyeL, eyeR, stinger, antL, antR, wingLPiv, wingRPiv);
    grp.userData = { wingLPiv, wingRPiv };
    return grp;
  }

  // 3C. Miniature Mystical Jungle Horse
  function createMiniJungleHorseMesh(coatHex = 0x92400e, maneHex = 0x1c1917) {
    const grp = new THREE.Group();
    const coat = new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.72, envMapIntensity: 0.16 });
    const mane = new THREE.MeshStandardMaterial({ color: maneHex, roughness: 0.85, envMapIntensity: 0.08 });
    const hoof = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.8 });
    const harness = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.38, 0.90), coat);
    body.position.set(0, 0.58, 0); body.castShadow = true;
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.09, 0.38), new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.6 }));
    saddle.position.set(0, 0.78, -0.03);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.44, 0.25), coat);
    neck.position.set(0, 0.86, 0.40); neck.rotation.x = 0.42;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.21, 0.40), coat);
    head.position.set(0, 1.03, 0.57); head.rotation.x = 0.24;
    const maneStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.12), mane);
    maneStrip.position.set(0, 0.90, 0.30); maneStrip.rotation.x = 0.42;
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 5), coat); earL.position.set(-0.07, 1.16, 0.46);
    const earR = earL.clone(); earR.position.x = 0.07;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.10), mane);
    tail.position.set(0, 0.50, -0.49); tail.rotation.x = 0.35;
    const glowCollar = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 0.28), harness);
    glowCollar.position.set(0, 0.74, 0.38);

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

  // ---------------- 4. COLOSSAL PEACEFUL FOREST MONSTERS (GENTLE GIANTS — NEVER HURT PLAYER!) ----------------
  // 4A. 22m Ancient Moss Golem Titan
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
    const shoulderMoss = new THREE.Mesh(new THREE.BoxGeometry(10.8, 2.2, 5.2), mossMat);
    shoulderMoss.position.set(0, 16.4, -0.3);
    // Glowing Ancient Emerald Core Crystal embedded in chest!
    const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.45, 0), runeGlow);
    chestCore.position.set(0, 13.2, 4.1);
    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 8, 18), runeGlow);
    chestRing.position.set(0, 13.2, 4.0);

    // Towering ancient head with 3 glowing gentle eyes & glowing crystal crown horns!
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(2.5, 0), stoneMat);
    head.position.set(0, 19.2, 0.9);
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), eyeGlow); e1.position.set(-0.95, 19.4, 3.05);
    const e2 = e1.clone(); e2.position.x = 0.95;
    const e3 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), runeGlow); e3.position.set(0, 20.3, 2.95);
    [-1.4, 1.4].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 6), runeGlow);
      horn.position.set(hx, 21.8, 0.6); horn.rotation.z = -hx * 0.22;
      grp.add(horn);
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

  // 4B. 18m Mystical Crystal-Antler Spirit Stag Giant
  function createSpiritStagGiantMesh() {
    const grp = new THREE.Group();
    const darkSpirit = new THREE.MeshStandardMaterial({ color: 0x0f293a, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.55 });
    const crystalMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const eyeMat     = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.8, 9.6), darkSpirit);
    body.position.set(0, 9.6, 0); body.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.7, 6.4, 8), darkSpirit);
    neck.position.set(0, 13.6, 4.4); neck.rotation.x = 0.35;
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.0, 3.6), darkSpirit);
    head.position.set(0, 16.4, 6.2);
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), eyeMat); eL.position.set(-0.98, 16.7, 7.2);
    const eR = eL.clone(); eR.position.x = 0.98;
    // Huge Glowing Crystal Spirit Antlers!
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

  // 4C. Floating Bioluminescent Sky-Jellyfish Leviathan
  function createSkyJellyfishMesh(colHex = 0x22d3ee) {
    const grp = new THREE.Group();
    const bellMat = new THREE.MeshStandardMaterial({
      color: colHex, emissive: colHex, emissiveIntensity: 0.65,
      transparent: true, opacity: 0.62, roughness: 0.15, side: THREE.DoubleSide
    });
    const bell = new THREE.Mesh(new THREE.SphereGeometry(5.5, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), bellMat);
    const core = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 }));
    core.position.y = 1.6;
    grp.add(bell, core);
    const tentacles = [];
    for (let t = 0; t < 8; t++) {
      const a = (t / 8) * Math.PI * 2, r = 2.6 + (t % 2) * 1.2;
      const tn = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.04, 11.5, 6), bellMat);
      tn.position.set(Math.cos(a) * r, -5.4, Math.sin(a) * r);
      grp.add(tn);
      tentacles.push(tn);
    }
    grp.userData = { bell, tentacles };
    return grp;
  }

  // ---------------- 5. COLOSSAL GIANT FRUITS BUILDERS (SKYSCRAPER-SIZED TO ANT-SIZE PLAYER!) ----------------
  function buildGiantFruitsGrove(parentGroup, circles) {
    const W3D = window.XyroxWorld3D || {};
    const fruits = [];

    // 1) COLOSSAL GIANT STRAWBERRY (~10.5m tall!)
    const sbX = -24, sbZ = 18;
    const sbGrp = new THREE.Group(); sbGrp.position.set(sbX, 0, sbZ);
    const sbBody = new THREE.Mesh(
      new THREE.ConeGeometry(4.8, 10.2, 16),
      new THREE.MeshStandardMaterial({ map: makeStrawberryTexture(), roughness: 0.42, envMapIntensity: 0.25 })
    );
    sbBody.rotation.x = Math.PI; sbBody.position.y = 5.1; sbBody.castShadow = true;
    const sbLeafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.72, envMapIntensity: 0.10 });
    for (let l = 0; l < 6; l++) {
      const a = (l / 6) * Math.PI * 2;
      const lf = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.4, 5), sbLeafMat);
      lf.position.set(Math.cos(a) * 2.1, 10.1, Math.sin(a) * 2.1);
      lf.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1);
      sbGrp.add(lf);
    }
    const sbStem = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 2.2, 7), sbLeafMat); sbStem.position.y = 11.1;
    sbGrp.add(sbBody, sbStem);
    parentGroup.add(sbGrp);
    circles.push({ x: sbX, z: sbZ, r: 4.5, topY: 10.5 });
    fruits.push({ name: "Giant Strawberry", x: sbX, z: sbZ });

    // 2) COLOSSAL WATERMELON SLICE (~14m wide!)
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
      const sd2 = sd.clone(); sd2.position.z = -1.52;
      wmGrp.add(sd, sd2);
    }
    wmGrp.add(wmRind, wmFlesh);
    parentGroup.add(wmGrp);
    circles.push({ x: wmX, z: wmZ, r: 6.2, topY: 7.4 });
    fruits.push({ name: "Giant Watermelon", x: wmX, z: wmZ });

    // 3) COLOSSAL LUMINOUS GOLDEN APPLE (~9.5m tall!)
    const apX = 28, apZ = -18;
    const apGrp = new THREE.Group(); apGrp.position.set(apX, 0, apZ);
    const apBody = new THREE.Mesh(
      new THREE.SphereGeometry(4.8, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x92400e, emissiveIntensity: 0.28, roughness: 0.22, metalness: 0.35, envMapIntensity: 0.9 })
    );
    apBody.scale.set(1.06, 0.94, 1.06); apBody.position.y = 4.4; apBody.castShadow = true;
    const apStem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.85 }));
    apStem.position.set(0.3, 9.4, 0); apStem.rotation.z = -0.25;
    const apLeaf = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), sbLeafMat);
    apLeaf.scale.set(1.4, 0.22, 0.75); apLeaf.position.set(2.0, 9.8, 0.3); apLeaf.rotation.z = 0.28;
    apGrp.add(apBody, apStem, apLeaf);
    parentGroup.add(apGrp);
    circles.push({ x: apX, z: apZ, r: 4.8, topY: 9.2 });
    fruits.push({ name: "Colossal Golden Apple", x: apX, z: apZ });

    // 4) COLOSSAL TROPICAL GOLDEN MANGO (~10m tall!)
    const mgX = -26, mgZ = -22;
    const mgGrp = new THREE.Group(); mgGrp.position.set(mgX, 0, mgZ);
    const mgBody = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 16, 14),
      new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0x7c2d12, emissiveIntensity: 0.22, roughness: 0.32, envMapIntensity: 0.45 })
    );
    mgBody.scale.set(0.95, 1.32, 0.88); mgBody.position.y = 5.2; mgBody.rotation.z = 0.28; mgBody.castShadow = true;
    const mgTop = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 }));
    mgTop.position.set(0.8, 7.8, 0.4);
    mgGrp.add(mgBody, mgTop);
    parentGroup.add(mgGrp);
    circles.push({ x: mgX, z: mgZ, r: 4.1, topY: 9.8 });
    fruits.push({ name: "Giant Tropical Mango", x: mgX, z: mgZ });

    // 5) COLOSSAL GLOWING BLUEBERRY CLUSTER!
    const bbX = -4, bbZ = 30;
    const bbGrp = new THREE.Group(); bbGrp.position.set(bbX, 0, bbZ);
    const bbMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.38, roughness: 0.25, envMapIntensity: 0.65 });
    [[0, 2.8, 0, 3.0], [-3.8, 2.4, 1.5, 2.6], [3.6, 2.5, 1.2, 2.7], [0.4, 5.6, 0.8, 2.4]].forEach(bp => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(bp[3], 14, 12), bbMat);
      b.position.set(bp[0], bp[1], bp[2]); b.castShadow = true;
      bbGrp.add(b);
    });
    parentGroup.add(bbGrp);
    circles.push({ x: bbX, z: bbZ, r: 5.2, topY: 7.5 });
    fruits.push({ name: "Giant Glowing Berries", x: bbX, z: bbZ });

    if (W3D && W3D.makeLabelSprite) {
      fruits.forEach(fr => {
        const l = W3D.makeLabelSprite(fr.name.toUpperCase(), "rgba(48, 12, 24, 0.84)", "#fde047");
        l.scale.set(6.5, 1.05, 1); l.position.set(fr.x, 12.2, fr.z);
        parentGroup.add(l);
      });
    }
    return fruits;
  }

  // ---------------- 6. FULL WALKABLE & FLYABLE MYSTERIOUS MINIATURE CENTER WORLD ----------------
  function buildMiniatureWorld3D(parentGroup) {
    const W3D = window.XyroxWorld3D || {};
    const colliders = [];
    const circles = [];
    const surfaces = [];
    const worldRadius = 118;

    // 1) Lush Mossy Miniature Forest Floor
    const groundTex = makeMiniGroundTexture();
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(worldRadius + 16, 40),
      new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92, metalness: 0.02, envMapIntensity: 0.10 })
    );
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    parentGroup.add(ground);

    // 2) Dynamic Mystical Twilight & Shifting Aurora Sky Dome (Cycles Emerald -> Violet -> Golden Dusk -> Mystic Cyan!)
    const skyUni = {
      uTime: { value: 0.0 },
      uMoodA: { value: new THREE.Color(0x0a3830) },
      uMoodB: { value: new THREE.Color(0x1b0f3b) }
    };
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUni,
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uMoodA; uniform vec3 uMoodB; varying vec3 vD;
        void main() {
          float h = clamp(vD.y, 0.0, 1.0);
          float shift = sin(uTime * 0.08) * 0.5 + 0.5;
          vec3 hor = mix(uMoodA, vec3(0.24, 0.10, 0.34), shift * 0.55);
          vec3 top = mix(uMoodB, vec3(0.05, 0.16, 0.28), shift * 0.55);
          vec3 col = mix(hor, top, smoothstep(0.0, 0.85, h));
          // Sweeping Mysterious Northern Aurora Curtains!
          float wave = sin(vD.x * 6.0 + uTime * 0.32) * cos(vD.z * 5.0 - uTime * 0.24);
          float band = smoothstep(0.12, 0.42, h) * (1.0 - smoothstep(0.45, 0.85, h));
          vec3 aurora = mix(vec3(0.10, 0.95, 0.72), vec3(0.82, 0.25, 0.98), wave * 0.5 + 0.5);
          col += aurora * band * (0.28 + 0.14 * sin(uTime * 0.8 + vD.x * 4.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const miniSky = new THREE.Mesh(new THREE.SphereGeometry(220, 24, 16), skyMat);
    miniSky.renderOrder = -999;
    parentGroup.add(miniSky);

    // 3) Shimmering Miniature Dew Pond & Giant Lily Pads
    const pondX = -15, pondZ = -9, pondR = 8.2;
    const pondWater = new THREE.Mesh(
      new THREE.CircleGeometry(pondR, 28),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0e7490, emissiveIntensity: 0.38, roughness: 0.12, metalness: 0.65 })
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

    // 4) COZY MINIATURE SURVIVAL HUT (കുടിൽ) WITH CLOSEABLE 3D WOODEN DOOR & MINIATURE BED!
    const hutX = 6.2, hutZ = 3.2;
    const hutW = 2.8, hutD = 2.6, hutH = 1.75;
    const hutGrp = new THREE.Group(); hutGrp.position.set(hutX, 0, hutZ);

    const logMat   = new THREE.MeshStandardMaterial({ color: 0x7c451e, roughness: 0.90, envMapIntensity: 0.08 });
    const leafRoof = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.80, envMapIntensity: 0.10 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x573014, roughness: 0.88, envMapIntensity: 0.08 });
    const rugMat   = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.90 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const hFloor = new THREE.Mesh(new THREE.BoxGeometry(hutW + 0.4, 0.16, hutD + 0.5), floorMat); hFloor.position.set(0, 0.08, 0.15); hFloor.receiveShadow = true;
    const hRug = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.3), rugMat); hRug.rotation.x = -Math.PI / 2; hRug.position.set(-0.2, 0.17, 0.0);
    const wallBack   = new THREE.Mesh(new THREE.BoxGeometry(hutW, hutH, 0.18), logMat); wallBack.position.set(0, hutH / 2 + 0.14, -hutD / 2); wallBack.castShadow = true;
    const wallLeft   = new THREE.Mesh(new THREE.BoxGeometry(0.18, hutH, hutD), logMat); wallLeft.position.set(-hutW / 2, hutH / 2 + 0.14, 0); wallLeft.castShadow = true;
    const wallRight  = new THREE.Mesh(new THREE.BoxGeometry(0.18, hutH, hutD), logMat); wallRight.position.set(hutW / 2, hutH / 2 + 0.14, 0); wallRight.castShadow = true;
    const wallFrontL = new THREE.Mesh(new THREE.BoxGeometry(0.95, hutH, 0.18), logMat); wallFrontL.position.set(-0.92, hutH / 2 + 0.14, hutD / 2);
    const wallFrontR = new THREE.Mesh(new THREE.BoxGeometry(0.95, hutH, 0.18), logMat); wallFrontR.position.set(0.92, hutH / 2 + 0.14, hutD / 2);
    const wallFrontTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.48, 0.18), logMat); wallFrontTop.position.set(0, hutH - 0.10, hutD / 2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.45, 1.35, 8), leafRoof); roof.position.set(0, hutH + 0.72, 0); roof.castShadow = true;
    const roofRim = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.52, 0.12, 8), logMat); roofRim.position.set(0, hutH + 0.08, 0);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), lanternMat); lantern.position.set(0.68, 1.48, hutD / 2 + 0.25);
    const hutLight = new THREE.PointLight(0xfde68a, 1.15, 7.5); hutLight.position.set(0, 1.35, 0.2);

    const hutDoorPivot = new THREE.Group(); hutDoorPivot.position.set(-0.44, 0.16, hutD / 2);
    const hDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.26, 0.10), new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.78 }));
    hDoorMesh.position.set(0.44, 0.63, 0);
    const hKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8 }));
    hKnob.position.set(0.76, 0.62, 0.07);
    hutDoorPivot.add(hDoorMesh, hKnob);
    hutDoorPivot.rotation.y = -1.35;

    const bedGrp = new THREE.Group(); bedGrp.position.set(0.68, 0.16, -0.45);
    const bFrame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 1.32), logMat); bFrame.position.y = 0.08;
    const bMatt  = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 1.22), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 })); bMatt.position.y = 0.22;
    const bBlanket = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.15, 0.78), new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.78 })); bBlanket.position.set(0, 0.23, 0.20);
    const bPillow = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.10, 0.26), new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.8 })); bPillow.position.set(0, 0.32, -0.42);
    bedGrp.add(bFrame, bMatt, bBlanket, bPillow);

    hutGrp.add(hFloor, hRug, wallBack, wallLeft, wallRight, wallFrontL, wallFrontR, wallFrontTop, roof, roofRim, lantern, hutLight, hutDoorPivot, bedGrp);
    if (W3D && W3D.makeLabelSprite) {
      const hLbl = W3D.makeLabelSprite("SURVIVAL HUT (DOOR & BED)", "rgba(15, 42, 32, 0.90)", "#fef08a");
      hLbl.scale.set(3.2, 0.55, 1); hLbl.position.set(0, 3.6, 0); hutGrp.add(hLbl);
    }
    parentGroup.add(hutGrp);

    surfaces.push({ minX: hutX - hutW / 2 - 0.1, maxX: hutX + hutW / 2 + 0.1, minZ: hutZ - hutD / 2 - 0.1, maxZ: hutZ + hutD / 2 + 0.3, y: 0.16 });
    colliders.push({ minX: hutX - hutW / 2 - 0.12, maxX: hutX + hutW / 2 + 0.12, minZ: hutZ - hutD / 2 - 0.12, maxZ: hutZ - hutD / 2 + 0.12, topY: 3.0, walkableTop: false });
    colliders.push({ minX: hutX - hutW / 2 - 0.12, maxX: hutX - hutW / 2 + 0.12, minZ: hutZ - hutD / 2, maxZ: hutZ + hutD / 2, topY: 3.0, walkableTop: false });
    colliders.push({ minX: hutX + hutW / 2 - 0.12, maxX: hutX + hutW / 2 + 0.12, minZ: hutZ - hutD / 2, maxZ: hutZ + hutD / 2, topY: 3.0, walkableTop: false });
    colliders.push({ minX: hutX - hutW / 2, maxX: hutX - 0.45, minZ: hutZ + hutD / 2 - 0.12, maxZ: hutZ + hutD / 2 + 0.12, topY: 3.0, walkableTop: false });
    colliders.push({ minX: hutX + 0.45, maxX: hutX + hutW / 2, minZ: hutZ + hutD / 2 - 0.12, maxZ: hutZ + hutD / 2 + 0.12, topY: 3.0, walkableTop: false });
    const hutDoorCollider = { minX: hutX - 0.46, maxX: hutX + 0.46, minZ: hutZ + hutD / 2 - 0.14, maxZ: hutZ + hutD / 2 + 0.14, topY: 3.0, walkableTop: false };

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

    // 6) === WONDER #1: MYSTERIOUS CENTER CRYSTAL OBELISK SPIRE & FLOATING RUNE STONEHENGE! ===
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
    const obeliskRing1 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.22, 8, 28), new THREE.MeshBasicMaterial({ color: 0xc084fc }));
    obeliskRing1.position.y = 10.5;
    const obeliskRing2 = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.18, 8, 28), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    obeliskRing2.position.y = 10.5; obeliskRing2.rotation.x = Math.PI / 3;
    const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.6, 1.2, 18), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
    spireBase.position.y = 0.6;
    spireGrp.add(spireBase, obeliskCrystal, obeliskBeam, obeliskRing1, obeliskRing2);

    // 7 Floating Ancient Rune Monolith Stones orbiting the Mysterious Center!
    const floatingRunes = [];
    const runeStoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const runeStripMat = new THREE.MeshBasicMaterial({ color: 0x5eead4 });
    for (let r = 0; r < 7; r++) {
      const a = (r / 7) * Math.PI * 2;
      const mg = new THREE.Group();
      const st = new THREE.Mesh(new THREE.BoxGeometry(1.6, 5.2, 1.2), runeStoneMat);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.8, 1.26), runeStripMat);
      mg.add(st, gl);
      mg.position.set(Math.cos(a) * 11.5, 4.5 + (r % 2) * 1.4, Math.sin(a) * 11.5);
      mg.rotation.y = -a;
      spireGrp.add(mg);
      floatingRunes.push({ mesh: mg, baseY: mg.position.y, phase: r * 0.9 });
    }
    if (W3D && W3D.makeLabelSprite) {
      const spLbl = W3D.makeLabelSprite("THE MYSTERIOUS CENTER SPIRE", "rgba(18, 12, 48, 0.90)", "#5eead4");
      spLbl.scale.set(9.5, 1.5, 1); spLbl.position.y = 21.5; spireGrp.add(spLbl);
    }
    parentGroup.add(spireGrp);
    circles.push({ x: spireX, z: spireZ, r: 6.2, topY: 18 });

    // 7) === WONDER #2: COLOSSAL GIANT FRUITS GROVE (STRAWBERRY, WATERMELON, GOLDEN APPLE, MANGO, BERRIES!) ===
    const giantFruits = buildGiantFruitsGrove(parentGroup, circles);

    // 8) === WONDER #3: COLOSSAL SUNKEN TICKING POCKET WATCH & GIANT FAIRY TEACUP! ===
    const watchX = 16, watchZ = -10;
    const watchGrp = new THREE.Group(); watchGrp.position.set(watchX, 0.15, watchZ); watchGrp.rotation.x = -0.18; watchGrp.rotation.z = 0.12;
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const wCase = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 1.1, 28), brassMat);
    const wDial = new THREE.Mesh(new THREE.CircleGeometry(5.1, 28), new THREE.MeshBasicMaterial({ map: makeClockDialTexture() }));
    wDial.rotation.x = -Math.PI / 2; wDial.position.y = 0.57;
    const hourHand = new THREE.Group(); hourHand.position.y = 0.62;
    const hhM = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 2.5), new THREE.MeshBasicMaterial({ color: 0x0f172a })); hhM.position.z = -1.1; hourHand.add(hhM);
    const minHand = new THREE.Group(); minHand.position.y = 0.65;
    const mhM = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 3.8), new THREE.MeshBasicMaterial({ color: 0x1e293b })); mhM.position.z = -1.7; minHand.add(mhM);
    const secHand = new THREE.Group(); secHand.position.y = 0.68;
    const shM = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 4.3), new THREE.MeshBasicMaterial({ color: 0xef4444 })); shM.position.z = -1.9; secHand.add(shM);
    const wCrown = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.22, 8, 16), brassMat); wCrown.position.set(0, 0.2, -6.4);
    watchGrp.add(wCase, wDial, hourHand, minHand, secHand, wCrown);
    parentGroup.add(watchGrp);
    surfaces.push({ minX: watchX - 5.2, maxX: watchX + 5.2, minZ: watchZ - 5.2, maxZ: watchZ + 5.2, y: 0.75 });

    // Giant Tipped Porcelain Teacup spilling Glowing Nectar + Giant Acorn!
    const cupX = -19, cupZ = 4;
    const cupGrp = new THREE.Group(); cupGrp.position.set(cupX, 3.2, cupZ); cupGrp.rotation.z = 1.28; cupGrp.rotation.y = 0.5;
    const porcMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.12 });
    const cupBody = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 2.6, 5.2, 18, 1, true), porcMat); cupBody.material.side = THREE.DoubleSide;
    const cupBot  = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), porcMat); cupBot.rotation.x = Math.PI / 2; cupBot.position.y = -2.6;
    const cupGold = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.18, 8, 20), brassMat); cupGold.rotation.x = Math.PI / 2; cupGold.position.y = 2.6;
    const cupHand = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.26, 8, 14, Math.PI), porcMat); cupHand.position.set(3.6, 0.2, 0); cupHand.rotation.z = -Math.PI / 2;
    cupGrp.add(cupBody, cupBot, cupGold, cupHand);
    parentGroup.add(cupGrp);
    circles.push({ x: cupX, z: cupZ, r: 3.4, topY: 6.5 });

    // 9) === WONDER #4: ANTI-GRAVITY ZERO-G LEVITATION ZONES (3 MYSTIC GLOW RINGS!) ===
    const zeroGZones = [
      { x: -7.5, z: -16.5, r: 3.2 },
      { x: 18.0, z: 2.5, r: 3.2 },
      { x: -16.0, z: 24.0, r: 3.4 }
    ];
    const zeroGRings = [];
    zeroGZones.forEach(zg => {
      const r1 = new THREE.Mesh(new THREE.RingGeometry(zg.r - 0.35, zg.r, 24), new THREE.MeshBasicMaterial({ color: 0xc084fc, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
      r1.rotation.x = -Math.PI / 2; r1.position.set(zg.x, 0.08, zg.z);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(zg.r * 0.85, zg.r * 0.85, 11, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.14, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      col.position.set(zg.x, 5.5, zg.z);
      parentGroup.add(r1, col);
      zeroGRings.push({ ...zg, ring: r1, col });
    });

    // 10) === WONDER #5: BOUNCY GIANT TRAMPOLINE MUSHROOMS (4 SPRINGY LAUNCH CAPS!) ===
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

    // 11) === WONDER #6: LINKED SECRET MIRROR FAIRY PORTALS (INSTANT JUNGLE WARP A <-> B!) ===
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

    // 12) === WONDER #7: MYSTIC HEALING CRYSTAL WELL & GIANT SPIDERWEB DEWDROP ARCH! ===
    const wellPos = { x: 1.5, z: 12.5 };
    const wellRim = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.35, 8, 18), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
    wellRim.rotation.x = Math.PI / 2; wellRim.position.set(wellPos.x, 0.35, wellPos.z);
    const wellPool = new THREE.Mesh(new THREE.CircleGeometry(1.45, 18), new THREE.MeshBasicMaterial({ color: 0x2dd4bf }));
    wellPool.rotation.x = -Math.PI / 2; wellPool.position.set(wellPos.x, 0.38, wellPos.z);
    parentGroup.add(wellRim, wellPool);

    // Giant Silver Spiderweb Archway with Glistening Dewdrops!
    const webGrp = new THREE.Group(); webGrp.position.set(-4, 0, -14);
    const webMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.45 });
    for (let r = 1; r <= 4; r++) {
      const wr = new THREE.Mesh(new THREE.TorusGeometry(r * 1.45, 0.04, 6, 12, Math.PI), webMat);
      wr.position.y = 0.2; webGrp.add(wr);
    }
    for (let s = 0; s <= 6; s++) {
      const a = (s / 6) * Math.PI;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 6.2, 4), webMat);
      spoke.position.set(Math.cos(a) * 3.1, Math.sin(a) * 3.1, 0); spoke.rotation.z = a - Math.PI / 2;
      webGrp.add(spoke);
    }
    parentGroup.add(webGrp);

    // 13) === WONDER #8: 6 HIDDEN COLLECTIBLE MYSTERY RELICS (ANCIENT CRYSTALS — +$2,000 EACH!) ===
    const relicSpots = [
      { x: -21, z: 21, title: "Strawberry Dew Crystal", lore: "A glowing drop of Giant Strawberry Nectar!" },
      { x: 26, z: 11, title: "Emerald Melon Shard", lore: "Radiates ancient Miniature Jungle energy!" },
      { x: 16, z: -15, title: "Timeless Watch Gear", lore: "A golden gear from the Sunken Pocket Watch!" },
      { x: 0, z: -19, title: "Obelisk Rune Core", lore: "Hums with the voice of the Mysterious Center!" },
      { x: -24, z: -18, title: "Mango Sun Pearl", lore: "Warm golden light of the Tiny Forest!" },
      { x: -18, z: 8, title: "Fairy Teacup Gem", lore: "A shimmering sapphire left by forest spirits!" }
    ];
    const mysteryRelics = [];
    const relicGeo = new THREE.OctahedronGeometry(0.45, 0);
    const relicMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    relicSpots.forEach((rs, idx) => {
      const rg = new THREE.Group(); rg.position.set(rs.x, 0.72, rs.z);
      const gem = new THREE.Mesh(relicGeo, relicMat);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 16), new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide }));
      halo.rotation.x = -Math.PI / 2; halo.position.y = -0.64;
      rg.add(gem, halo);
      parentGroup.add(rg);
      mysteryRelics.push({ ...rs, id: "relic_" + idx, found: false, group: rg, gem });
    });

    // 14) === WONDER #9: 6 PLAYFUL PHANTOM SPIRIT WISPS + FALLING SHOOTING STAR SPORES! ===
    const wisps = [];
    const wispCols = [0x22d3ee, 0xf472b6, 0xfacc15, 0x4ade80, 0xc084fc, 0x38bdf8];
    for (let w = 0; w < 6; w++) {
      const a = (w / 6) * Math.PI * 2;
      const wx = Math.cos(a) * (14 + w * 4), wz = Math.sin(a) * (14 + w * 4);
      const wm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), new THREE.MeshBasicMaterial({ color: wispCols[w] }));
      wm.position.set(wx, 1.4, wz);
      parentGroup.add(wm);
      wisps.push({ x: wx, y: 1.4, z: wz, phase: w * 1.5, mesh: wm });
    }

    const shootingStars = [];
    const ssGeo = new THREE.CylinderGeometry(0.05, 0.16, 4.5, 6); ssGeo.rotateZ(Math.PI / 4);
    const ssMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 });
    for (let s = 0; s < 5; s++) {
      const sm = new THREE.Mesh(ssGeo, ssMat);
      const sx = (Math.random() - 0.5) * 140, sy = 35 + Math.random() * 45, sz = (Math.random() - 0.5) * 140;
      sm.position.set(sx, sy, sz);
      parentGroup.add(sm);
      shootingStars.push({ mesh: sm, vx: 0.45 + Math.random() * 0.3, vy: -0.35 - Math.random() * 0.2, vz: (Math.random() - 0.5) * 0.4 });
    }

    // 15) === WONDER #10: COLOSSAL PEACEFUL GENTLE-GIANT MONSTERS WANDERING THE JUNGLE! ===
    const gentleGiants = [];
    // Titan 1: 22m Ancient Moss Golem wandering outer emerald circle
    const golemMesh = createMossGolemTitanMesh();
    golemMesh.position.set(-42, 0, -12);
    parentGroup.add(golemMesh);
    gentleGiants.push({ type: "golem", name: "Ancient Moss Golem Titan", mesh: golemMesh, orbitR: 46, angle: 2.8, speed: 0.0022, phase: 0 });

    // Titan 2: 18m Mystical Crystal-Antler Spirit Stag wandering east-south circle
    const stagMesh = createSpiritStagGiantMesh();
    stagMesh.position.set(40, 0, -28);
    parentGroup.add(stagMesh);
    gentleGiants.push({ type: "stag", name: "Crystal-Antler Spirit Stag", mesh: stagMesh, orbitR: 48, angle: 0.6, speed: -0.0028, phase: 1.4 });

    // Titans 3-5: 3 Floating Bioluminescent Sky-Jellyfish Leviathans drifting overhead!
    [[0x22d3ee, 28, 22, 0.5], [0xc084fc, 38, 26, 2.6], [0xf472b6, 52, 24, 4.7]].forEach((jf, idx) => {
      const jm = createSkyJellyfishMesh(jf[0]);
      jm.position.set(Math.cos(jf[3]) * jf[1], jf[2], Math.sin(jf[3]) * jf[1]);
      parentGroup.add(jm);
      gentleGiants.push({ type: "jelly", name: "Sky-Jellyfish Leviathan", mesh: jm, orbitR: jf[1], baseY: jf[2], angle: jf[3], speed: 0.0024 * (idx % 2 === 0 ? 1 : -1), phase: idx * 2.1 });
    });

    // 16) COLOSSAL TOWERING GIANT GRASS BLADES (InstancedMesh = 1 Draw Call!)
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
    for (let i = 0; i < 230; i++) {
      const ang = (i * 2.39996) + (i % 7) * 0.1;
      const r = 11 + Math.sqrt(i / 230) * (worldRadius - 15);
      const gx = Math.cos(ang) * r, gz = Math.sin(ang) * r;
      if (Math.hypot(gx - hutX, gz - hutZ) < 6.0 || Math.hypot(gx - pondX, gz - pondZ) < pondR + 1.5 || Math.hypot(gx - spireX, gz - spireZ) < 13.5) continue;
      dummy.position.set(gx, 0, gz);
      dummy.rotation.set((i % 3) * 0.05, ang + i, 0);
      const sc = 0.65 + (i % 5) * 0.28;
      dummy.scale.set(sc, sc * (0.8 + (i % 4) * 0.22), sc);
      dummy.updateMatrix();
      grassMats.push(dummy.matrix.clone());
    }
    if (grassMats.length && typeof THREE.InstancedMesh !== "undefined") {
      const gInst = new THREE.InstancedMesh(bladeGeo, giantGrassMat, grassMats.length);
      for (let i = 0; i < grassMats.length; i++) gInst.setMatrixAt(i, grassMats[i]);
      gInst.instanceMatrix.needsUpdate = true;
      parentGroup.add(gInst);
    }

    // 17) COLOSSAL GLOWING BIOLUMINESCENT FAIRY MUSHROOMS
    const mushStyles = [
      { cap: "#06b6d4", spot: "#e0f2fe", glow: 0x0891b2 },
      { cap: "#ec4899", spot: "#fce7f3", glow: 0xbe185d },
      { cap: "#8b5cf6", spot: "#ede9fe", glow: 0x6d28d9 },
      { cap: "#f59e0b", spot: "#fef3c7", glow: 0xb45309 }
    ];
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85, envMapIntensity: 0.10 });
    const mushCapMats = mushStyles.map(ms => new THREE.MeshStandardMaterial({
      map: makeMushroomCapTexture(ms.cap, ms.spot),
      emissive: new THREE.Color(ms.glow), emissiveIntensity: 0.42, roughness: 0.45, envMapIntensity: 0.22
    }));
    const mushCoords = [
      [-6.5, 4.5, 1.3], [14.5, 24.0, 1.8], [-32.0, -4.0, 2.2],
      [34.0, -6.0, 2.1], [-12.0, 38.0, 1.9], [36.0, 24.0, 2.3],
      [-38.0, -28.0, 2.5], [44.0, 4.0, 2.0], [-30.0, 34.0, 2.2], [44.0, -34.0, 2.6]
    ];
    mushCoords.forEach((mc, idx) => {
      const sc = mc[2], stemH = 3.2 * sc;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * sc, 0.72 * sc, stemH, 10), stemMat);
      st.position.set(mc[0], stemH / 2, mc[1]); st.castShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.1 * sc, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mushCapMats[idx % mushCapMats.length]);
      cap.position.set(mc[0], stemH - 0.1 * sc, mc[1]);
      parentGroup.add(st, cap);
      circles.push({ x: mc[0], z: mc[1], r: 0.75 * sc, topY: stemH + 1.5 });
    });

    // 18) FLOATING FIREFLY SPORES
    const spPos = [];
    for (let i = 0; i < 360; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 98;
      spPos.push(Math.cos(a) * r, 0.4 + Math.random() * 16, Math.sin(a) * r);
    }
    const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute("position", new THREE.Float32BufferAttribute(spPos, 3));
    const spores = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0x6ee7b7, size: 0.36, transparent: true, opacity: 0.88 }));
    parentGroup.add(spores);

    // 19) LIVING MINIATURE CREATURES: 6 ANTS, 4 FLYABLE BEES, 3 MINI HORSES & 6 BEETLES!
    const ants = [];
    const antColors = [0x6b1e0e, 0x4a1208, 0x7c2d12, 0x3b0e08, 0x5c190c, 0x6b1e0e];
    for (let i = 0; i < 6; i++) {
      const aMesh = createGiantAntMesh(antColors[i % antColors.length]);
      const aa = (i / 6) * Math.PI * 2;
      const ax = -2.5 + Math.cos(aa) * (4.5 + (i % 2) * 3.5);
      const az = 3.5 + Math.sin(aa) * (4.5 + (i % 2) * 3.5);
      aMesh.position.set(ax, 0, az); parentGroup.add(aMesh);
      ants.push({ id: "ant_" + i, name: `Worker Ant #${i + 1}`, type: "ant", x: ax, y: 0, z: az, rotY: aa, bankRoll: 0, vx: Math.cos(aa) * 0.05, vz: Math.sin(aa) * 0.05, phase: i * 1.3, gatherTarget: null, mesh: aMesh });
    }

    const bees = [];
    const beeCoords = [[-4.2, 0.9, 6.2], [11.5, 1.1, -2.5], [-10.5, 1.2, -3.0], [2.0, 1.0, 14.0]];
    beeCoords.forEach((bc, i) => {
      const bMesh = createGiantBeeMesh(); bMesh.position.set(bc[0], bc[1], bc[2]); parentGroup.add(bMesh);
      bees.push({ id: "bee_" + i, name: `Jungle Bee #${i + 1}`, type: "bee", x: bc[0], y: bc[1], z: bc[2], homeX: bc[0], homeZ: bc[2], rotY: i * 1.5, bankRoll: 0, pitch: 0, phase: i * 2.1, mesh: bMesh });
    });

    const horses = [];
    const horseSpecs = [
      { x: 13.0, z: 7.5, coat: 0x92400e, mane: 0x1c1917, name: "Chestnut Mini Horse" },
      { x: -8.5, z: 12.5, coat: 0xf8fafc, mane: 0xfacc15, name: "Mystic White Pony" },
      { x: 3.5, z: -12.0, coat: 0x27272a, mane: 0x38bdf8, name: "Shadow Forest Pony" }
    ];
    horseSpecs.forEach((hs, i) => {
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
      pocketWatch: { hourHand, minHand, secHand },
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
        bedPos: { x: hutX + 0.68, y: 0.44, z: hutZ - 0.45 },
        doorPivot: hutDoorPivot,
        doorCollider: hutDoorCollider,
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
