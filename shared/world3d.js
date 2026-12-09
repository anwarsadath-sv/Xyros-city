
// ============================================================
// ANWAR'S XYROX CITY v7 HYPER EDITION — 3D WORLD, CHUNK STREAMER,
// SCULPTED BUGATTI/BIKES/WEAPONS, AUTO HELMET, EDITABLE HOMES & AIRPORT
// ============================================================

window.XyroxWorld3D = (function() {

  function makeFloorMaps(style) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 256; b.height = 256;
    const bx = b.getContext("2d");
    bx.fillStyle = "#b0b0b0"; bx.fillRect(0, 0, 256, 256);

    if (style === "marble") {
      x.fillStyle = "#f8fafc"; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = "#cbd5e1"; x.lineWidth = 3; bx.strokeStyle = "#404040"; bx.lineWidth = 3;
      for (let i = 0; i < 256; i += 64) {
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke();
        x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke();
        bx.beginPath(); bx.moveTo(i, 0); bx.lineTo(i, 256); bx.stroke();
        bx.beginPath(); bx.moveTo(0, i); bx.lineTo(256, i); bx.stroke();
      }
      x.strokeStyle = "rgba(148,163,184,0.32)"; x.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        x.beginPath(); x.moveTo(Math.random() * 256, Math.random() * 256);
        x.bezierCurveTo(Math.random() * 256, Math.random() * 256, Math.random() * 256, Math.random() * 256, Math.random() * 256, Math.random() * 256);
        x.stroke();
      }
    } else if (style === "dark_marble") {
      x.fillStyle = "#0b1120"; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = "rgba(56,189,248,0.4)"; x.lineWidth = 2;
      for (let i = 0; i < 256; i += 64) {
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke();
        x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke();
      }
    } else if (style === "wood") {
      x.fillStyle = "#92400e"; x.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 32) {
        x.fillStyle = y % 64 === 0 ? "#a16207" : "#854d0e"; x.fillRect(0, y, 256, 30);
        x.fillStyle = "#451a03"; x.fillRect(0, y + 30, 256, 2); bx.fillStyle = "#303030"; bx.fillRect(0, y + 30, 256, 2);
      }
    } else if (style === "checker") {
      for (let r = 0; r < 4; r++) for (let col = 0; col < 4; col++) {
        x.fillStyle = (r + col) % 2 === 0 ? "#f1f5f9" : "#111827"; x.fillRect(col * 64, r * 64, 64, 64);
      }
    } else if (style === "airport") {
      x.fillStyle = "#e2e8f0"; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = "#94a3b8"; x.lineWidth = 2;
      for (let i = 0; i < 256; i += 32) { x.strokeRect(i, 0, 32, 256); x.strokeRect(0, i, 256, 32); }
      x.fillStyle = "rgba(56,189,248,0.14)"; x.fillRect(110, 0, 36, 256);
    } else {
      x.fillStyle = "#334155"; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = "#475569"; x.lineWidth = 2;
      for (let i = 0; i < 256; i += 64) { x.strokeRect(i, 0, 64, 256); x.strokeRect(0, i, 256, 64); }
    }
    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b);
    [map, bump].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); });
    return { map, bump };
  }

  function makeSkylineViewTexture(isNight = false, isHyper = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");
    const grad = x.createLinearGradient(0, 0, 0, 256);
    if (isHyper) {
      grad.addColorStop(0, "#090424"); grad.addColorStop(0.55, "#3b0764"); grad.addColorStop(1, "#0284c7");
    } else if (isNight) {
      grad.addColorStop(0, "#020617"); grad.addColorStop(0.55, "#1e1b4b"); grad.addColorStop(1, "#0f172a");
    } else {
      grad.addColorStop(0, "#0284c7"); grad.addColorStop(0.5, "#7dd3fc"); grad.addColorStop(0.84, "#fde68a"); grad.addColorStop(1, "#0ea5e9");
    }
    x.fillStyle = grad; x.fillRect(0, 0, 512, 256);
    x.fillStyle = isNight ? "#e2e8f0" : "#fef08a";
    x.beginPath(); x.arc(410, 62, 24, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 28; i++) {
      const bw = 15 + (i * 7) % 24, bh = 45 + (i * 31) % 116, bx = i * 19;
      x.fillStyle = isHyper || isNight ? "#0f172a" : "#1e3a5f"; x.fillRect(bx, 220 - bh, bw, bh);
      x.fillStyle = isHyper ? (i % 2 === 0 ? "#38bdf8" : "#f0abfc") : isNight ? "#facc15" : "#bae6fd";
      for (let wy = 228 - bh; wy < 212; wy += 9) {
        for (let wx = bx + 3; wx < bx + bw - 4; wx += 6) if ((wx + wy) % 3 !== 0) x.fillRect(wx, wy, 3, 5);
      }
    }
    x.fillStyle = isHyper ? "#0ea5e9" : isNight ? "#0c4a6e" : "#0ea5e9"; x.fillRect(0, 220, 512, 36);
    return new THREE.CanvasTexture(c);
  }

  function makeFacadeMaps(baseHex, nightGlow = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");
    const rm = document.createElement("canvas"); rm.width = 512; rm.height = 512;
    const rx = rm.getContext("2d");
    const hexStr = typeof baseHex === "string" ? baseHex : "#" + baseHex.toString(16).padStart(6, "0");

    x.fillStyle = hexStr; x.fillRect(0, 0, 512, 512);
    bx.fillStyle = "#c8c8c8"; bx.fillRect(0, 0, 512, 512);
    rx.fillStyle = "#c4c4c4"; rx.fillRect(0, 0, 512, 512);
    const ao = x.createLinearGradient(0, 0, 0, 512);
    ao.addColorStop(0.0, "rgba(255,255,255,0.16)"); ao.addColorStop(0.1, "rgba(255,255,255,0)");
    ao.addColorStop(0.88, "rgba(0,0,0,0)"); ao.addColorStop(1.0, "rgba(0,0,0,0.28)");
    x.fillStyle = ao; x.fillRect(0, 0, 512, 512);

    // Subtle architectural panel seams
    for (let y = 0; y < 512; y += 170) {
      x.fillStyle = "rgba(0,0,0,0.16)"; x.fillRect(0, y, 512, 6);
      x.fillStyle = "rgba(255,255,255,0.16)"; x.fillRect(0, y + 6, 512, 4);
      bx.fillStyle = "#484848"; bx.fillRect(0, y, 512, 6);
    }

    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 3; col++) {
        const wx = 34 + col * 156, wy = 30 + r * 162, ww = 116, wh = 108;
        bx.fillStyle = "#1a1a1a"; bx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        bx.fillStyle = "#7a7a7a"; bx.fillRect(wx + 6, wy + 6, ww - 12, wh - 12);
        rx.fillStyle = "#181818"; rx.fillRect(wx + 6, wy + 6, ww - 12, wh - 12);
        x.fillStyle = "rgba(0,0,0,0.22)"; x.fillRect(wx + 4, wy + wh + 4, ww, 8);
        x.fillStyle = "#0f172a"; x.fillRect(wx, wy, ww, wh);
        x.fillStyle = "#e2e8f0"; x.fillRect(wx - 4, wy + wh - 2, ww + 8, 8); // Crisp stone sill!

        const isLit = nightGlow && ((r * 3 + col) % 2 === 0 || (r === 1 && col === 1));
        if (isLit) {
          const g = x.createLinearGradient(wx, wy, wx, wy + wh);
          g.addColorStop(0, "#fffbeb"); g.addColorStop(0.55, "#fde047"); g.addColorStop(1, "#f59e0b");
          x.fillStyle = g; x.fillRect(wx + 6, wy + 6, ww - 12, wh - 12);
          // Warm interior ceiling lamp silhouette & curtains
          x.fillStyle = "rgba(180,83,9,0.24)"; x.fillRect(wx + 6, wy + 6, 18, wh - 12); x.fillRect(wx + ww - 24, wy + 6, 18, wh - 12);
        } else {
          const g = x.createLinearGradient(wx, wy, wx + ww, wy + wh);
          if (nightGlow) {
            g.addColorStop(0, "#1e293b"); g.addColorStop(0.5, "#0f172a"); g.addColorStop(1, "#020617");
          } else {
            g.addColorStop(0, "#f0f9ff"); g.addColorStop(0.45, "#38bdf8"); g.addColorStop(1, "#075985");
          }
          x.fillStyle = g; x.fillRect(wx + 6, wy + 6, ww - 12, wh - 12);
          // Diagonal sky glint & subtle Venetian blinds
          x.fillStyle = nightGlow ? "rgba(148,163,184,0.12)" : "rgba(255,255,255,0.48)";
          x.beginPath(); x.moveTo(wx + 6, wy + 6); x.lineTo(wx + 74, wy + 6); x.lineTo(wx + 6, wy + 74); x.fill();
          x.fillStyle = "rgba(15,23,42,0.14)"; x.fillRect(wx + 6, wy + 6, ww - 12, 24);
        }
        // Brushed dark mullions
        x.fillStyle = "#1e293b"; x.fillRect(wx + ww / 2 - 3, wy, 6, wh); x.fillRect(wx, wy + wh / 2 - 3, ww, 6);
      }
    }
    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b), rough = new THREE.CanvasTexture(rm);
    map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
    return { map, bump, rough };
  }

  function makeSignTexture(text, bgHex = "#0b1120", fgHex = "#facc15") {
    const c = document.createElement("canvas"); c.width = 512; c.height = 96;
    const x = c.getContext("2d");
    x.fillStyle = bgHex; x.fillRect(0, 0, 512, 96);
    x.strokeStyle = fgHex; x.lineWidth = 8; x.strokeRect(4, 4, 504, 88);
    x.fillStyle = fgHex; x.font = "900 35px 'Segoe UI', sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(text.slice(0, 24), 256, 50);
    return new THREE.CanvasTexture(c);
  }

  function makeLabelSprite(text, bgColor = "rgba(6,11,24,0.86)", textColor = "#facc15") {
    const c = document.createElement("canvas"); c.width = 512; c.height = 84;
    const x = c.getContext("2d");
    x.fillStyle = bgColor; x.fillRect(10, 12, 492, 60);
    x.strokeStyle = "#38bdf8"; x.lineWidth = 4; x.strokeRect(10, 12, 492, 60);
    x.fillStyle = textColor; x.font = "800 25px 'Segoe UI', sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(text.slice(0, 32), 256, 43);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
    sp.scale.set(15, 2.4, 1);
    return sp;
  }

  // ---------------- HD CLEAR FACE (MALE, FEMALE & BABY) + GLASSES + HELMET ----------------
  function makeClearFaceTexture(skinHex = "#f4be96", hasBeard = false, eyeColor = "#1e293b", gender = "male") {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const isFemale = (gender === "female");
    const isBaby = (gender === "baby");
    const bg = x.createRadialGradient(128, 120, 25, 128, 128, 150);
    bg.addColorStop(0, skinHex); bg.addColorStop(1, isFemale || isBaby ? "#e3ab86" : "#d99b72");
    x.fillStyle = bg; x.fillRect(0, 0, 256, 256);

    x.fillStyle = isBaby ? "rgba(244, 114, 182, 0.32)" : isFemale ? "rgba(244, 114, 182, 0.24)" : "rgba(239, 100, 100, 0.14)";
    x.beginPath(); x.arc(62, 156, isBaby ? 28 : 24, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(194, 156, isBaby ? 28 : 24, 0, Math.PI * 2); x.fill();

    // Eyebrows
    x.fillStyle = "#1c1917";
    if (isFemale) {
      x.lineWidth = 6; x.strokeStyle = "#1c1917"; x.lineCap = "round";
      x.beginPath(); x.moveTo(46, 82); x.quadraticCurveTo(76, 68, 104, 80); x.stroke();
      x.beginPath(); x.moveTo(152, 80); x.quadraticCurveTo(180, 68, 210, 82); x.stroke();
    } else if (!isBaby) {
      x.fillRect(48, 74, 56, 11); x.fillRect(152, 74, 56, 11);
    }

    // Eyes (+ Lashes for Female, Big Sparkles for Baby!)
    [76, 180].forEach(ex => {
      const rx = isBaby ? 26 : 22, ry = isBaby ? 22 : isFemale ? 18 : 16;
      x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(ex, 114, rx, ry, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#1c1917"; x.lineWidth = isFemale ? 4 : 3; x.stroke();
      x.fillStyle = eyeColor; x.beginPath(); x.arc(ex, 114, isBaby ? 14 : 11, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#09090b"; x.beginPath(); x.arc(ex, 114, isBaby ? 8 : 6, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff"; x.beginPath(); x.arc(ex - 5, 108, isBaby ? 5 : 3.6, 0, Math.PI * 2); x.fill();
      if (isFemale) {
        x.strokeStyle = "#09090b"; x.lineWidth = 3.5;
        const dir = ex < 128 ? -1 : 1;
        x.beginPath(); x.moveTo(ex + dir * 20, 105); x.lineTo(ex + dir * 29, 98); x.stroke();
        x.beginPath(); x.moveTo(ex + dir * 22, 112); x.lineTo(ex + dir * 30, 108); x.stroke();
      }
    });

    if (!isBaby) {
      x.fillStyle = "rgba(120, 60, 30, 0.2)";
      x.beginPath(); x.moveTo(128, 110); x.lineTo(120, 148); x.lineTo(136, 148); x.closePath(); x.fill();
    }

    if (hasBeard && !isFemale && !isBaby) {
      x.fillStyle = "rgba(24, 24, 27, 0.8)";
      x.beginPath(); x.moveTo(42, 178); x.quadraticCurveTo(128, 250, 214, 178); x.lineTo(214, 256); x.lineTo(42, 256); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(92, 178); x.quadraticCurveTo(128, 166, 164, 178); x.lineTo(160, 188); x.quadraticCurveTo(128, 178, 96, 188); x.closePath(); x.fill();
    }

    if (isFemale) {
      // Glossy Rose-Pink Lips
      x.fillStyle = "#e11d48";
      x.beginPath(); x.moveTo(96, 194); x.quadraticCurveTo(128, 214, 160, 194); x.quadraticCurveTo(128, 184, 96, 194); x.fill();
      x.fillStyle = "rgba(255,255,255,0.45)";
      x.beginPath(); x.ellipse(128, 199, 10, 3, 0, 0, Math.PI * 2); x.fill();
    } else if (isBaby) {
      // Adorable wide happy baby smile
      x.strokeStyle = "#be123c"; x.lineWidth = 6; x.lineCap = "round";
      x.beginPath(); x.moveTo(100, 188); x.quadraticCurveTo(128, 216, 156, 188); x.stroke();
    } else {
      x.strokeStyle = "#7c2d12"; x.lineWidth = 5; x.lineCap = "round";
      x.beginPath(); x.moveTo(98, 194); x.quadraticCurveTo(128, 210, 158, 194); x.stroke();
      x.fillStyle = "#ffffff";
      x.beginPath(); x.moveTo(106, 196); x.quadraticCurveTo(128, 206, 150, 196); x.closePath(); x.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  function createGlassesMesh(styleId) {
    const grp = new THREE.Group();
    if (!styleId || styleId === "none") return grp;
    const spec = (window.XYROX_DATA.GLASSES || []).find(g => g.id === styleId) || window.XYROX_DATA.GLASSES[0];
    const frameMat = new THREE.MeshStandardMaterial({ color: spec.frameHex, metalness: 0.88, roughness: 0.16 });
    const lensMat = new THREE.MeshStandardMaterial({
      color: spec.lensHex, metalness: 0.78, roughness: 0.06,
      transparent: true, opacity: styleId === "gold" ? 0.42 : styleId === "cyber" ? 0.76 : styleId === "cateye" ? 0.72 : 0.88
    });
    if (styleId === "cyber") {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.25, 0.14), lensMat); visor.position.set(0, 0.04, 0.43);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.055, 0.16), frameMat); rim.position.set(0, 0.17, 0.43);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.03, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); glow.position.set(0, 0.16, 0.50);
      grp.add(visor, rim, glow);
    } else if (styleId === "cateye") {
      const lL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.21, 0.07), lensMat); lL.position.set(-0.21, 0.04, 0.43); lL.rotation.z = -0.14;
      const rL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.21, 0.07), lensMat); rL.position.set(0.21, 0.04, 0.43); rL.rotation.z = 0.14;
      const fL = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.05, 0.09), frameMat); fL.position.set(-0.22, 0.14, 0.44); fL.rotation.z = -0.18;
      const fR = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.05, 0.09), frameMat); fR.position.set(0.22, 0.14, 0.44); fR.rotation.z = 0.18;
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.08), frameMat); br.position.set(0, 0.08, 0.44);
      const aL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.64), frameMat); aL.position.set(-0.42, 0.09, 0.12);
      const aR = aL.clone(); aR.position.x = 0.42;
      grp.add(lL, rL, fL, fR, br, aL, aR);
    } else {
      const lL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.23, 0.07), lensMat); lL.position.set(-0.21, 0.03, 0.43);
      const rL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.23, 0.07), lensMat); rL.position.set(0.21, 0.03, 0.43);
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.07), frameMat); br.position.set(0, 0.07, 0.44);
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.042, 0.08), frameMat); top.position.set(0, 0.14, 0.44);
      const aL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.64), frameMat); aL.position.set(-0.42, 0.06, 0.12);
      const aR = aL.clone(); aR.position.x = 0.42;
      grp.add(lL, rL, br, top, aL, aR);
    }
    return grp;
  }

  function createRacingHelmetMesh(accentHex = 0x38bdf8) {
    const grp = new THREE.Group();
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.72, roughness: 0.18 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: accentHex, metalness: 0.7, roughness: 0.2 });
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, metalness: 0.95, roughness: 0.04, transparent: true, opacity: 0.88 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), shellMat); dome.position.set(0, 0.1, 0);
    const chin = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.42, 0.88), shellMat); chin.position.set(0, -0.22, 0.18);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.36, 0.46), visorMat); visor.position.set(0, 0.06, 0.42);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.82, 1.38), stripeMat); stripe.position.set(0, 0.36, -0.02);
    grp.add(dome, chin, visor, stripe);
    grp.visible = false;
    return grp;
  }

  function createDetailedWeaponMesh(weaponId) {
    if (weaponId && weaponId.startsWith("chem_") && window.XyroxBioMorph && window.XyroxBioMorph.createBioDartGunMesh) {
      const cid = weaponId.slice(5);
      const ser = cid === "antidote" ? null : window.XyroxBioMorph.getSerum(cid);
      return window.XyroxBioMorph.createBioDartGunMesh(cid === "antidote" ? 0xfacc15 : (ser ? ser.liquidHex : 0x4ade80));
    }
    const grp = new THREE.Group();
    if (!weaponId || weaponId === "fists") return grp;
    const steel = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.5, roughness: 0.5 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 });
    const olive = new THREE.MeshStandardMaterial({ color: 0x365314, metalness: 0.35, roughness: 0.5 });
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const flashMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    let muzzleZ = 0.65;
    if (weaponId === "pistol") {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.64), steel); slide.position.set(0, 0.08, 0.22);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.18, 8), dark); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.09, 0.56);
      const redDot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.12), dark); redDot.position.set(0, 0.19, 0.14);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.32, 0.16), dark); grip.position.set(0, -0.10, -0.01); grip.rotation.x = 0.22;
      grp.add(slide, barrel, redDot, grip);
      muzzleZ = 0.68;
    } else if (weaponId === "ak47") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.74), steel); body.position.set(0, 0.06, 0.22);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.76, 8), steel); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.09, 0.90);
      const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.40), wood); handguard.position.set(0, 0.05, 0.70);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.20, 0.48), wood); stock.position.set(0, -0.01, -0.34); stock.rotation.x = -0.10;
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.38, 0.16), dark); mag.position.set(0, -0.18, 0.40); mag.rotation.x = 0.28;
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.12), wood); grip.position.set(0, -0.12, 0.02); grip.rotation.x = -0.20;
      // Tactical 4x Optical Scope mounted cleanly on receiver rail!
      const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.38, 10), dark); scopeTube.rotation.x = Math.PI / 2; scopeTube.position.set(0, 0.22, 0.22);
      const scopeLens = new THREE.Mesh(new THREE.CircleGeometry(0.044, 10), lensMat); scopeLens.position.set(0, 0.22, 0.415);
      grp.add(body, barrel, handguard, stock, mag, grip, scopeTube, scopeLens);
      muzzleZ = 1.32;
    } else if (weaponId === "rpg") {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.62, 10), olive); tube.rotation.x = Math.PI / 2; tube.position.set(0, 0.14, 0.22);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.46, 10), olive); cone.rotation.x = Math.PI / 2; cone.position.set(0, 0.14, 1.22);
      const optic = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.20), dark); optic.position.set(-0.11, 0.22, 0.36);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.28, 0.12), dark); grip.position.set(0, -0.06, 0.30);
      grp.add(tube, cone, optic, grip);
      muzzleZ = 1.48;
    }
    const mFlash = new THREE.Mesh(new THREE.DodecahedronGeometry(0.20, 0), flashMat);
    mFlash.position.set(0, 0.10, muzzleZ);
    mFlash.visible = false;
    grp.add(mFlash);
    grp.userData.muzzleFlash = mFlash;
    return grp;
  }

  // ---------------- v21.4 CLASSIC v20 BOXY SHOE, WATCH & HAIR BUILDERS ----------------
  function build3DShoe(shoeId, shoeColorHex, legW, isFemale) {
    const grp = new THREE.Group();
    const upperMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(shoeColorHex || (isFemale ? "#be123c" : "#09090b")), roughness: 0.32, metalness: (shoeId === "heels" || shoeId === "loafer") ? 0.28 : 0.06 });
    const soleMat = new THREE.MeshStandardMaterial({ color: (shoeId === "boots" || shoeId === "heels" || shoeId === "loafer") ? 0x09090b : 0xf8fafc, roughness: 0.4 });
    const accentMat = new THREE.MeshStandardMaterial({ color: (shoeId === "loafer" || shoeId === "ankle_boot") ? 0xfacc15 : 0x38bdf8, metalness: 0.72, roughness: 0.22 });
    const laceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });

    if (shoeId === "heels") {
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.02, 0.16, 0.52), upperMat); shoe.position.set(0, -1.03, 0.10);
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.11), soleMat); heel.position.set(0, -1.07, -0.11);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.02, 0.05, 0.40), soleMat); sole.position.set(0, -1.14, 0.16);
      grp.add(shoe, heel, sole);
    } else if (shoeId === "boots" || shoeId === "ankle_boot") {
      const shaftH = shoeId === "boots" ? 0.42 : 0.28;
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.04, shaftH, legW + 0.04), upperMat); shaft.position.set(0, -0.96 + shaftH * 0.38, 0);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.05, 0.22, 0.62), upperMat); foot.position.set(0, -1.05, 0.08);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.08, 0.10, 0.66), soleMat); sole.position.set(0, -1.14, 0.08);
      const zip = new THREE.Mesh(new THREE.BoxGeometry(0.04, shaftH * 0.7, 0.06), accentMat); zip.position.set((legW + 0.05) / 2, -0.95 + shaftH * 0.35, 0.02);
      grp.add(shaft, foot, sole, zip);
    } else if (shoeId === "platform" || shoeId === "chunky") {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.05, 0.22, 0.60), upperMat); upper.position.set(0, -1.00, 0.08);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.09, 0.14, 0.68), soleMat); sole.position.set(0, -1.12, 0.09);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.07, 0.06, 0.36), accentMat); stripe.position.set(0, -0.99, 0.08);
      const laces = new THREE.Mesh(new THREE.BoxGeometry(legW * 0.55, 0.04, 0.22), laceMat); laces.position.set(0, -0.89, 0.16);
      grp.add(upper, sole, stripe, laces);
    } else if (shoeId === "runner" || shoeId === "runner_f") {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.04, 0.20, 0.62), upperMat); upper.position.set(0, -1.04, 0.09);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.07, 0.09, 0.67), soleMat); sole.position.set(0, -1.14, 0.09);
      const airPod = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.08, 0.06, 0.20), accentMat); airPod.position.set(0, -1.12, -0.08);
      const laces = new THREE.Mesh(new THREE.BoxGeometry(legW * 0.55, 0.04, 0.22), laceMat); laces.position.set(0, -0.93, 0.17);
      grp.add(upper, sole, airPod, laces);
    } else if (shoeId === "hightop") {
      const collar = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.04, 0.26, legW + 0.04), upperMat); collar.position.set(0, -0.90, 0.01);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.05, 0.22, 0.60), upperMat); upper.position.set(0, -1.05, 0.08);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.07, 0.09, 0.65), soleMat); sole.position.set(0, -1.14, 0.08);
      const laces = new THREE.Mesh(new THREE.BoxGeometry(legW * 0.55, 0.04, 0.22), laceMat); laces.position.set(0, -0.94, 0.16);
      grp.add(collar, upper, sole, laces);
    } else if (shoeId === "loafer" || shoeId === "flats") {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.03, 0.18, 0.58), upperMat); upper.position.set(0, -1.07, 0.08);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.05, 0.06, 0.61), soleMat); sole.position.set(0, -1.15, 0.08);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(legW * 0.6, 0.05, 0.10), accentMat); buckle.position.set(0, -0.97, 0.20);
      grp.add(upper, sole, buckle);
    } else {
      // Exact Original v20 Classic Sneakers + White Midsole!
      const lShoe = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.04, 0.22, 0.6), upperMat); lShoe.position.set(0, -1.06, 0.08);
      const lSole = new THREE.Mesh(new THREE.BoxGeometry(legW + 0.06, 0.08, 0.64), soleMat); lSole.position.set(0, -1.14, 0.08);
      grp.add(lShoe, lSole);
    }
    return grp;
  }

  function build3DWatch(watchId, armW) {
    const grp = new THREE.Group();
    if (!watchId || watchId === "none") return grp;
    const isSmart = (watchId === "smart" || watchId === "smart_f" || watchId === "sport_band");
    const isRose = (watchId === "rose_slim");
    const isDiamond = (watchId === "diamond_bangle");
    const isGold = (watchId === "gold_chrono" || watchId === "gold_mini");
    const isSilver = (watchId === "silver_diver");

    const strapCol = isGold ? 0xfacc15 : isRose ? 0xf472b6 : isDiamond ? 0xe2e8f0 : isSilver ? 0x94a3b8 : watchId === "smart_f" ? 0xf9a8d4 : 0x111827;
    const strapMat = new THREE.MeshStandardMaterial({
      color: strapCol,
      metalness: (isGold || isRose || isDiamond || isSilver) ? 0.88 : 0.18,
      roughness: (isGold || isRose || isDiamond || isSilver) ? 0.18 : 0.55
    });
    // Crisp boxy strap hugging the exact v20 boxy wrist!
    const strap = new THREE.Mesh(new THREE.BoxGeometry(armW + 0.05, isRose || isDiamond ? 0.075 : 0.11, armW + 0.05), strapMat);
    strap.position.set(0, -0.84, 0);
    grp.add(strap);

    const bezelCol = isGold ? 0xfde047 : isRose ? 0xfda4af : isDiamond ? 0xffffff : isSilver ? 0x0284c7 : 0x1e293b;
    const caseMesh = new THREE.Mesh(
      isSmart ? new THREE.BoxGeometry(0.08, 0.15, 0.16) : new THREE.CylinderGeometry(0.085, 0.085, 0.07, 12),
      new THREE.MeshStandardMaterial({ color: bezelCol, metalness: 0.86, roughness: 0.16 })
    );
    if (!isSmart) caseMesh.rotation.z = Math.PI / 2;
    caseMesh.position.set(-(armW / 2 + 0.03), -0.84, 0.03);
    grp.add(caseMesh);

    const dialCol = watchId === "smart" ? 0x00e5ff : watchId === "smart_f" ? 0xf472b6 : watchId === "sport_band" ? 0x4ade80 : isSilver ? 0x0ea5e9 : 0xfefce8;
    const dialMat = isSmart
      ? new THREE.MeshBasicMaterial({ color: dialCol })
      : new THREE.MeshStandardMaterial({ color: dialCol, metalness: 0.35, roughness: 0.15, emissive: isDiamond ? 0x93c5fd : 0x000000, emissiveIntensity: isDiamond ? 0.4 : 0 });
    const dial = new THREE.Mesh(
      isSmart ? new THREE.BoxGeometry(0.03, 0.11, 0.12) : new THREE.CylinderGeometry(0.064, 0.064, 0.03, 12),
      dialMat
    );
    if (!isSmart) dial.rotation.z = Math.PI / 2;
    dial.position.set(-(armW / 2 + 0.06), -0.84, 0.03);
    grp.add(dial);
    return grp;
  }

  function build3DHair(hairId, hairColorHex, isFemale) {
    const grp = new THREE.Group();
    const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairColorHex || (isFemale ? "#291811" : "#18181b")), roughness: 0.62 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.4 });

    // Classic v20 base top hair cap matching 0.84 x 0.86 x 0.84 blocky head
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.92), hairMat); hairTop.position.set(0, 0.46, -0.02);
    const hairFront = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.18, 0.24), hairMat); hairFront.position.set(0, 0.50, 0.34);

    if (isFemale) {
      if (hairId === "ponytail") {
        const tie = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 14), bandMat); tie.position.set(0, 0.30, -0.48); tie.rotation.x = 0.5;
        const pony = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.92, 8), hairMat); pony.position.set(0, -0.12, -0.68); pony.rotation.x = 0.28;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.58, 0.18), hairMat); back.position.set(0, 0.14, -0.44);
        grp.add(hairTop, hairFront, back, tie, pony);
      } else if (hairId === "bob") {
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.84, 0.24), hairMat); back.position.set(0, 0.02, -0.43);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.48), hairMat); sideL.position.set(-0.46, 0.02, -0.08);
        const sideR = sideL.clone(); sideR.position.x = 0.46;
        grp.add(hairTop, hairFront, back, sideL, sideR);
      } else if (hairId === "twin_buns") {
        const bunL = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), hairMat); bunL.position.set(-0.44, 0.58, -0.04);
        const bunR = bunL.clone(); bunR.position.x = 0.44;
        const ringL = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 12), bandMat); ringL.position.set(-0.38, 0.48, -0.04); ringL.rotation.set(Math.PI/2, 0.4, 0);
        const ringR = ringL.clone(); ringR.position.x = 0.38; ringR.rotation.y = -0.4;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.54, 0.18), hairMat); back.position.set(0, 0.12, -0.44);
        grp.add(hairTop, hairFront, back, bunL, bunR, ringL, ringR);
      } else if (hairId === "top_bun") {
        const bun = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), hairMat); bun.position.set(0, 0.70, -0.06);
        const tie = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.04, 8, 12), bandMat); tie.rotation.x = Math.PI / 2; tie.position.set(0, 0.56, -0.06);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.56, 0.18), hairMat); back.position.set(0, 0.12, -0.44);
        grp.add(hairTop, hairFront, back, bun, tie);
      } else if (hairId === "side_sweep") {
        const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.48, 0.26), hairMat); longBack.position.set(0.04, -0.24, -0.44);
        const sweep = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.32, 0.46), hairMat); sweep.position.set(0.44, -0.18, 0.02);
        const topWave = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.28, 0.94), hairMat); topWave.position.set(0.05, 0.48, 0.02);
        grp.add(topWave, longBack, sweep);
      } else if (hairId === "wavy_long") {
        const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.62, 0.28), hairMat); longBack.position.set(0, -0.28, -0.44);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.20, 1.32, 0.46), hairMat); sideL.position.set(-0.46, -0.18, -0.08);
        const sideR = sideL.clone(); sideR.position.x = 0.46;
        grp.add(hairTop, hairFront, longBack, sideL, sideR);
      } else {
        // Exact Original v20 Female Hair (Long Back + Side Strands + Ponytail)!
        const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.55, 0.26), hairMat); longBack.position.set(0, -0.26, -0.44);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 0.44), hairMat); sideL.position.set(-0.46, -0.14, -0.12);
        const sideR = sideL.clone(); sideR.position.x = 0.46;
        const pony = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.85, 8), hairMat); pony.position.set(0, -0.18, -0.68); pony.rotation.x = 0.28;
        grp.add(hairTop, hairFront, longBack, sideL, sideR, pony);
      }
    } else {
      if (hairId === "spiky") {
        for (let i = -2; i <= 2; i++) {
          const sp = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 4), hairMat);
          sp.position.set(i * 0.17, 0.62 + (i === 0 ? 0.05 : 0), 0.10 - Math.abs(i) * 0.06);
          sp.rotation.set(0.20, 0, -i * 0.14);
          grp.add(sp);
        }
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.54, 0.16), hairMat); hairBack.position.set(0, 0.12, -0.44);
        grp.add(hairTop, hairBack);
      } else if (hairId === "messy") {
        const tufts = [[-0.26, 0.54, 0.24], [0, 0.58, 0.28], [0.26, 0.53, 0.20], [-0.28, 0.52, -0.06], [0.24, 0.56, -0.08], [0, 0.58, -0.18]];
        tufts.forEach((t, idx) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), hairMat);
          m.position.set(t[0], t[1], t[2]); m.rotation.set(0.15, idx * 0.4, 0.12 * (idx % 2 ? 1 : -1));
          grp.add(m);
        });
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.54, 0.16), hairMat); hairBack.position.set(0, 0.12, -0.44);
        grp.add(hairTop, hairBack);
      } else if (hairId === "slick") {
        const pom = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.28, 0.96), hairMat); pom.position.set(0, 0.50, -0.04); pom.rotation.x = -0.14;
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.54, 0.16), hairMat); hairBack.position.set(0, 0.12, -0.44);
        grp.add(pom, hairBack);
      } else if (hairId === "curly") {
        for (let cx = -0.32; cx <= 0.33; cx += 0.21) {
          for (let cz = -0.26; cz <= 0.32; cz += 0.19) {
            const c = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), hairMat);
            c.position.set(cx, 0.54 + ((Math.abs(cx) < 0.15) ? 0.05 : 0), cz);
            grp.add(c);
          }
        }
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.42, 0.16), hairMat); hairBack.position.set(0, 0.18, -0.44);
        grp.add(hairBack);
      } else if (hairId === "manbun") {
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.20, 0.88), hairMat); top.position.set(0, 0.46, -0.04);
        const bun = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), hairMat); bun.position.set(0, 0.48, -0.54);
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 6, 12), new THREE.MeshStandardMaterial({ color: 0x09090b })); band.position.set(0, 0.48, -0.44);
        grp.add(top, bun, band);
      } else if (hairId === "fade") {
        const quiff = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.22, 0.32), hairMat); quiff.position.set(0, 0.55, 0.34); quiff.rotation.x = -0.24;
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.44, 0.16), hairMat); hairBack.position.set(0, 0.18, -0.44);
        grp.add(hairTop, quiff, hairBack);
      } else {
        // Exact Original v20 Male Hair!
        const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.54, 0.16), hairMat); hairBack.position.set(0, 0.12, -0.44);
        grp.add(hairTop, hairFront, hairBack);
      }
    }
    return grp;
  }

  // ---------------- AUTHENTIC v20 BOXY CHARACTER + FULL CUSTOM WARDROBE ----------------
  function createDudeCharacter(shirtColor = "#38bdf8", name = "", isVIP = false, glassesStyle = "classic", gender = "male", custom = null) {
    const grp = new THREE.Group();
    const isFemale = (gender === "female");
    const WR = window.XyroxWardrobe;
    const cfg = WR ? WR.normalizeCustomization(custom, gender, shirtColor, isVIP) : {
      outfit: isFemale ? "classic_f" : "classic",
      hair: isFemale ? "classic_f" : "classic_m",
      shoes: isFemale ? "classic_sf" : "classic_s",
      watch: "none",
      outfitColor: shirtColor || (isVIP ? "#facc15" : isFemale ? "#ec4899" : "#38bdf8"),
      pantsColor: isVIP ? "#0f172a" : isFemale ? "#1e293b" : "#1e3a8a",
      hairColor: isFemale ? "#291811" : "#18181b",
      shoeColor: isFemale ? "#be123c" : "#09090b",
      skinTone: isVIP ? "#f2bc94" : isFemale ? "#f9d0b4" : "#f5c6a5"
    };

    const skinHex = cfg.skinTone || (isVIP ? "#f2bc94" : isFemale ? "#f9d0b4" : "#f5c6a5");
    const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.62 });
    const isDressSatin = (cfg.outfit === "evening_gown");
    const shirtMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(cfg.outfitColor || shirtColor),
      roughness: isDressSatin ? 0.28 : 0.4,
      metalness: isVIP ? 0.28 : isDressSatin ? 0.22 : 0.08
    });
    const shirtAccentMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.38 });
    const metalMat = new THREE.MeshStandardMaterial({ color: isVIP ? 0xfacc15 : 0xe2e8f0, metalness: 0.92, roughness: 0.12 });
    const pantMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.pantsColor || (isVIP ? "#0f172a" : isFemale ? "#1e293b" : "#1e3a8a")), roughness: 0.65 });

    // Soft Ground Contact Shadow
    const SHD = window.XyroxShaders;
    const contactTex = (SHD && SHD.getContactShadowTexture) ? SHD.getContactShadowTexture() : null;
    if (contactTex) {
      const sh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 1.75),
        new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: 0.42, depthWrite: false })
      );
      sh.rotation.x = -Math.PI / 2; sh.position.y = 0.04; grp.add(sh);
    }

    // Exact v20 Boxy Legs + Custom Shoes!
    const bareLowerLegs = (cfg.outfit === "skater_dress" || cfg.outfit === "jacket_skirt" || cfg.outfit === "evening_gown");
    const legMat = bareLowerLegs ? skinMat : pantMat;
    const legW = isFemale ? 0.38 : 0.44;
    const legX = isFemale ? 0.24 : 0.28;

    function buildV20Leg(sideSign) {
      const legGrp = new THREE.Group();
      legGrp.position.set(sideSign * legX, 1.15, 0);
      const lMesh = new THREE.Mesh(new THREE.BoxGeometry(legW, 1.12, legW), legMat);
      lMesh.position.y = -0.56; lMesh.castShadow = true;
      legGrp.add(lMesh);
      if ((cfg.outfit === "sporty_set" || cfg.outfit === "tshirt") && !bareLowerLegs) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.98, 0.08), shirtAccentMat);
        stripe.position.set(sideSign * (legW / 2 + 0.01), -0.52, 0);
        legGrp.add(stripe);
      }
      legGrp.add(build3DShoe(cfg.shoes, cfg.shoeColor, legW, isFemale));
      return legGrp;
    }

    const leftLeg = buildV20Leg(-1);
    const rightLeg = buildV20Leg(1);

    // Exact v20 Fluid Upper-Body Pivot & Boxy Torso!
    const upperBody = new THREE.Group(); upperBody.position.set(0, 1.18, 0);
    const torsoW = isFemale ? 0.98 : 1.18;
    const isCropped = (cfg.outfit === "crop_hoodie" || cfg.outfit === "sporty_set");
    const torsoH = isCropped ? 0.98 : 1.32;
    const torsoY = isCropped ? 0.83 : 0.66;

    const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, torsoH, 0.60), shirtMat);
    torso.position.y = torsoY; torso.castShadow = true;
    upperBody.add(torso);

    if (isCropped) {
      const midriff = new THREE.Mesh(new THREE.BoxGeometry(torsoW - 0.04, 0.34, 0.56), skinMat);
      midriff.position.y = 0.17;
      upperBody.add(midriff);
    }

    // Outfit Tailoring on Exact v20 Boxy Torso!
    const isHoodie = (cfg.outfit === "hoodie" || cfg.outfit === "tech_hoodie" || cfg.outfit === "crop_hoodie" || cfg.outfit === "oversized_hoodie");
    if (cfg.outfit === "classic" || cfg.outfit === "classic_f") {
      // EXACT Original v20 Collar + Zip Placket + Belt + Buckle + Female Skirt!
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.20, 0.62), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })); collar.position.set(0, 1.24, 0.02);
      const zipLine = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.18, 0.63), new THREE.MeshStandardMaterial({ color: isVIP ? 0xfef08a : 0xe2e8f0, metalness: 0.75, roughness: 0.2 })); zipLine.position.set(0, 0.64, 0);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.06, 0.16, 0.64), darkTrimMat); belt.position.set(0, 0.06, 0);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.68), metalMat); buckle.position.set(0, 0.06, 0.01);
      upperBody.add(collar, zipLine, belt, buckle);
      if (isFemale) {
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.74, 0.56, 12), shirtMat);
        skirt.position.set(0, 0.0, 0); upperBody.add(skirt);
      }
    } else if (isHoodie) {
      // Crisp Boxy 3D Draped Hood + Kangaroo Pocket + Drawstrings!
      const hoodCollar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.68), shirtMat); hoodCollar.position.set(0, 1.28, -0.04);
      const hoodBack = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.52, 0.34), shirtMat); hoodBack.position.set(0, 1.12, -0.44);
      const strL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.05), shirtAccentMat); strL.position.set(-0.13, 1.06, 0.33);
      const strR = strL.clone(); strR.position.x = 0.13;
      upperBody.add(hoodCollar, hoodBack, strL, strR);
      if (!isCropped) {
        const pocket = new THREE.Mesh(new THREE.BoxGeometry(torsoW * 0.64, 0.36, 0.12), shirtMat); pocket.position.set(0, 0.34, 0.31);
        const hem = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.04, 0.14, 0.63), darkTrimMat); hem.position.set(0, 0.06, 0);
        upperBody.add(pocket, hem);
      }
      if (cfg.outfit === "oversized_hoodie") {
        const longHem = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.06, 0.34, 0.64), shirtMat); longHem.position.set(0, -0.10, 0);
        upperBody.add(longHem);
      }
      if (cfg.outfit === "tech_hoodie") {
        const neonMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
        const nZip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.14, 0.64), neonMat); nZip.position.set(0, 0.64, 0.01);
        const nChest = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.04, 0.07, 0.64), neonMat); nChest.position.set(0, 0.94, 0.01);
        upperBody.add(nZip, nChest);
      }
    } else if (cfg.outfit === "bomber") {
      const innerTee = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.18, 0.62), shirtAccentMat); innerTee.position.set(0, 0.66, 0.02);
      const zipL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.16, 0.64), metalMat); zipL.position.set(-0.19, 0.66, 0.02);
      const zipR = zipL.clone(); zipR.position.x = 0.19;
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.64), darkTrimMat); collar.position.set(0, 1.26, 0);
      const hem = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.05, 0.15, 0.64), darkTrimMat); hem.position.set(0, 0.06, 0);
      upperBody.add(innerTee, zipL, zipR, collar, hem);
    } else if (cfg.outfit === "blazer") {
      const vShirt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 0.62), shirtAccentMat); vShirt.position.set(0, 0.96, 0.02);
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.62, 0.65), new THREE.MeshStandardMaterial({ color: isVIP ? 0xfacc15 : 0xdc2626, roughness: 0.35 })); tie.position.set(0, 0.92, 0.02);
      const lapL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.64), darkTrimMat); lapL.position.set(-0.22, 0.96, 0.02); lapL.rotation.z = -0.15;
      const lapR = lapL.clone(); lapR.position.x = 0.22; lapR.rotation.z = 0.15;
      const belt = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.06, 0.15, 0.64), darkTrimMat); belt.position.set(0, 0.06, 0);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.68), metalMat); buckle.position.set(0, 0.06, 0.01);
      upperBody.add(vShirt, tie, lapL, lapR, belt, buckle);
    } else if (cfg.outfit === "tactical") {
      const vest = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.08, 0.96, 0.68), darkTrimMat); vest.position.set(0, 0.70, 0);
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.14), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })); p1.position.set(-0.26, 0.44, 0.36);
      const p2 = p1.clone(); p2.position.x = 0.26;
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.08), metalMat); badge.position.set(0, 0.98, 0.36);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.08, 0.16, 0.66), darkTrimMat); belt.position.set(0, 0.06, 0);
      upperBody.add(vest, p1, p2, badge, belt);
    } else if (cfg.outfit === "tshirt" || cfg.outfit === "sporty_set") {
      const band = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.03, 0.16, 0.63), shirtAccentMat); band.position.set(0, isCropped ? 0.90 : 0.86, 0);
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.62), shirtAccentMat); collar.position.set(0, 1.28, 0);
      upperBody.add(band, collar);
    } else if (cfg.outfit === "skater_dress" || cfg.outfit === "evening_gown" || cfg.outfit === "jacket_skirt") {
      const isGown = (cfg.outfit === "evening_gown");
      const skirtMat = (cfg.outfit === "jacket_skirt") ? pantMat : shirtMat;
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.52, isGown ? 0.68 : 0.78, isGown ? 0.92 : 0.58, 12), skirtMat);
      skirt.position.set(0, isGown ? -0.22 : -0.02, 0); skirt.castShadow = true;
      const sash = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.06, 0.14, 0.64), isGown ? metalMat : darkTrimMat); sash.position.set(0, 0.18, 0);
      upperBody.add(skirt, sash);
      if (cfg.outfit === "jacket_skirt") {
        const inner = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.02, 0.62), shirtAccentMat); inner.position.set(0, 0.74, 0.02);
        upperBody.add(inner);
      }
    }

    // Exact v20 Boxy Arms (Short sleeve / Sleeveless / Contrasting Bomber / Full Sleeve)!
    const armX = isFemale ? 0.68 : 0.80;
    const armW = isFemale ? 0.30 : 0.36;
    const isShortSleeve = (cfg.outfit === "tshirt" || cfg.outfit === "sporty_set" || cfg.outfit === "skater_dress" || cfg.outfit === "evening_gown");
    const sleeveMat = (cfg.outfit === "bomber") ? shirtAccentMat : shirtMat;

    function buildV20Arm(sideSign) {
      const armGrp = new THREE.Group();
      armGrp.position.set(sideSign * armX, 1.18, 0);
      const shldMat = (cfg.outfit === "evening_gown") ? skinMat : sleeveMat;
      const shld = new THREE.Mesh(new THREE.SphereGeometry(armW * 0.56, 10, 8), shldMat);
      if (isShortSleeve) {
        const upArm = new THREE.Mesh(new THREE.BoxGeometry(armW, 0.42, armW), shldMat); upArm.position.y = -0.20; upArm.castShadow = true;
        const loArm = new THREE.Mesh(new THREE.BoxGeometry(armW - 0.02, 0.48, armW - 0.02), skinMat); loArm.position.y = -0.65; loArm.castShadow = true;
        const hand = new THREE.Mesh(new THREE.BoxGeometry(armW - 0.04, 0.24, armW - 0.04), skinMat); hand.position.y = -0.98;
        armGrp.add(shld, upArm, loArm, hand);
      } else {
        const aM = new THREE.Mesh(new THREE.BoxGeometry(armW, 0.90, armW), sleeveMat); aM.position.y = -0.44; aM.castShadow = true;
        const aCuff = new THREE.Mesh(new THREE.BoxGeometry(armW + 0.03, 0.12, armW + 0.03), cfg.outfit === "bomber" ? darkTrimMat : shirtAccentMat); aCuff.position.y = -0.86;
        const aHand = new THREE.Mesh(new THREE.BoxGeometry(armW - 0.04, 0.24, armW - 0.04), skinMat); aHand.position.y = -0.98;
        armGrp.add(shld, aM, aCuff, aHand);
      }
      return armGrp;
    }

    const leftArm = buildV20Arm(-1);
    const rightArm = buildV20Arm(1);

    // 3D Watch on Left Wrist!
    const watchHolder = new THREE.Group();
    watchHolder.add(build3DWatch(cfg.watch, armW));
    leftArm.add(watchHolder);

    const weaponHolder = new THREE.Group(); weaponHolder.position.set(0, -0.96, 0.08); weaponHolder.rotation.x = 1.48;
    rightArm.add(weaponHolder);

    // Exact v20 Neck, Blocky Head, Ears & Custom Hair!
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.26, 8), skinMat); neck.position.y = 1.42;
    const headGroup = new THREE.Group(); headGroup.position.y = 1.88;
    const faceTex = makeClearFaceTexture(skinHex, isVIP && !isFemale, isVIP ? "#451a03" : isFemale ? "#0369a1" : "#1e3a8a", gender);
    const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.55 });
    const headBox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.86, 0.84), [skinMat, skinMat, skinMat, skinMat, faceMat, skinMat]); headBox.castShadow = true;

    const earL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.14), skinMat); earL.position.set(-0.45, 0, 0);
    const earR = earL.clone(); earR.position.x = 0.45;
    const hairMesh = build3DHair(cfg.hair, cfg.hairColor, isFemale);

    const glassesHolder = new THREE.Group();
    glassesHolder.add(createGlassesMesh(glassesStyle));
    const helmetMesh = createRacingHelmetMesh(isVIP ? 0xfacc15 : isFemale ? 0xf472b6 : 0x38bdf8);

    // 3D Taxi Driver Peak Cap (Hidden until Taxi Shift begins!)
    const taxiCap = new THREE.Group();
    const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.50, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4 })); capCrown.position.set(0, 0.56, 0);
    const capBand = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 })); capBand.position.set(0, 0.45, 0);
    const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.07, 0.58), new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.3 })); capBrim.position.set(0, 0.44, 0.46);
    const capBadge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); capBadge.position.set(0, 0.57, 0.51);
    taxiCap.add(capCrown, capBand, capBrim, capBadge);
    taxiCap.visible = false;

    headGroup.add(headBox, earL, earR, hairMesh, glassesHolder, helmetMesh, taxiCap);
    upperBody.add(leftArm, rightArm, neck, headGroup);
    grp.add(leftLeg, rightLeg, upperBody);

    if (name) {
      const lbl = makeLabelSprite((isVIP ? "VIP " : "") + name, "rgba(6,11,24,0.8)", isVIP ? "#facc15" : isFemale ? "#f9a8d4" : "#f8fafc");
      lbl.scale.set(5.8, 1.0, 1); lbl.position.y = 4.65; grp.add(lbl);
    }
    grp.userData.parts = { leftLeg, rightLeg, leftArm, rightArm, torso, upperBody, headGroup, glassesHolder, helmetMesh, taxiCap, weaponHolder, watchHolder, shirtMat };
    return grp;
  }

  // ---------------- EXACT v20 ADORABLE 3D MULTIPLAYER BABY ("I AM YOUR BABY!") ----------------
  function createBabyCharacter(onesieColor = "#facc15") {
    const grp = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: "#fde2cc", roughness: 0.6 });
    const suitMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(onesieColor), roughness: 0.45 });
    const bibMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

    const leftLeg = new THREE.Group(); leftLeg.position.set(-0.16, 0.46, 0);
    const lM = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.24), suitMat); lM.position.y = -0.22; leftLeg.add(lM);
    const rightLeg = new THREE.Group(); rightLeg.position.set(0.16, 0.46, 0);
    const rM = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.24), suitMat); rM.position.y = -0.22; rightLeg.add(rM);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.64, 0.44), suitMat); torso.position.y = 0.78; torso.castShadow = true;
    const bib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.30, 0.47), bibMat); bib.position.set(0, 0.90, 0.02);

    const leftArm = new THREE.Group(); leftArm.position.set(-0.42, 1.0, 0);
    const laM = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.46, 0.20), suitMat); laM.position.y = -0.2; leftArm.add(laM);
    const rightArm = new THREE.Group(); rightArm.position.set(0.42, 1.0, 0);
    const raM = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.46, 0.20), suitMat); raM.position.y = -0.2; rightArm.add(raM);

    const headGroup = new THREE.Group(); headGroup.position.y = 1.44;
    const faceTex = makeClearFaceTexture("#fde2cc", false, "#0284c7", "baby");
    const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.5 });
    const headBox = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.66, 0.66), [skinMat, skinMat, skinMat, skinMat, faceMat, skinMat]); headBox.castShadow = true;
    const curl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), new THREE.MeshStandardMaterial({ color: 0x291811 })); curl.position.set(0, 0.38, 0.14);
    headGroup.add(headBox, curl);

    const speechLbl = makeLabelSprite("I am your baby!", "rgba(219, 39, 119, 0.92)", "#fef08a");
    speechLbl.scale.set(4.8, 0.9, 1); speechLbl.position.y = 2.45;

    grp.add(leftLeg, rightLeg, torso, bib, leftArm, rightArm, headGroup, speechLbl);
    grp.userData.parts = { leftLeg, rightLeg, leftArm, rightArm, headGroup, speechLbl };
    return grp;
  }

  function updateCharacterGlasses(charMesh, styleId) {
    if (!charMesh || !charMesh.userData.parts) return;
    const gh = charMesh.userData.parts.glassesHolder;
    while (gh.children.length) gh.remove(gh.children[0]);
    gh.add(createGlassesMesh(styleId));
  }

  function setCharacterHelmet(charMesh, showHelmet) {
    if (!charMesh || !charMesh.userData.parts) return;
    charMesh.userData.parts.helmetMesh.visible = !!showHelmet;
    charMesh.userData.parts.glassesHolder.visible = !showHelmet;
  }

  function setCharacterTaxiUniform(charMesh, active, originalColor = "#38bdf8") {
    if (!charMesh || !charMesh.userData.parts) return;
    const p = charMesh.userData.parts;
    if (p.taxiCap) p.taxiCap.visible = !!active;
    if (p.shirtMat) p.shirtMat.color.set(active ? "#facc15" : originalColor);
    else if (p.torso && p.torso.material) p.torso.material.color.set(active ? "#facc15" : originalColor);
  }

  function setCharacterWeapon(charMesh, weaponId) {
    if (!charMesh || !charMesh.userData.parts) return;
    const wh = charMesh.userData.parts.weaponHolder;
    while (wh.children.length) wh.remove(wh.children[0]);
    const wm = createDetailedWeaponMesh(weaponId);
    // Adjust holder offset slightly for shoulder-mounted RPG vs rifle vs pistol!
    if (weaponId === "rpg") { wh.position.set(0.05, -0.78, 0.16); wh.rotation.x = 1.56; }
    else if (weaponId === "ak47" || (weaponId && weaponId.startsWith("chem_"))) { wh.position.set(-0.04, -0.94, 0.12); wh.rotation.x = 1.48; }
    else { wh.position.set(0, -0.96, 0.10); wh.rotation.x = 1.48; }
    wh.add(wm);
    charMesh.userData.weaponMuzzleFlash = wm.userData ? wm.userData.muzzleFlash : null;
  }

  function createFPSViewModel() {
    const grp = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf2bc94, roughness: 0.65 });
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 0.4), skinMat); hand.position.set(0.32, -0.32, -0.46);
    const holder = new THREE.Group(); holder.position.set(0.32, -0.24, -0.62); holder.rotation.y = Math.PI;
    holder.add(createDetailedWeaponMesh("pistol"));
    const flash = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    flash.position.set(0.32, -0.2, -1.25); flash.visible = false;
    grp.add(hand, holder, flash);
    grp.userData = { holder, flash }; grp.visible = false;
    return grp;
  }

  function updateFPSWeapon(fpsModel, weaponId) {
    if (!fpsModel || !fpsModel.userData.holder) return;
    const h = fpsModel.userData.holder;
    while (h.children.length) h.remove(h.children[0]);
    h.add(createDetailedWeaponMesh(weaponId));
  }

  // ---------------- DELEGATE ALL 24 SCULPTED 3D VEHICLES & 787 AIRLINER TO XyroxVehicles3D ----------------
  function create3DVehicle(spec, isPolice = false) {
    return window.XyroxVehicles3D.create3DVehicle(spec, isPolice);
  }
  function createCommercialAirliner() {
    return window.XyroxVehicles3D.createCommercialAirliner();
  }

  // ---------------- HIGH-SHEEN MODERN GLASS CURTAIN-WALL TEXTURE ----------------
  function makeGlassCurtainMaps(accentHex = "#38bdf8", nightGlow = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");
    const rm = document.createElement("canvas"); rm.width = 512; rm.height = 512;
    const rx = rm.getContext("2d");
    rx.fillStyle = "#161616"; rx.fillRect(0, 0, 512, 512);
    const hexStr = typeof accentHex === "string" ? accentHex : "#" + accentHex.toString(16).padStart(6, "0");

    // Deep luxury mirror-glass gradient with cloud horizon reflection band!
    const g = x.createLinearGradient(0, 0, 512, 512);
    if (nightGlow) {
      g.addColorStop(0.0, "#091026"); g.addColorStop(0.5, "#15234d"); g.addColorStop(1.0, "#0b1120");
    } else {
      g.addColorStop(0.0, "#f0f9ff"); g.addColorStop(0.35, hexStr); g.addColorStop(0.68, "#0284c7"); g.addColorStop(1.0, "#082f49");
    }
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    bx.fillStyle = "#c8c8c8"; bx.fillRect(0, 0, 512, 512);

    // Sweeping sunlit glass reflection wave across the entire curtain wall
    if (!nightGlow) {
      const sheen = x.createLinearGradient(0, 40, 512, 390);
      sheen.addColorStop(0, "rgba(255,255,255,0)");
      sheen.addColorStop(0.45, "rgba(255,255,255,0.28)");
      sheen.addColorStop(0.55, "rgba(255,255,255,0.08)");
      sheen.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = sheen; x.fillRect(0, 0, 512, 512);
    }

    for (let r = 0; r < 4; r++) {
      // Spandrel floor slab band between glass floors
      const sy = r * 128;
      x.fillStyle = nightGlow ? "rgba(15,23,42,0.85)" : "rgba(15,23,42,0.42)";
      x.fillRect(0, sy, 512, 22);
      bx.fillStyle = "#303030"; bx.fillRect(0, sy, 512, 22);
      rx.fillStyle = "#989898"; rx.fillRect(0, sy, 512, 22);

      for (let col = 0; col < 4; col++) {
        const px = col * 128 + 8, py = sy + 24, pw = 112, ph = 98;
        const litRoom = nightGlow && ((r * 3 + col) % 3 === 0 || (r === 2 && col === 3));
        if (litRoom) {
          const rg = x.createLinearGradient(px, py, px, py + ph);
          rg.addColorStop(0, "#fef9c3"); rg.addColorStop(0.6, "#facc15"); rg.addColorStop(1, "#ea580c");
          x.fillStyle = rg; x.fillRect(px, py, pw, ph);
          x.fillStyle = "rgba(15,23,42,0.22)"; x.fillRect(px, py + ph - 26, pw, 26); // Desk silhouette
        } else {
          // Subtle glass pane variation + diagonal highlight
          x.fillStyle = (r + col) % 2 === 0 ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.08)";
          x.fillRect(px, py, pw, ph);
          x.fillStyle = nightGlow ? "rgba(56,189,248,0.10)" : "rgba(255,255,255,0.34)";
          x.beginPath(); x.moveTo(px, py); x.lineTo(px + 64, py); x.lineTo(px, py + 64); x.fill();
        }
        // Brushed chrome vertical mullions
        x.fillStyle = "#0f172a"; x.fillRect(col * 128, 0, 7, 512);
        x.fillStyle = "rgba(226,232,240,0.42)"; x.fillRect(col * 128 + 2, 0, 2, 512);
        bx.fillStyle = "#262626"; bx.fillRect(col * 128, 0, 7, 512);
      }
    }
    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b), rough = new THREE.CanvasTexture(rm);
    map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
    return { map, bump, rough };
  }

  // ---------------- SHINING MODERN CITY FOUNTAIN PLAZA ("BARKATH" LANDMARK) ----------------
  function createCityPlazaFountain(x, z, poolWaterMat, isHyper = false) {
    const grp = new THREE.Group();
    const marble = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.25, envMapIntensity: 1.4 });
    const gold = new THREE.MeshStandardMaterial({ color: isHyper ? 0x38bdf8 : 0xfacc15, roughness: 0.14, metalness: 0.92, envMapIntensity: 1.7 });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.65, 24), marble); base.position.y = 0.35; base.receiveShadow = true;
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.95, 24), marble); basin.position.y = 0.95;
    const water = new THREE.Mesh(new THREE.CircleGeometry(6.8, 24), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    water.rotation.x = -Math.PI / 2; water.position.y = 1.48;
    const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.2, 2.2, 18), marble); tier1.position.y = 2.4;
    const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.9, 1.9, 16), gold); tier2.position.y = 4.3;
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), gold); spire.position.y = 6.2;
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(7.3, 0.14, 8, 24), new THREE.MeshBasicMaterial({ color: isHyper ? 0xd946ef : 0x38bdf8 }));
    glowRing.rotation.x = Math.PI / 2; glowRing.position.y = 1.44;
    grp.add(base, basin, water, tier1, tier2, spire, glowRing);
    grp.position.set(x, 0, z);
    grp.userData.spire = spire;
    return grp;
  }

  // ---------------- CUSTOM EDITABLE 3D HOME + ATTACHED PARKING GARAGE ----------------
  function createEditableHome3D(b, custom, poolWaterMat) {
    if (window.XyroxArch3D) {
      if (b.style === "stark_mansion" || b.editableOwner === "Anwar Sath") {
        return window.XyroxArch3D.createStarkHyperMansion3D(b, custom, poolWaterMat);
      }
      return window.XyroxArch3D.createModernCitizenHome3D(b, custom, poolWaterMat);
    }
    const grp = new THREE.Group();
    const cfg = Object.assign({
      wallColor: "#fef3c7", roofColor: "#eab308", neonColor: "#38bdf8",
      floors: 2, hasPool: false, hasGarage: true, hasHelipad: false, hasGarden: true, hasNeon: false
    }, custom || {});

    const floors = Math.max(1, Math.min(3, Number(cfg.floors) || 1));
    const h = 7.5 + (floors - 1) * 6.5;
    const w = b.w || 24, d = b.d || 18;

    // Large Luxury Estate Lawn Base
    const yard = new THREE.Mesh(new THREE.BoxGeometry(w + 26, 0.42, d + 20), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.78 }));
    yard.position.set(4, 0.21, 2); yard.receiveShadow = true; grp.add(yard);

    const dayMaps = makeFacadeMaps(cfg.wallColor, false);
    const nightMaps = makeFacadeMaps(cfg.wallColor, true);
    const repX = Math.max(1, Math.round(w / 9)), repY = floors;
    [dayMaps.map, dayMaps.bump, dayMaps.rough, nightMaps.map].forEach(t => { if (t) t.repeat.set(repX, repY); });
    const wallMat = new THREE.MeshStandardMaterial({ map: dayMaps.map, bumpMap: dayMaps.bump, bumpScale: 0.24, roughnessMap: dayMaps.rough || null, roughness: 0.72, metalness: 0.20, envMapIntensity: 1.35 });
    const roofMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.roofColor), roughness: 0.42, metalness: 0.25 });

    const main = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    main.position.y = h / 2 + 0.42; main.castShadow = true; main.receiveShadow = true; grp.add(main);

    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 1.1, d + 1.8), roofMat);
    roofCap.position.y = h + 0.95; roofCap.castShadow = true; grp.add(roofCap);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.85, d + 0.9), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.2 }));
    plinth.position.y = 0.82; grp.add(plinth);
    if (floors >= 2) {
      const balcFloor = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.35, 3.2), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 }));
      balcFloor.position.set(0, 7.6, d / 2 + 1.5);
      const balcGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 1.4, 0.14), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, metalness: 0.8, roughness: 0.08 }));
      balcGlass.position.set(0, 8.45, d / 2 + 3.0);
      grp.add(balcFloor, balcGlass);
    }

    // Optional Neon Trim
    const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 0.34, d + 1.8), new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.neonColor) }));
    neonStrip.position.y = h + 0.55; neonStrip.visible = !!cfg.hasNeon; grp.add(neonStrip);

    // Entrance Door + Portal
    const door = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.8, 0.5), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.85, roughness: 0.1 }));
    door.position.set(0, 2.8, d / 2 + 0.22);
    const portal = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.5, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.56, d / 2 + 3.6);
    grp.add(door, portal);

    // ATTACHED OPEN 3D PARKING GARAGE (On right side of the house!)
    if (cfg.hasGarage) {
      const gx = w / 2 + 8.5, gw = 15, gh = 6.4, gd = 13;
      const gBack = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.6), wallMat); gBack.position.set(gx, gh / 2 + 0.4, -gd / 2);
      const gSide = new THREE.Mesh(new THREE.BoxGeometry(0.6, gh, gd), wallMat); gSide.position.set(gx + gw / 2, gh / 2 + 0.4, 0);
      const gRoof = new THREE.Mesh(new THREE.BoxGeometry(gw + 1, 0.8, gd + 1), roofMat); gRoof.position.set(gx, gh + 0.7, 0); gRoof.castShadow = true;
      const gSign = new THREE.Mesh(new THREE.BoxGeometry(10, 1.6, 0.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("PRIVATE GARAGE", "#0f172a", "#38bdf8") }));
      gSign.position.set(gx, gh + 0.2, gd / 2 + 0.5);
      const bayFloor = new THREE.Mesh(new THREE.PlaneGeometry(gw - 1.5, gd - 1.5), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      bayFloor.rotation.x = -Math.PI / 2; bayFloor.position.set(gx, 0.48, 0);
      grp.add(gBack, gSide, gRoof, gSign, bayFloor);
    }

    if (cfg.hasPool) {
      const px = -2, pz = d / 2 + 10.5, pw = 15.0, pd = 9.2;
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.32 });
      const rN = new THREE.Mesh(new THREE.BoxGeometry(pw + 2, 0.48, 1.0), rimMat); rN.position.set(px, 0.66, pz - pd / 2 - 0.5);
      const rS = rN.clone(); rS.position.z = pz + pd / 2 + 0.5;
      const rW = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.48, pd), rimMat); rW.position.set(px - pw / 2 - 0.5, 0.66, pz);
      const rE = rW.clone(); rE.position.x = px + pw / 2 + 0.5;
      const basin = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.4 }));
      basin.rotation.x = -Math.PI / 2; basin.position.set(px, 0.48, pz);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.1, pd - 0.1, 10, 8), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      water.rotation.x = -Math.PI / 2; water.position.set(px, 0.78, pz);
      grp.add(rN, rS, rW, rE, basin, water);
    }

    if (cfg.hasHelipad) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.35, 18), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })); pad.position.y = h + 1.75;
      const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.9, 18), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = h + 1.96;
      grp.add(pad, ring);
    }

    if (cfg.hasGarden) {
      grp.add(createLowPolyTree(-w / 2 - 5, d / 2 - 2, true), createLowPolyTree(-w / 2 - 5, -d / 2 + 2, false));
    }

    const lbl = makeLabelSprite(b.name); lbl.position.y = h + 7.5; grp.add(lbl);
    grp.position.set(b.x, 0, b.z);
    grp.userData = { wallMat, dayTex: dayMaps.map, nightTex: nightMaps.map, neonStrip, portal };
    return grp;
  }

  // ---------------- ULTRA-MODERN SHINING ARCHITECTURE & ICONIC LANDMARKS (v9.0) ----------------
  function createDetailedBuilding(b, poolWaterMat) {
    if (b.style === "hq_labs" && window.XyroxBioMorph && window.XyroxBioMorph.createHQLabsBuilding3D) {
      return window.XyroxBioMorph.createHQLabsBuilding3D(b);
    }
    if (b.style === "space_center" && window.XyroxSpace3D && window.XyroxSpace3D.createSpaceCenterExterior3D) {
      return window.XyroxSpace3D.createSpaceCenterExterior3D(b);
    }
    const grp = new THREE.Group();
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.25, envMapIntensity: 1.4 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.12, metalness: 0.92, envMapIntensity: 1.7 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.14, metalness: 0.92, envMapIntensity: 1.7 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.78 });
    const glassShine = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.05, metalness: 0.92, transparent: true, opacity: 0.78, envMapIntensity: 1.9 });

    // Clean elevated polished stone sidewalk plaza
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(b.w + 8, 0.48, b.d + 8), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.55, metalness: 0.15 }));
    sidewalk.position.y = 0.24; sidewalk.receiveShadow = true; grp.add(sidewalk);

    // Choose Reflective Glass Curtain Wall for modern towers/skyscrapers/showrooms/airports, or high-sheen facade for villas/classic
    const isGlassStyle = ["skyscraper", "tower", "twin_towers", "sail_hotel", "showroom", "mega_showroom", "airport_mega", "stadium"].includes(b.style);
    const dayMaps = isGlassStyle ? makeGlassCurtainMaps(b.color, false) : makeFacadeMaps(b.color, false);
    const nightMaps = isGlassStyle ? makeGlassCurtainMaps(b.color, true) : makeFacadeMaps(b.color, true);
    const repX = Math.max(1, Math.round(b.w / 10)), repY = Math.max(1, Math.round(b.h / 10));
    [dayMaps.map, dayMaps.bump, dayMaps.rough, nightMaps.map].forEach(t => { if (t) t.repeat.set(repX, repY); });
    const wallMat = new THREE.MeshStandardMaterial({
      map: dayMaps.map, bumpMap: dayMaps.bump, bumpScale: 0.26,
      roughnessMap: dayMaps.rough || null,
      roughness: isGlassStyle ? 0.42 : 0.78, metalness: isGlassStyle ? 0.64 : 0.22, envMapIntensity: 1.65
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: b.roof, roughness: 0.28, metalness: 0.55 });
    const neonCol = b.style === "tower" || b.type === "home_vip" || b.style === "grand_dome" ? 0xfacc15 : 0x38bdf8;
    const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(b.w + 1.6, 0.36, b.d + 1.6), new THREE.MeshBasicMaterial({ color: neonCol }));
    neonStrip.position.y = b.h + 0.6; neonStrip.visible = true; // Subtle architectural trim always shines!

    if (b.style === "sail_hotel") {
      // === 7-STAR BURJ AL ARAB INSPIRED CURVED SAIL HOTEL ===
      const podium = new THREE.Mesh(new THREE.BoxGeometry(b.w, 8, b.d), marbleMat); podium.position.y = 4.48; podium.castShadow = true; grp.add(podium);
      // Curved tapering glass sail tiers
      for (let t = 0; t < 6; t++) {
        const frac = t / 6;
        const tw = b.w * (0.86 - frac * 0.46), td = b.d * (0.78 - frac * 0.35), th = (b.h - 8) / 6;
        const tier = new THREE.Mesh(new THREE.BoxGeometry(tw, th + 0.4, td), wallMat);
        tier.position.set(0, 8.5 + t * th + th / 2, -frac * 3.5); tier.castShadow = true; grp.add(tier);
        const rib = new THREE.Mesh(new THREE.BoxGeometry(tw + 1.4, 0.45, td + 1.4), marbleMat);
        rib.position.set(0, 8.5 + (t + 1) * th, -frac * 3.5); grp.add(rib);
      }
      // Iconic White External Diagonal Mast Spine & Sky-View Helipad Cantilever!
      const spine = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, b.h + 18, 10), marbleMat); spine.position.set(0, b.h / 2 + 9, -b.d * 0.38); grp.add(spine);
      const skyBar = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.85, 3.2, 6.5), glassShine); skyBar.position.set(0, b.h - 6, 4.5); grp.add(skyBar);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); beacon.position.set(0, b.h + 19, -b.d * 0.38); grp.add(beacon);
    } else if (b.style === "twin_towers") {
      // === WORLD TRADE / PETRONAS TWIN GLASS TOWERS + ILLUMINATED SKYBRIDGE ===
      const podium = new THREE.Mesh(new THREE.BoxGeometry(b.w, 8, b.d), marbleMat); podium.position.y = 4.48; podium.castShadow = true; grp.add(podium);
      [-b.w * 0.28, b.w * 0.28].forEach(tx => {
        const tw1 = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.36, b.h * 0.72, b.d * 0.78), wallMat); tw1.position.set(tx, 8 + b.h * 0.36, 0); tw1.castShadow = true;
        const tw2 = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.26, b.h * 0.28, b.d * 0.58), wallMat); tw2.position.set(tx, 8 + b.h * 0.86, 0); tw2.castShadow = true;
        const crown = new THREE.Mesh(new THREE.ConeGeometry(b.w * 0.14, 16, 6), chromeMat); crown.position.set(tx, 8 + b.h + 8, 0);
        const topGlow = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); topGlow.position.set(tx, 8 + b.h + 16.5, 0);
        grp.add(tw1, tw2, crown, topGlow);
      });
      // Illuminated Glass Skybridge linking both towers!
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.56, 3.8, 5.2), glassShine); bridge.position.set(0, b.h * 0.54, 0);
      const bTrim = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.58, 0.35, 5.5), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); bTrim.position.set(0, b.h * 0.54 - 2.0, 0);
      grp.add(bridge, bTrim);
    } else if (b.style === "grand_dome") {
      // === SHINING WHITE-MARBLE & 24K GOLD CULTURAL DOME PLAZA ===
      const base = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h * 0.62, b.d), marbleMat); base.position.y = b.h * 0.31 + 0.48; base.castShadow = true; grp.add(base);
      const mainDome = new THREE.Mesh(new THREE.SphereGeometry(Math.min(b.w, b.d) * 0.38, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
      mainDome.position.y = b.h * 0.62 + 0.48; mainDome.castShadow = true;
      const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 7.5, 8), goldMat); finial.position.y = b.h * 0.62 + Math.min(b.w, b.d) * 0.38 + 3.5;
      grp.add(mainDome, finial);
      // 4 Graceful Corner Minarets / Gold Cupolas
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
        const mx = c[0] * (b.w * 0.44), mz = c[1] * (b.d * 0.44);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, b.h * 1.15, 12), marbleMat); col.position.set(mx, b.h * 0.575 + 0.48, mz); col.castShadow = true;
        const cup = new THREE.Mesh(new THREE.SphereGeometry(1.65, 12, 10), goldMat); cup.position.set(mx, b.h * 1.18 + 0.48, mz);
        grp.add(col, cup);
      });
    } else if (b.style === "stadium") {
      // === MODERN ILLUMINATED INTERNATIONAL ARENA STADIUM ===
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(b.w * 0.46, b.w * 0.42, b.h * 0.85, 24), wallMat);
      bowl.scale.set(1.0, 1.0, b.d / b.w); bowl.position.y = b.h * 0.425 + 0.48; bowl.castShadow = true;
      const haloRoof = new THREE.Mesh(new THREE.TorusGeometry(b.w * 0.42, 2.2, 10, 28), marbleMat);
      haloRoof.scale.set(1.0, b.d / b.w, 1.0); haloRoof.rotation.x = Math.PI / 2; haloRoof.position.y = b.h * 0.88 + 0.48;
      const neonRing = new THREE.Mesh(new THREE.TorusGeometry(b.w * 0.46, 0.32, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      neonRing.scale.set(1.0, b.d / b.w, 1.0); neonRing.rotation.x = Math.PI / 2; neonRing.position.y = b.h * 0.65;
      grp.add(bowl, haloRoof, neonRing);
      // 4 Towering Corner Floodlight Masts
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, b.h + 14, 8), chromeMat); mast.position.set(c[0] * b.w * 0.42, (b.h + 14) / 2, c[1] * b.d * 0.42);
        const bank = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.6, 0.8), new THREE.MeshBasicMaterial({ color: 0xfef9c3 })); bank.position.set(c[0] * b.w * 0.42, b.h + 14, c[1] * b.d * 0.42);
        grp.add(mast, bank);
      });
    } else if (b.style === "airport_mega") {
      // === GRAND MEGA INTERNATIONAL AIRPORT (MAIN CONCOURSE + DUAL BOARDING WINGS + DROP-OFF CANOPY + ATC RADAR + 2 JETBRIDGES + 2 AIRLINERS!) ===
      const main = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.68, b.h * 0.88, b.d), wallMat); main.position.y = b.h * 0.44 + 0.48; main.castShadow = true; grp.add(main);
      // Sweeping Left & Right Boarding Concourse Wings
      const wingW = b.w * 0.24, wingH = b.h * 0.56, wingD = b.d * 0.72;
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(wingW, wingH, wingD), wallMat); wingL.position.set(-b.w * 0.39, wingH / 2 + 0.48, -2); wingL.castShadow = true;
      const wingR = wingL.clone(); wingR.position.x = b.w * 0.39;
      // Iconic Double-Wave Aerospace Canopy Roof over the entire terminal!
      const waveRoof = new THREE.Mesh(new THREE.CylinderGeometry(b.d * 0.58, b.d * 0.58, b.w + 8, 18, 1, false, 0, Math.PI), chromeMat);
      waveRoof.rotation.z = Math.PI / 2; waveRoof.scale.set(0.28, 1, 1); waveRoof.position.set(0, b.h * 0.88 + 0.5, 0); waveRoof.castShadow = true;
      const canopyGlow = new THREE.Mesh(new THREE.BoxGeometry(b.w + 6, 0.45, b.d + 5), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); canopyGlow.position.y = b.h * 0.89;
      // Grand Front Departures Drop-Off Porte-Cochere Canopy & Pillars
      const dropCanopy = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.72, 1.1, 9.5), marbleMat); dropCanopy.position.set(0, 8.2, -b.d / 2 - 4.5); dropCanopy.castShadow = true;
      const dropGlow = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.72, 0.3, 9.7), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); dropGlow.position.set(0, 7.6, -b.d / 2 - 4.5);
      [-b.w * 0.28, -b.w * 0.1, b.w * 0.1, b.w * 0.28].forEach(px => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 8.0, 10), chromeMat); col.position.set(px, 4.2, -b.d / 2 - 8.2); grp.add(col);
      });
      const depBanner = new THREE.Mesh(new THREE.BoxGeometry(26, 2.8, 0.5), new THREE.MeshBasicMaterial({ map: makeSignTexture("DEPARTURES • INT'L AIRPORT", "#0c4a6e", "#facc15") }));
      depBanner.position.set(0, 10.6, -b.d / 2 - 9.2); depBanner.rotation.y = Math.PI;
      // Towering Futuristic ATC Control Tower + Spinning Radar Bar
      const ctrl = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 5.0, 44, 14), marbleMat); ctrl.position.set(b.w / 2 + 5, 22, -6); ctrl.castShadow = true;
      const ctrlCab = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 5.2, 6.4, 14), glassShine); ctrlCab.position.set(b.w / 2 + 5, 45, -6);
      const ctrlCap = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 7.6, 1.2, 14), darkMetal); ctrlCap.position.set(b.w / 2 + 5, 48.6, -6);
      const radar = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.75, 0.9), goldMat); radar.position.set(b.w / 2 + 5, 50.4, -6);
      // Tarmac Apron + 2 Glass Passenger Jetbridges + 2 Giant Commercial Airliners!
      const apron = new THREE.Mesh(new THREE.PlaneGeometry(b.w + 26, 52), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 }));
      apron.rotation.x = -Math.PI / 2; apron.position.set(0, 0.34, b.d / 2 + 26);
      // v35.0 HYPE MEGA AIRPORT UPGRADE: Illuminated Roof Ribs, Giant Sky Sign, Aviation Beacon, 3 Jetbridges & Tarmac Guidance!
      for (let ar = -3; ar <= 3; ar++) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, b.d + 6.5), chromeMat);
        rib.position.set(ar * (b.w / 7), b.h * 0.90 + 0.8, 0);
        grp.add(rib);
      }
      const megaRoofSign = new THREE.Mesh(
        new THREE.BoxGeometry(36, 4.6, 0.9),
        new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX INT'L AIRPORT • TERMINAL 1", "#071429", "#38bdf8") })
      );
      megaRoofSign.position.set(0, b.h * 0.92 + 5.2, -b.d * 0.25);
      const atcDeck = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.6, 0.55, 16), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      atcDeck.position.set(b.w / 2 + 5, 42.2, -6);
      const atcBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.85, 10, 10), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      atcBeacon.position.set(b.w / 2 + 5, 52.0, -6);

      // Painted Yellow Tarmac Taxiway Guidance Lines & Glowing Blue Edge Lights!
      const taxiMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
      const edgeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      [-18, 0, 18].forEach(gx => {
        const gLine = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 42), taxiMat);
        gLine.rotation.x = -Math.PI / 2; gLine.position.set(gx, 0.39, b.d / 2 + 24);
        grp.add(gLine);
      });
      for (let el = -36; el <= 36; el += 12) {
        const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.75, 6), edgeMat);
        bL.position.set(el, 0.72, b.d / 2 + 50);
        grp.add(bL);
      }

      const jb1 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 22), glassShine); jb1.position.set(-18, 6.2, b.d / 2 + 12);
      const jb2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 22), glassShine); jb2.position.set(18, 6.2, b.d / 2 + 12);
      const jbMid = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 16), glassShine); jbMid.position.set(0, 6.2, b.d / 2 + 9);
      const plane1 = createCommercialAirliner(); plane1.position.set(-18, 0, b.d / 2 + 34); plane1.rotation.y = Math.PI / 2;
      const plane2 = createCommercialAirliner(); plane2.position.set(18, 0, b.d / 2 + 34); plane2.rotation.y = -Math.PI / 2;
      grp.add(wingL, wingR, waveRoof, canopyGlow, megaRoofSign, dropCanopy, dropGlow, depBanner, ctrl, ctrlCab, ctrlCap, atcDeck, atcBeacon, radar, apron, jb1, jb2, jbMid, plane1, plane2);
      grp.userData.radar = radar;
    } else if (b.style === "mega_showroom") {
      // === MASSIVE UNMISTAKABLE LUXURY CAR & SUPERBIKE SHOWROOM (PANORAMIC GLASS + GIANT ROOFTOP ROTATING SUPERCAR!) ===
      const main = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), wallMat); main.position.y = b.h / 2 + 0.48; main.castShadow = true; main.receiveShadow = true; grp.add(main);
      // Huge Panoramic Showroom Front Glass Window Bay
      const glassFront = new THREE.Mesh(new THREE.BoxGeometry(b.w - 3, b.h - 3.5, 0.6), glassShine); glassFront.position.set(0, b.h / 2 + 0.2, b.d / 2 + 0.15);
      // Glowing Cantilevered Showroom Roof Frame + Neon Rim
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(b.w + 5.5, 1.3, b.d + 5.5), darkMetal); canopy.position.y = b.h + 1.0; canopy.castShadow = true;
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(b.w + 5.8, 0.45, b.d + 5.8), new THREE.MeshBasicMaterial({ color: b.color === 0xef4444 ? 0xfacc15 : 0x38bdf8 })); fascia.position.y = b.h + 0.35;
      // GIANT ROOFTOP ROTATING 3D SHOWCASE CAR ON ILLUMINATED TURNTABLE (Instantly recognizable!)
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.2, 1.2, 24), darkMetal); plinth.position.set(0, b.h + 2.2, 0);
      const pRing = new THREE.Mesh(new THREE.TorusGeometry(5.9, 0.22, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); pRing.rotation.x = Math.PI / 2; pRing.position.set(0, b.h + 2.7, 0);
      const heroSpec = (b.type === "suv_shop")
        ? (window.XYROX_DATA.VEHICLES.find(v => v.bike) || window.XYROX_DATA.VEHICLES[0])
        : (window.XYROX_DATA.VEHICLES.find(v => v.shape === "bugatti") || window.XYROX_DATA.VEHICLES[0]);
      const roofCar = create3DVehicle(heroSpec, false);
      roofCar.scale.setScalar(1.65); roofCar.position.set(0, b.h + 2.8, 0);
      grp.add(glassFront, canopy, fascia, plinth, pRing, roofCar);
      grp.userData.roofCar = roofCar;
    } else if (b.style === "taxi_hq") {
      // === DEDICATED YELLOW & BLACK CITY TAXI DISPATCH HQ + ROOFTOP TAXI SIGN + 2 DISPLAY TAXIS! ===
      const main = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), wallMat); main.position.y = b.h / 2 + 0.48; main.castShadow = true; main.receiveShadow = true; grp.add(main);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(b.w + 4.5, 1.1, b.d + 5.5), darkMetal); canopy.position.y = b.h + 0.9; canopy.castShadow = true;
      const yellowRim = new THREE.Mesh(new THREE.BoxGeometry(b.w + 4.8, 0.45, b.d + 5.8), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); yellowRim.position.y = b.h + 0.35;
      // Giant Rooftop Glowing TAXI Sign Pod!
      const roofSign = new THREE.Mesh(new THREE.BoxGeometry(14, 3.8, 2.2), new THREE.MeshBasicMaterial({ map: makeSignTexture("TAXI SERVICE HQ", "#facc15", "#09090b") }));
      roofSign.position.set(0, b.h + 3.6, 0);
      // 2 Parked Yellow Taxis right outside the Taxi Dispatch Canopy!
      const tSpec = window.XYROX_DATA.VEHICLES.find(v => v.taxi) || { shape: "taxi", color: 0xfacc15 };
      const disp1 = create3DVehicle(tSpec, false); disp1.position.set(-9.5, 0.48, b.d / 2 + 6.5); disp1.rotation.y = 0.25;
      const disp2 = create3DVehicle(tSpec, false); disp2.position.set(9.5, 0.48, b.d / 2 + 6.5); disp2.rotation.y = -0.25;
      grp.add(canopy, yellowRim, roofSign, disp1, disp2);
    } else if (b.style === "tower") {
      // === MONUMENTAL BURJ-INSPIRED 3-TIER SHINING GLASS & 24K GOLD MEGA-TOWER ===
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h * 0.55, b.d), wallMat); t1.position.y = b.h * 0.275 + 0.48; t1.castShadow = true;
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.74, b.h * 0.35, b.d * 0.74), wallMat); t2.position.y = b.h * 0.725 + 0.48; t2.castShadow = true;
      const t3 = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.48, b.h * 0.25, b.d * 0.48), wallMat); t3.position.y = b.h * 1.02 + 0.48; t3.castShadow = true;
      const obsRing = new THREE.Mesh(new THREE.CylinderGeometry(b.w * 0.62, b.w * 0.56, 4.2, 20), glassShine); obsRing.position.y = b.h * 0.90;
      const obsGlow = new THREE.Mesh(new THREE.TorusGeometry(b.w * 0.62, 0.35, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); obsGlow.rotation.x = Math.PI / 2; obsGlow.position.y = b.h * 0.90;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(3.8, 32, 8), goldMat); spire.position.y = b.h * 1.15 + 16;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.7, 10, 10), new THREE.MeshBasicMaterial({ color: 0xef4444 })); beacon.position.y = b.h * 1.15 + 32.5;
      if (window.XyroxShaders && window.XyroxShaders.createGlowSprite) { const bGlow = window.XyroxShaders.createGlowSprite(0xef4444, 14, 0.85); bGlow.position.copy(beacon.position); grp.add(bGlow); }
      grp.add(t1, t2, t3, obsRing, obsGlow, spire, beacon);
    } else {
      // === SHINING MODERN SKYSCRAPERS, GLASS SHOWROOMS, LUXURY VILLAS & MARBLE BANKS ===
      const main = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), wallMat);
      main.position.y = b.h / 2 + 0.48; main.castShadow = true; main.receiveShadow = true; grp.add(main);
      grp.add(neonStrip);

      // Vertical Sleek Chrome Corner Fins for Modern Glossy Look!
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.65, b.h + 0.6, 0.65), chromeMat);
        fin.position.set(c[0] * (b.w / 2 + 0.12), b.h / 2 + 0.48, c[1] * (b.d / 2 + 0.12));
        grp.add(fin);
      });

      if (b.style === "skyscraper") {
        const crownTier = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.72, 7.5, b.d * 0.72), glassShine); crownTier.position.y = b.h + 4.2;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 1.6, 1.1, b.d + 1.6), darkMetal); cap.position.y = b.h + 0.9;
        grp.add(crownTier, cap);
      } else if (b.style === "showroom") {
        // Cantilevered Showroom Glass Canopy & Glowing Accent Fascia!
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(b.w + 4.2, 0.85, b.d + 4.2), darkMetal); canopy.position.y = b.h + 0.8; canopy.castShadow = true;
        const fascia = new THREE.Mesh(new THREE.BoxGeometry(b.w + 4.4, 0.35, b.d + 4.4), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); fascia.position.y = b.h + 0.35;
        grp.add(canopy, fascia);
      } else if (b.style === "classic") {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 1.8, 1.4, b.d + 1.8), roofMat); cap.position.y = b.h + 1.1; grp.add(cap);
        const ped = new THREE.Mesh(new THREE.ConeGeometry(b.w * 0.42, 4.5, 4), marbleMat); ped.rotation.y = Math.PI / 4; ped.scale.set(1.2, 1, 0.55); ped.position.set(0, b.h + 3.8, b.d * 0.2); grp.add(ped);
        [-b.w * 0.34, -b.w * 0.14, b.w * 0.14, b.w * 0.34].forEach(px => {
          const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, b.h * 0.78, 12), marbleMat);
          pil.position.set(px, b.h * 0.39 + 0.48, b.d / 2 + 0.95); grp.add(pil);
        });
      } else if (b.style === "pitched") {
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(b.w, b.d) * 0.78, 5.2, 4), roofMat);
        roof.position.y = b.h + 3.0; roof.rotation.y = Math.PI / 4; roof.castShadow = true; grp.add(roof);
      } else {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 2.0, 1.1, b.d + 2.0), roofMat); cap.position.y = b.h + 0.95; cap.castShadow = true; grp.add(cap);
      }
    }

    // Glowing Modern Entrance Glass Canopy + Illuminated Signboard + Gold Entry Portal!
    if (b.sign) {
      const sMat = new THREE.MeshBasicMaterial({ map: makeSignTexture(b.sign) });
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(Math.min(b.w - 1, 22), 2.8, 0.6), [darkMetal, darkMetal, darkMetal, darkMetal, sMat, sMat]);
      signBox.position.set(0, Math.min(b.h - 1.5, 9.8), b.d / 2 + 0.65); grp.add(signBox);
    }
    const entCanopy = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.35, 3.6), chromeMat); entCanopy.position.set(0, 5.8, b.d / 2 + 1.8);
    const door = new THREE.Mesh(new THREE.BoxGeometry(4.8, 5.2, 0.5), glassShine); door.position.set(0, 3.0, b.d / 2 + 0.28);
    const portal = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.5, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    portal.rotation.x = -Math.PI / 2; portal.position.set(0, 0.60, b.d / 2 + 3.8);
    grp.add(entCanopy, door, portal);

    if (b.pool) {
      const pz = b.d / 2 + 11.5, pw = 16.0, pd = 10.0;
      const rN = new THREE.Mesh(new THREE.BoxGeometry(pw + 2, 0.48, 1.0), marbleMat); rN.position.set(0, 0.66, pz - pd / 2 - 0.5);
      const rS = rN.clone(); rS.position.z = pz + pd / 2 + 0.5;
      const rW = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.48, pd), marbleMat); rW.position.set(-pw / 2 - 0.5, 0.66, pz);
      const rE = rW.clone(); rE.position.x = pw / 2 + 0.5;
      const basin = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.4 }));
      basin.rotation.x = -Math.PI / 2; basin.position.set(0, 0.48, pz);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.1, pd - 0.1, 10, 8), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      water.rotation.x = -Math.PI / 2; water.position.set(0, 0.78, pz);
      grp.add(rN, rS, rW, rE, basin, water);
    }
    if (b.helipad && b.style !== "twin_towers" && b.style !== "sail_hotel") {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.35, 18), darkMetal); pad.position.y = b.h + 1.75;
      const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.9, 18), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = b.h + 1.96;
      grp.add(pad, ring);
    }
    const lbl = makeLabelSprite(b.name);
    lbl.position.y = b.h + (b.style === "tower" ? 56 : b.style === "twin_towers" || b.style === "sail_hotel" ? 24 : 9.5);
    grp.add(lbl);
    if (window.XyroxArch3D && window.XyroxArch3D.enhanceCityBuildingStructure) {
      window.XyroxArch3D.enhanceCityBuildingStructure(grp, b, false);
    }
    grp.position.set(b.x, 0, b.z);
    Object.assign(grp.userData, { wallMat, dayTex: dayMaps.map, nightTex: nightMaps.map, neonStrip, portal, keepNeon: true });
    return grp;
  }

  // ---------------- FULL WALK-IN 3D INTERIORS (INCLUDING MASSIVE AIRPORT TERMINAL!) ----------------
  function buildInterior3D(building, isNight = false, regionId = "xyrox", homeCustom = null) {
    if (building && building.interior === "hq_labs" && window.XyroxBioMorph && window.XyroxBioMorph.buildHQLabsInterior3D) {
      return window.XyroxBioMorph.buildHQLabsInterior3D(building);
    }
    if (building && building.interior === "space_center" && window.XyroxSpace3D && window.XyroxSpace3D.buildSpaceCenterInterior3D) {
      return window.XyroxSpace3D.buildSpaceCenterInterior3D(building);
    }
    const ik = building ? (building.interior || "shop") : "shop";
    if (window.XyroxArch3D && (ik === "stark_mansion" || ik === "luxury_villa" || ik === "penthouse" || ik === "starter_home")) {
      return window.XyroxArch3D.buildRealLifeHomeInterior3D(building, homeCustom, isNight, regionId);
    }
    const grp = new THREE.Group();
    const hotspots = [];
    const displayCars = [];
    const colliders = [];
    const kind = building.interior || "shop";
    const isHyper = (regionId === "hyper");
    const isAirport = (kind === "airport_terminal");
    const isHome = (kind === "luxury_villa" || kind === "penthouse" || kind === "starter_home");
    const stairs = [], upperFloors = [];

    const rw = isAirport ? 68 : kind === "showroom" ? 54 : isHome ? 44 : kind === "bank" || kind === "club" ? 38 : 30;
    const rd = isAirport ? 62 : kind === "showroom" ? 42 : isHome ? 38 : kind === "bank" || kind === "club" ? 32 : 26;
    const rh = isAirport ? 16.5 : isHome ? 14.2 : kind === "showroom" ? 13.5 : 10.5;

    const amb = new THREE.AmbientLight(0xfffbeb, 0.68);
    const pt1 = new THREE.PointLight(0xfef3c7, 1.35, 78); pt1.position.set(0, rh - 1.5, 0);
    const pt2 = new THREE.PointLight(isHyper || kind === "club" ? 0xd946ef : 0x38bdf8, 0.75, 58); pt2.position.set(-rw / 3, rh - 2, -rd / 4);
    grp.add(amb, pt1, pt2);

    const floorStyle = isAirport ? "airport" : kind === "luxury_villa" || kind === "bank" ? "marble"
      : kind === "penthouse" ? "dark_marble" : kind === "showroom" || kind === "club" ? "checker"
      : kind === "starter_home" || kind === "boutique" || kind === "office" ? "wood" : "concrete";
    const fMaps = makeFloorMaps(floorStyle);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshStandardMaterial({ map: fMaps.map, bumpMap: fMaps.bump, bumpScale: 0.14, roughness: 0.18, metalness: 0.2 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; grp.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), new THREE.MeshLambertMaterial({ color: kind === "penthouse" || isHyper ? 0x0f172a : 0xf1f5f9, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = rh; grp.add(ceil);

    const wallMat = new THREE.MeshStandardMaterial({ color: isAirport ? 0xcbd5e1 : kind === "penthouse" ? 0x1e293b : kind === "luxury_villa" ? 0xfef3c7 : 0xe2e8f0, roughness: 0.72 });
    const bW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); bW.position.set(0, rh / 2, -rd / 2);
    const fW = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, 0.8), wallMat); fW.position.set(0, rh / 2, rd / 2);
    const lW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); lW.position.set(-rw / 2, rh / 2, 0);
    const rW = new THREE.Mesh(new THREE.BoxGeometry(0.8, rh, rd), wallMat); rW.position.set(rw / 2, rh / 2, 0);
    grp.add(bW, fW, lW, rW);

    // Panoramic Window View
    const winW = rw * 0.66, winH = rh * 0.56;
    const viewPlane = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), new THREE.MeshBasicMaterial({ map: makeSkylineViewTexture(isNight, isHyper) }));
    viewPlane.position.set(0, rh * 0.54, -rd / 2 + 0.62);
    grp.add(viewPlane);

    // Exit Door (+Z)
    const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(4.6, 5.4, 0.5), new THREE.MeshStandardMaterial({ color: 0x0f172a })); exitDoor.position.set(0, 2.7, rd / 2 - 0.68);
    const exitSign = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 0.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("EXIT TO CITY", "#14532d", "#4ade80") })); exitSign.position.set(0, 6.2, rd / 2 - 0.72);
    const exitRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.1, 20), new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide })); exitRing.rotation.x = -Math.PI / 2; exitRing.position.set(0, 0.14, rd / 2 - 2.6);
    grp.add(exitDoor, exitSign, exitRing);
    hotspots.push({ type: "exit", label: "EXIT TO CITY", x: 0, z: rd / 2 - 2.6 });

    function addSofa(sx, sz, rotY, col = 0x1e293b, label = "SIT ON SOFA", baseY = 0) {
      const sGrp = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.1, 2.6), mat); base.position.y = 0.65;
      const back = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.7, 0.7), mat); back.position.set(0, 1.55, -0.95);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.4, 2.6), mat); armL.position.set(-2.85, 1.1, 0);
      const armR = armL.clone(); armR.position.x = 2.85;
      sGrp.add(base, back, armL, armR); sGrp.position.set(sx, baseY, sz); sGrp.rotation.y = rotY; grp.add(sGrp);
      hotspots.push({ type: "sit", label, x: sx, y: baseY, z: sz, seatY: baseY + 1.25, rotY });
      const sw = Math.abs(Math.sin(rotY)) > 0.5 ? 2.6 : 6.4, sd = Math.abs(Math.sin(rotY)) > 0.5 ? 6.4 : 2.6;
      colliders.push({ minX: sx - sw / 2, maxX: sx + sw / 2, minZ: sz - sd / 2, maxZ: sz + sd / 2, minY: baseY, maxY: baseY + 2.8 });
    }
    function addBed(bx, bz, rotY, gold = true, label = "LIE DOWN / SLEEP ON BED", baseY = 0) {
      const bGrp = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.9, 7.2), new THREE.MeshStandardMaterial({ color: gold ? 0xd97706 : 0x78350f, metalness: gold ? 0.6 : 0.1 })); frame.position.y = 0.45;
      const matt = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 6.8), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 })); matt.position.y = 1.15;
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.8, 4.4), new THREE.MeshStandardMaterial({ color: gold ? 0x991b1b : 0x2563eb, roughness: 0.75 })); blanket.position.set(0, 1.18, 1.15);
      const pil1 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.45, 1.2), new THREE.MeshStandardMaterial({ color: 0xfef08a })); pil1.position.set(-1.2, 1.65, -2.2);
      const pil2 = pil1.clone(); pil2.position.x = 1.2;
      const headb = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.2, 0.5), new THREE.MeshStandardMaterial({ color: gold ? 0xfacc15 : 0x451a03, metalness: 0.5 })); headb.position.set(0, 1.6, -3.5);
      bGrp.add(frame, matt, blanket, pil1, pil2, headb); bGrp.position.set(bx, baseY, bz); bGrp.rotation.y = rotY; grp.add(bGrp);
      hotspots.push({ type: "bed", label, x: bx, y: baseY, z: bz, bedY: baseY + 2.04, rotY, doubleBed: true });
      colliders.push({ minX: bx - 2.8, maxX: bx + 2.8, minZ: bz - 3.6, maxZ: bz + 3.6, minY: baseY, maxY: baseY + 2.6 });
    }
    function addCounter(cx, cz, titleText, npcColor, actionType) {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(8.5, 2.2, 2.2), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 })); desk.position.set(cx, 1.1, cz);
      const top = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.25, 2.4), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7 })); top.position.set(cx, 2.25, cz);
      const npc = createDudeCharacter(npcColor, titleText, false, "gold"); npc.position.set(cx, 0, cz - 2.2);
      grp.add(desk, top, npc);
      hotspots.push({ type: "shop_action", label: "OPEN " + titleText.toUpperCase(), x: cx, z: cz + 2.5, actionType });
      colliders.push({ minX: cx - 4.4, maxX: cx + 4.4, minZ: cz - 1.2, maxZ: cz + 1.2 });
    }

    let securityLightMat = null, securityScanBar = null, taxiBossNpc = null, taxiKeyProp = null;

    if (isAirport) {
      // === MASSIVE INTERNATIONAL AIRPORT TERMINAL FLOW ===
      // 1) Check-In & Ticket Counter
      const reg = window.XYROX_DATA.REGIONS[regionId];
      const destLabel = reg ? reg.destName : "HYPER CITY";
      const desk = new THREE.Mesh(new THREE.BoxGeometry(14, 2.2, 2.6), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 })); desk.position.set(-14, 1.1, 12);
      const deskSign = new THREE.Mesh(new THREE.BoxGeometry(12, 1.6, 0.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("1. CHECK-IN TO " + destLabel, "#0c4a6e", "#facc15") })); deskSign.position.set(-14, 5.2, 11);
      const clerk = createDudeCharacter("#0284c7", "Check-In Officer", false, "none"); clerk.position.set(-14, 0, 9.5);
      grp.add(desk, deskSign, clerk);
      hotspots.push({ type: "airport_checkin", label: `BUY TICKET TO ${destLabel}`, x: -14, z: 15.2 });
      colliders.push({ minX: -21, maxX: -7, minZ: 10.6, maxZ: 13.4 });

      // 2) Security Metal Detector Arch + X-Ray Baggage Conveyor + Security Officer
      const archMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
      const postL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.2, 1.6), archMat); postL.position.set(-3.2, 3.1, 0);
      const postR = postL.clone(); postR.position.x = 3.2;
      const topArch = new THREE.Mesh(new THREE.BoxGeometry(7.3, 1.1, 1.6), archMat); topArch.position.set(0, 6.2, 0);
      securityLightMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      const scanLight = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.35, 1.7), securityLightMat); scanLight.position.set(0, 6.8, 0);
      const secSign = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.4, 0.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("2. SECURITY CHECKPOINT", "#7f1d1d", "#fef08a") })); secSign.position.set(0, 8.2, 0);
      const xray = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.2, 7.5), new THREE.MeshStandardMaterial({ color: 0x1e293b })); xray.position.set(8.5, 1.1, 0);
      const secOfficer = createDudeCharacter("#1d4ed8", "Airport Security", false, "aviator"); secOfficer.position.set(-6.2, 0, 1.8);
      // 3D Animated Laser Scan Bar inside Metal Detector Arch!
      securityScanBar = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 0.24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 }));
      securityScanBar.position.set(0, 2.8, 0); securityScanBar.visible = false;
      grp.add(postL, postR, topArch, scanLight, securityScanBar, secSign, xray, secOfficer);
      hotspots.push({ type: "airport_security", label: "PASS SECURITY SEARCH", x: 0, z: 2.2 });
      colliders.push({ minX: 6.2, maxX: 10.8, minZ: -3.8, maxZ: 3.8 }, { minX: -3.7, maxX: -2.7, minZ: -0.9, maxZ: 0.9 }, { minX: 2.7, maxX: 3.7, minZ: -0.9, maxZ: 0.9 });

      // 3) Departure Lounge Seating
      addSofa(-16, -10, Math.PI / 2, 0x1e3a8a, "SIT IN DEPARTURE LOUNGE");
      addSofa(16, -10, -Math.PI / 2, 0x1e3a8a, "SIT IN DEPARTURE LOUNGE");

      // 4) Boarding Gate & Jetbridge Door to the Commercial Plane!
      const gateFrame = new THREE.Mesh(new THREE.BoxGeometry(8.5, 6.2, 0.8), new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6 })); gateFrame.position.set(0, 3.1, -rd / 2 + 1.2);
      const gateSign = new THREE.Mesh(new THREE.BoxGeometry(11, 1.8, 0.35), new THREE.MeshBasicMaterial({ map: makeSignTexture("3. GATE A1 -> " + destLabel, "#064e3b", "#4ade80") })); gateSign.position.set(0, 7.4, -rd / 2 + 1.5);
      const gateRing = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.5, 22), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })); gateRing.rotation.x = -Math.PI / 2; gateRing.position.set(0, 0.1, -rd / 2 + 4.8);
      grp.add(gateFrame, gateSign, gateRing);
      hotspots.push({ type: "airport_board", label: `BOARD PLANE TO ${destLabel}`, x: 0, z: -rd / 2 + 4.8 });
    } else if (kind === "luxury_villa" || kind === "penthouse" || kind === "starter_home") {
      // === FULL MULTI-FLOOR & MULTI-ROOM LUXURY HOME (GROUND LIVING + KITCHEN + STAIRS -> 2ND FLOOR BEDROOM + BATHROOM!) ===
      const isVIPHome = (kind === "luxury_villa" || kind === "penthouse");
      const upY = 6.2; // 2nd Floor Elevation!
      const woodMat = new THREE.MeshStandardMaterial({ color: isVIPHome ? 0x78350f : 0x92400e, roughness: 0.42, metalness: 0.1 });
      const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.15 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.18, metalness: 0.88 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36, metalness: 0.8, roughness: 0.08 });
      const darkCabinet = new THREE.MeshStandardMaterial({ color: isVIPHome ? 0x0f172a : 0x334155, roughness: 0.35, metalness: 0.25 });

      // ---------------- GROUND FLOOR (y = 0): LIVING HALL + MODERN KITCHEN + DINING ----------------
      // 1) Living Room Lounge (Right Front)
      addSofa(rw / 2 - 7.5, 4.5, -Math.PI / 2, isVIPHome ? 0x7f1d1d : 0x1e3a8a, "SIT ON LIVING SOFA", 0);
      addSofa(rw / 2 - 14.5, -2.5, 0, 0x1e293b, "SIT & WATCH 4K TV", 0);
      const coffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.85, 2.4), glassMat); coffeeTbl.position.set(rw / 2 - 13.5, 0.42, 4.5); grp.add(coffeeTbl);
      colliders.push({ minX: rw / 2 - 15.8, maxX: rw / 2 - 11.2, minZ: 3.2, maxZ: 5.8, minY: 0, maxY: 2.0 });
      // Giant 4K TV Wall Unit
      const tvUnit = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.0, 0.35), new THREE.MeshStandardMaterial({ color: 0x09090b })); tvUnit.position.set(rw / 2 - 13.5, 3.3, 11.2);
      const tvScr = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 3.4), new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX 4K SMART HOME", "#0c4a6e", "#38bdf8") })); tvScr.position.set(rw / 2 - 13.5, 3.3, 10.98); tvScr.rotation.y = Math.PI;
      grp.add(tvUnit, tvScr);

      // 2) FULL MODERN KITCHEN (Left Back Ground Floor!)
      const kx = -rw / 2 + 7.5, kz = -rd / 2 + 5.0;
      const kCounter = new THREE.Mesh(new THREE.BoxGeometry(11.5, 2.0, 2.4), darkCabinet); kCounter.position.set(kx, 1.0, kz - 2.4);
      const kTop = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.22, 2.6), marbleMat); kTop.position.set(kx, 2.08, kz - 2.4);
      const stove = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.8), new THREE.MeshStandardMaterial({ color: 0x09090b })); stove.position.set(kx - 1.5, 2.22, kz - 2.4);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.2, 1.6), steelMat); hood.position.set(kx - 1.5, 5.0, kz - 2.6);
      const fridge = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.8, 2.2), steelMat); fridge.position.set(kx - 7.2, 2.4, kz - 2.4);
      const island = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.9, 2.2), darkCabinet); island.position.set(kx + 0.5, 0.95, kz + 3.2);
      const islandTop = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 2.6), marbleMat); islandTop.position.set(kx + 0.5, 1.98, kz + 3.2);
      const kSign = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.9, 0.2), new THREE.MeshBasicMaterial({ map: makeSignTexture("MODERN KITCHEN", "#0f172a", "#facc15") })); kSign.position.set(kx, 5.2, kz - 3.6);
      grp.add(kCounter, kTop, stove, hood, fridge, island, islandTop, kSign);
      colliders.push(
        { minX: kx - 8.5, maxX: kx + 6.0, minZ: kz - 3.8, maxZ: kz - 1.0, minY: 0, maxY: 5.5 },
        { minX: kx - 3.0, maxX: kx + 4.0, minZ: kz + 1.9, maxZ: kz + 4.5, minY: 0, maxY: 3.0 }
      );
      hotspots.push({ type: "kitchen_cook", label: "COOK & EAT IN KITCHEN (HEAL 100%)", x: kx + 0.5, y: 0, z: kz + 6.2 });

      // 3) WALKABLE 3D STAIRCASE (Left-Center side, climbs smoothly South -> North from y=0 to y=6.2!)
      const stX = -rw / 2 + 3.2, stW = 4.6, zLow = rd / 2 - 6.5, zHigh = -2.0;
      const numSteps = 12;
      for (let s = 0; s < numSteps; s++) {
        const frac = (s + 0.5) / numSteps;
        const sy = frac * upY;
        const sz = zLow + frac * (zHigh - zLow);
        const step = new THREE.Mesh(new THREE.BoxGeometry(stW, 0.45, Math.abs(zHigh - zLow) / numSteps + 0.35), woodMat);
        step.position.set(stX, sy, sz); step.castShadow = true; step.receiveShadow = true;
        grp.add(step);
      }
      const stairRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.6, Math.hypot(Math.abs(zHigh - zLow), upY)), glassMat);
      stairRail.position.set(stX + stW / 2, upY / 2 + 1.0, (zLow + zHigh) / 2);
      stairRail.rotation.x = Math.atan2(upY, Math.abs(zHigh - zLow));
      grp.add(stairRail);
      stairs.push({ minX: stX - stW / 2, maxX: stX + stW / 2, zLow, zHigh, yLow: 0, yHigh: upY });

      // ---------------- 2ND FLOOR (y = 6.2): MASTER BEDROOM (2-PLAYER DOUBLE BED!) + BATHROOM + BALCONY ----------------
      const uMinX = -rw / 2 + 0.6, uMaxX = rw / 2 - 0.6, uMinZ = -rd / 2 + 0.6, uMaxZ = -2.0;
      const uW = uMaxX - uMinX, uD = uMaxZ - uMinZ;
      const upFloorMesh = new THREE.Mesh(new THREE.BoxGeometry(uW, 0.48, uD), marbleMat);
      upFloorMesh.position.set((uMinX + uMaxX) / 2, upY - 0.24, (uMinZ + uMaxZ) / 2); upFloorMesh.receiveShadow = true;
      grp.add(upFloorMesh);
      upperFloors.push({ minX: uMinX, maxX: uMaxX, minZ: uMinZ, maxZ: uMaxZ, y: upY });

      // Glass Balcony Railing along Front Edge of 2nd Floor (leaving stair landing open!)
      const railStart = stX + stW / 2 + 0.5;
      const railW = uMaxX - railStart;
      if (railW > 2) {
        const balRail = new THREE.Mesh(new THREE.BoxGeometry(railW, 1.8, 0.18), glassMat);
        balRail.position.set(railStart + railW / 2, upY + 0.9, uMaxZ);
        grp.add(balRail);
        colliders.push({ minX: railStart, maxX: uMaxX, minZ: uMaxZ - 0.4, maxZ: uMaxZ + 0.4, minY: upY, maxY: upY + 3.0 });
      }

      // UPSTAIRS MASTER BEDROOM: 2-PLAYER DOUBLE KING BED (Supports 2 friends lying together!)
      const bedX = 3.5, bedZ = -rd / 2 + 6.2;
      addBed(bedX, bedZ, 0, isVIPHome, "DOUBLE BED (2 PLAYERS • CO-SLEEP)", upY);
      const upSign = new THREE.Mesh(new THREE.BoxGeometry(7.0, 1.0, 0.2), new THREE.MeshBasicMaterial({ map: makeSignTexture("2F MASTER SUITE & BATH", "#1e1b4b", "#facc15") }));
      upSign.position.set(bedX, upY + 5.2, -rd / 2 + 0.8); grp.add(upSign);

      // UPSTAIRS WARDROBE & FULL-LENGTH MIRROR (Change Gender, Outfits & Glasses!)
      const ward = new THREE.Mesh(new THREE.BoxGeometry(4.4, 5.2, 1.5), woodMat); ward.position.set(rw / 2 - 4.2, upY + 2.6, -rd / 2 + 3.2);
      const mirror = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.4), new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.96, roughness: 0.04 })); mirror.position.set(rw / 2 - 4.2, upY + 2.7, -rd / 2 + 4.02);
      grp.add(ward, mirror);
      colliders.push({ minX: rw / 2 - 6.5, maxX: rw / 2 - 1.8, minZ: -rd / 2 + 2.3, maxZ: -rd / 2 + 4.1, minY: upY, maxY: upY + 5.5 });
      hotspots.push({ type: "shop_action", label: "WARDROBE: GENDER, OUTFITS & GLASSES", x: rw / 2 - 4.2, y: upY, z: -rd / 2 + 6.4, actionType: "dress_shop" });

      // UPSTAIRS MODERN BATHROOM (Bathtub/Jacuzzi + Sink)
      const bathX = -rw / 2 + 7.5, bathZ = -rd / 2 + 5.2;
      const tub = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.3, 2.8), marbleMat); tub.position.set(bathX, upY + 0.65, bathZ);
      const tubWater = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.3 })); tubWater.rotation.x = -Math.PI / 2; tubWater.position.set(bathX, upY + 1.34, bathZ);
      const bathPart = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.8, 9.0), wallMat); bathPart.position.set(bathX + 4.2, upY + 2.9, bathZ - 0.5);
      grp.add(tub, tubWater, bathPart);
      colliders.push(
        { minX: bathX - 2.6, maxX: bathX + 2.6, minZ: bathZ - 1.5, maxZ: bathZ + 1.5, minY: upY, maxY: upY + 2.5 },
        { minX: bathX + 3.9, maxX: bathX + 4.5, minZ: bathZ - 5.2, maxZ: bathZ + 4.0, minY: upY, maxY: upY + 6.0 }
      );
      hotspots.push({ type: "bath_refresh", label: "RELAX IN JACUZZI BATH (ENERGY 100%)", x: bathX, y: upY, z: bathZ + 3.0 });

      // Ground Floor Home Editor Console near front hall
      hotspots.push({ type: "open_home_editor", label: "EDIT & UPGRADE THIS HOME", x: 0, y: 0, z: 5.5 });
    } else if (kind === "showroom") {
      // MEGA 6-VEHICLE LUXURY SHOWROOM DISPLAY (2 Rows of 3 Rotating Turntables!)
      const V = window.XYROX_DATA.VEHICLES;
      const picks = [
        V.find(v => v.shape === "bugatti") || V[0],
        V.find(v => v.shape === "f1") || V[1],
        V.find(v => v.shape === "porsche") || V[2],
        V.find(v => v.shape === "cybertruck") || V[3],
        V.find(v => v.bike) || V[4],
        V.find(v => v.bus) || V[5]
      ];
      const spots = [[-16, -9], [0, -9], [16, -9], [-16, 4], [0, 4], [16, 4]];
      spots.forEach((sp, i) => {
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.8, 0.5, 24), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.18 })); ped.position.set(sp[0], 0.25, sp[1]);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.12, 8, 24), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0xfacc15 })); ring.rotation.x = Math.PI / 2; ring.position.set(sp[0], 0.52, sp[1]);
        const car = create3DVehicle(picks[i], false);
        if (picks[i].bus) car.scale.setScalar(0.65);
        car.position.set(sp[0], 0.52, sp[1]);
        grp.add(ped, ring, car); displayCars.push(car);
        colliders.push({ minX: sp[0] - 4.2, maxX: sp[0] + 4.2, minZ: sp[1] - 4.2, maxZ: sp[1] + 4.2 });
      });
      addCounter(0, 14.5, building.name, "#ef4444", building.type);
    } else if (kind === "taxi_hq") {
      // === DEDICATED TAXI SERVICE HQ INTERIOR: DISPATCH BOSS, GOLDEN KEY, UNIFORM LOCKER & SHOWCASE TAXI ===
      const desk = new THREE.Mesh(new THREE.BoxGeometry(10.5, 2.2, 2.4), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.28 })); desk.position.set(0, 1.1, -3.5);
      const deskTop = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.26, 2.6), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.55, roughness: 0.2 })); deskTop.position.set(0, 2.26, -3.5);
      const mapWall = new THREE.Mesh(new THREE.BoxGeometry(12, 4.8, 0.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("TAXI DISPATCH • ACTIVE ROUTES", "#09090b", "#facc15") })); mapWall.position.set(0, 6.2, -rd / 2 + 0.9);
      taxiBossNpc = createDudeCharacter("#facc15", isHyper ? "Dispatch Maya (Boss)" : "Boss Ravi (Taxi Chief)", false, "aviator", isHyper ? "female" : "male");
      setCharacterTaxiUniform(taxiBossNpc, true, "#facc15");
      taxiBossNpc.position.set(0, 0, -5.8);
      taxiKeyProp = create3DCarKeyMesh();
      taxiKeyProp.position.set(1.6, 2.55, -3.1);
      // Showcase Yellow Taxi inside the Taxi HQ!
      const tSpec = window.XYROX_DATA.VEHICLES.find(v => v.taxi && (isHyper ? v.neon : !v.neon)) || { shape: "taxi", color: 0xfacc15 };
      const dispTaxi = create3DVehicle(tSpec, false); dispTaxi.position.set(-9.5, 0, 2.5); dispTaxi.rotation.y = 0.55;
      displayCars.push(dispTaxi);
      // Uniform Locker on the right wall
      const locker = new THREE.Mesh(new THREE.BoxGeometry(3.2, 5.2, 1.6), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })); locker.position.set(11, 2.6, -2);
      const lSign = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.8, 0.2), new THREE.MeshBasicMaterial({ map: makeSignTexture("TAXI UNIFORMS", "#facc15", "#09090b") })); lSign.position.set(11, 5.6, -1.1);
      grp.add(desk, deskTop, mapWall, taxiBossNpc, taxiKeyProp, dispTaxi, locker, lSign);
      hotspots.push({ type: "taxi_hire", label: "TALK TO TAXI BOSS (GET KEY & UNIFORM)", x: 0, z: -0.6 });
      colliders.push(
        { minX: -5.4, maxX: 5.4, minZ: -4.8, maxZ: -2.2 },
        { minX: -12.5, maxX: -6.5, minZ: -1.5, maxZ: 6.5 },
        { minX: 9.2, maxX: 12.8, minZ: -3.0, maxZ: -1.0 }
      );
      addSofa(9.5, 5.5, -Math.PI / 2, 0x1e293b, "WAIT IN DRIVER LOUNGE");
    } else if (kind === "bank") {
      addCounter(-8, 1.5, "Xyrox Bank Desk", "#10b981", "bank");
      const vaultFrame = new THREE.Mesh(new THREE.BoxGeometry(10, 7.5, 8), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85 })); vaultFrame.position.set(10, 3.75, -8.5);
      const vaultDoor = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.6, 18), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92 })); vaultDoor.rotation.x = Math.PI / 2; vaultDoor.position.set(10, 3.5, -4.3);
      grp.add(vaultFrame, vaultDoor);
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.94, roughness: 0.12 });
      for (let g = 0; g < 6; g++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 0.7), goldMat); bar.position.set(8.5 + (g % 3) * 1.6, 0.4 + Math.floor(g / 3) * 0.65, -2.2); grp.add(bar);
      }
      hotspots.push({ type: "bank_vault", label: "CRACK BANK VAULT (ROB $350K)", x: 10, z: -0.5 });
      colliders.push({ minX: 5, maxX: 15, minZ: -12.5, maxZ: -4.2 });
    } else {
      addCounter(0, -3, building.name, "#0ea5e9", building.type);
      addSofa(-8, 3, Math.PI / 2, 0x1e293b, "SIT IN LOUNGE");
    }

    const intResult = { group: grp, bounds: { halfW: rw / 2 - 2.2, halfD: rd / 2 - 2.2 }, hotspots, displayCars, securityLightMat, securityScanBar, taxiBossNpc, taxiKeyProp, colliders, stairs, upperFloors };
    if (window.XyroxArch3D && (kind === "office" || kind === "bank" || kind === "hospital")) {
      window.XyroxArch3D.addOfficeTowerElevator(intResult, building, isNight, regionId);
    }
    return intResult;
  }

  let _treeSharedMats = null;
  function getTreeSharedMats() {
    if (_treeSharedMats) return _treeSharedMats;
    const SHD = window.XyroxShaders || {};
    const bark = SHD.createTreeBarkMaps ? SHD.createTreeBarkMaps() : { map: null, bump: null };
    const lf1 = SHD.createLeafCanopyMaps ? SHD.createLeafCanopyMaps("#157338", "#34d36a", "#0a3b1b") : { map: null, bump: null };
    const lf2 = SHD.createLeafCanopyMaps ? SHD.createLeafCanopyMaps("#1d9948", "#65e878", "#0e4d23") : { map: null, bump: null };
    const fGeo = new THREE.PlaneGeometry(1.32, 4.5, 2, 5);
    fGeo.rotateX(-Math.PI / 2);
    const fp = fGeo.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const lx = fp.getX(i), zOut = fp.getZ(i) + 2.25, t = zOut / 4.5;
      const tap = Math.sin(Math.pow(t, 0.72) * Math.PI) * 1.15;
      const ay = Math.sin(t * Math.PI * 0.78) * 0.95 - t * t * 1.2 - Math.abs(lx) * 0.2;
      fp.setXYZ(i, lx * tap, ay, zOut);
    }
    fGeo.computeVertexNormals();
    _treeSharedMats = {
      barkMat: new THREE.MeshStandardMaterial({ color: 0x7c4720, map: bark.map, bumpMap: bark.bump, bumpScale: 0.22, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.08 }),
      leaf1Mat: new THREE.MeshStandardMaterial({ color: 0x168036, map: lf1.map, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.08 }),
      leaf2Mat: new THREE.MeshStandardMaterial({ color: 0x1ea344, map: lf2.map, roughness: 0.82, metalness: 0.0, envMapIntensity: 0.10, side: THREE.DoubleSide }),
      cocoMat: new THREE.MeshStandardMaterial({ color: 0x5d821c, roughness: 0.68, envMapIntensity: 0.12 }),
      frondGeo: fGeo
    };
    return _treeSharedMats;
  }

  function createLowPolyTree(x, z, palm = false, scale = 1.0) {
    const grp = new THREE.Group();
    const tm = getTreeSharedMats();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * scale, 0.54 * scale, (palm ? 7.6 : 4.6) * scale, 8), tm.barkMat);
    trunk.position.y = (palm ? 3.8 : 2.3) * scale; trunk.castShadow = true; trunk.receiveShadow = true;
    if (palm) {
      for (let i = 0; i < 8; i++) {
        const frond = new THREE.Mesh(tm.frondGeo, tm.leaf2Mat);
        frond.scale.setScalar(scale);
        const ang = (i / 8) * Math.PI * 2;
        frond.position.set(0, 7.5 * scale, 0);
        frond.rotation.y = ang; frond.rotation.x = (i % 2 === 0 ? -0.12 : 0.08);
        frond.castShadow = true; grp.add(frond);
      }
      for (let c = 0; c < 3; c++) {
        const ca = c * 2.09;
        const coco = new THREE.Mesh(new THREE.SphereGeometry(0.30 * scale, 7, 6), tm.cocoMat);
        coco.position.set(Math.sin(ca) * 0.42 * scale, 7.1 * scale, Math.cos(ca) * 0.42 * scale);
        grp.add(coco);
      }
    } else {
      const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(3.0 * scale, 1), tm.leaf1Mat); c1.position.y = 5.4 * scale; c1.scale.set(1.12, 0.88, 1.12); c1.castShadow = true; c1.receiveShadow = true;
      const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.3 * scale, 0), tm.leaf2Mat); c2.position.set(0.6 * scale, 7.0 * scale, 0.3 * scale); c2.scale.set(1.0, 0.85, 1.0); c2.receiveShadow = true;
      const c3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.65 * scale, 0), tm.leaf2Mat); c3.position.set(-0.4 * scale, 8.2 * scale, -0.3 * scale);
      grp.add(c1, c2, c3);
    }
    grp.add(trunk); grp.position.set(x, 0, z);
    return grp;
  }

  function createStreetLamp(x, z) {
    const grp = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 8.6, 6), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })); pole.position.y = 4.3;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 0.2), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })); arm.position.set(1.0, 8.4, 0);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); bulb.position.set(2.0, 8.2, 0);
    if (window.XyroxShaders && window.XyroxShaders.createGlowSprite) { const lg = window.XyroxShaders.createGlowSprite(0xfef08a, 5.2, 0.62); lg.position.set(2.0, 8.1, 0); grp.add(lg); }
    grp.add(pole, arm, bulb); grp.position.set(x, 0, z);
    return grp;
  }

  // ---------------- EXACT SOLID 3D WEDGE RAMP (MATCHES PHYSICS 100%) ----------------
  // Low entrance at +r.d/2 (y=0), smoothly rising to high lip at -r.d/2 (y=r.h)
  function createSolidRamp3D(r, isHyper = false) {
    const grp = new THREE.Group();
    const halfD = r.d / 2;

    // Extruded exact right-triangular 3D prism along X axis
    const shape = new THREE.Shape();
    // In 2D shape (sx, sy) extruded along sz (depth = r.w), then rotated -PI/2 around Y:
    // After rotation.y = -PI/2: local (sx, sy, sz) -> world (x = -sz, y = sy, z = sx)
    // So sx = +halfD -> z = +halfD (LOW entrance, sy = 0)
    //    sx = -halfD -> z = -halfD (HIGH lip, sy = r.h)
    shape.moveTo(halfD, 0);
    shape.lineTo(-halfD, 0);
    shape.lineTo(-halfD, r.h);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: r.w, bevelEnabled: false });
    geo.translate(0, 0, -r.w / 2);
    geo.rotateY(-Math.PI / 2);
    // Verification:
    // Point (sx=+halfD, sy=0)   -> (x=0, y=0,   z=+halfD) = SOUTH LOW ENTRANCE!
    // Point (sx=-halfD, sy=r.h) -> (x=0, y=r.h, z=-halfD) = NORTH HIGH LAUNCH LIP!

    const sideMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0x1e1b4b : 0x334155, roughness: 0.65, metalness: 0.25 });
    const wedge = new THREE.Mesh(geo, sideMat);
    wedge.castShadow = true; wedge.receiveShadow = true;
    grp.add(wedge);

    // Painted Chevron Driving Deck slightly above the exact sloped face (0.06m offset -> zero Z-fighting!)
    const c = document.createElement("canvas"); c.width = 256; c.height = 512;
    const x = c.getContext("2d");
    x.fillStyle = isHyper ? "#1e1b4b" : "#1e293b"; x.fillRect(0, 0, 256, 512);
    x.fillStyle = isHyper ? "#38bdf8" : "#facc15";
    x.fillRect(10, 0, 14, 512); x.fillRect(232, 0, 14, 512);
    // Forward UP arrows pointing toward high launch end
    for (let ay = 64; ay < 480; ay += 96) {
      x.beginPath();
      x.moveTo(128, ay - 26); x.lineTo(192, ay + 24); x.lineTo(162, ay + 24);
      x.lineTo(128, ay - 2); x.lineTo(94, ay + 24); x.lineTo(64, ay + 24);
      x.closePath(); x.fill();
    }
    const deckTex = new THREE.CanvasTexture(c);
    const slopeLen = Math.hypot(r.d, r.h);
    const slopeAng = Math.atan2(r.h, r.d);
    const deck = new THREE.Mesh(
      new THREE.PlaneGeometry(r.w - 0.3, slopeLen),
      new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.5 })
    );
    deck.position.set(0, r.h / 2 + 0.08, 0);
    deck.rotation.x = -Math.PI / 2 + slopeAng;
    grp.add(deck);

    // Side safety curbs along the slope edges
    const curbMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0xd946ef : 0xf59e0b, roughness: 0.35, metalness: 0.4 });
    [-r.w / 2 + 0.28, r.w / 2 - 0.28].forEach(cx => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, slopeLen), curbMat);
      curb.position.set(cx, r.h / 2 + 0.24, 0);
      curb.rotation.x = slopeAng;
      grp.add(curb);
    });

    grp.position.set(r.x, 0, r.z);
    return grp;
  }

  // ---------------- GTA-STYLE DYNAMIC CHUNK STREAMER + SOLID COLLIDERS ----------------
  function createChunkManager(parentGroup, regionData) {
    const CHUNK_SIZE = 140;
    const chunks = new Map(); // "cx,cz" -> { group, colliders }
    let activeColliders = [];

    function seeded(cx, cz, i) {
      const s = Math.sin(cx * 127.1 + cz * 311.7 + i * 74.7) * 43758.5453;
      return s - Math.floor(s);
    }

    function buildChunk(cx, cz) {
      const g = new THREE.Group();
      const colliders = [];
      const ox = cx * CHUNK_SIZE, oz = cz * CHUNK_SIZE;
      const roadLines = regionData.roadLines || [];
      const ramps = window.XYROX_DATA.RAMPS || [];

      const isForest = regionData.zones.some(z => z.forest && Math.abs(ox - z.x) < z.w * 0.6 && Math.abs(oz - z.z) < z.d * 0.6);
      const isBeach = (regionData.id === "xyrox" && ox > 160 && oz > 100) || (regionData.id === "hyper" && ox > 120);
      const treeCount = isForest ? 18 : 6;

      for (let i = 0; i < treeCount; i++) {
        const px = ox + (seeded(cx, cz, i * 3) - 0.5) * CHUNK_SIZE;
        const pz = oz + (seeded(cx, cz, i * 3 + 1) - 0.5) * CHUNK_SIZE;
        if (Math.abs(px) > 530 || Math.abs(pz) > 530) continue;
        if (roadLines.some(r => Math.abs(px - r) < 15 || Math.abs(pz - r) < 15)) continue;
        if (regionData.buildings.some(b => Math.abs(px - b.x) < b.w * 0.75 + 16 && Math.abs(pz - b.z) < b.d * 0.75 + 16)) continue;
        if (ramps.some(rm => Math.abs(px - rm.x) < rm.w + 8 && Math.abs(pz - rm.z) < rm.d + 8)) continue;
        const sc = 0.8 + seeded(cx, cz, i * 3 + 2) * 0.75;
        g.add(createLowPolyTree(px, pz, isBeach, sc));
        colliders.push({ x: px, z: pz, r: 0.75 * sc, topY: 9 * sc });
      }

      if (isForest) {
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
        for (let r = 0; r < 5; r++) {
          const rx = ox + (seeded(cx, cz, 50 + r * 2) - 0.5) * CHUNK_SIZE;
          const rz = oz + (seeded(cx, cz, 51 + r * 2) - 0.5) * CHUNK_SIZE;
          if (roadLines.some(l => Math.abs(rx - l) < 15 || Math.abs(rz - l) < 15)) continue;
          if (regionData.buildings.some(b => Math.abs(rx - b.x) < b.w * 0.75 + 12 && Math.abs(rz - b.z) < b.d * 0.75 + 12)) continue;
          const rad = 1.5 + seeded(cx, cz, 70 + r) * 2.0;
          const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), rockMat);
          rk.position.set(rx, rad * 0.65, rz); rk.castShadow = true; g.add(rk);
          colliders.push({ x: rx, z: rz, r: rad * 0.95, topY: rad * 1.5 });
        }
      }

      if (regionData.id === "hyper") {
        for (let p = 0; p < 3; p++) {
          const px = ox + (seeded(cx, cz, 80 + p) - 0.5) * CHUNK_SIZE;
          const pz = oz + (seeded(cx, cz, 90 + p) - 0.5) * CHUNK_SIZE;
          if (roadLines.some(l => Math.abs(px - l) < 13 || Math.abs(pz - l) < 13)) continue;
          if (regionData.buildings.some(b => Math.abs(px - b.x) < b.w * 0.8 + 10 && Math.abs(pz - b.z) < b.d * 0.8 + 10)) continue;
          const pyl = new THREE.Mesh(new THREE.BoxGeometry(1.2, 14, 1.2), new THREE.MeshBasicMaterial({ color: p % 2 === 0 ? 0x38bdf8 : 0xd946ef }));
          pyl.position.set(px, 7, pz); g.add(pyl);
          colliders.push({ x: px, z: pz, r: 0.9, topY: 14 });
        }
      }

      return { group: g, colliders };
    }

    function update(px, pz, radius = 2) {
      const pcx = Math.round(px / CHUNK_SIZE);
      const pcz = Math.round(pz / CHUNK_SIZE);
      const needed = new Set();

      for (let dx = -radius; dx <= radius; dx++) {
        for (let dz = -radius; dz <= radius; dz++) {
          const cx = pcx + dx, cz = pcz + dz;
          const key = `${cx},${cz}`;
          needed.add(key);
          if (!chunks.has(key)) {
            const ch = buildChunk(cx, cz);
            parentGroup.add(ch.group);
            chunks.set(key, ch);
          } else {
            chunks.get(key).group.visible = true;
          }
        }
      }

      let activeCount = 0;
      activeColliders = [];
      chunks.forEach((ch, key) => {
        if (!needed.has(key)) {
          ch.group.visible = false;
        } else {
          ch.group.visible = true;
          activeCount++;
          for (let i = 0; i < ch.colliders.length; i++) activeColliders.push(ch.colliders[i]);
        }
      });
      return activeCount;
    }

    function getActiveColliders() { return activeColliders; }

    function clearAll() {
      chunks.forEach(ch => parentGroup.remove(ch.group));
      chunks.clear();
      activeColliders = [];
    }

    return { update, getActiveColliders, clearAll };
  }


  // ---------------- 3D CITY BUS STOP SHELTER ----------------
  function createBusStop3D(bs, isHyper = false) {
    const grp = new THREE.Group();
    const steel = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, metalness: 0.8, roughness: 0.08 });
    const accent = new THREE.MeshBasicMaterial({ color: isHyper ? 0xd946ef : 0x38bdf8 });

    const pad = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.3, 3.6), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.7 })); pad.position.y = 0.15;
    const backG = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 0.18), glass); backG.position.set(0, 1.8, -1.2);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.28, 3.2), steel); roof.position.set(0, 3.55, -0.1); roof.castShadow = true;
    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.14, 3.3), accent); roofTrim.position.set(0, 3.42, -0.1);
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.4, 8), steel); p1.position.set(-2.7, 1.8, -1.2);
    const p2 = p1.clone(); p2.position.x = 2.7;
    const bench = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.55, 0.85), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })); bench.position.set(0, 0.65, -0.55);
    const signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.4, 8), steel); signPole.position.set(3.4, 2.2, 0.8);
    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.2, 0.16), new THREE.MeshBasicMaterial({ map: makeSignTexture("BUS STOP", "#0c4a6e", "#facc15") }));
    signBoard.position.set(3.4, 4.2, 0.8);
    const beacon = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.9, 18), new THREE.MeshBasicMaterial({ color: isHyper ? 0xd946ef : 0x38bdf8, side: THREE.DoubleSide }));
    beacon.rotation.x = -Math.PI / 2; beacon.position.set(0, 0.36, 1.6);

    const lbl = makeLabelSprite("BUS STOP: " + bs.name, "rgba(12,74,110,0.88)", "#facc15");
    lbl.scale.set(10, 1.6, 1); lbl.position.y = 5.8;

    grp.add(pad, backG, roof, roofTrim, p1, p2, bench, signPole, signBoard, beacon, lbl);
    grp.position.set(bs.x, 0, bs.z);
    grp.rotation.y = bs.rotY || 0;
    return grp;
  }

  // ---------------- CENTRAL PARK & GIANT ROTATING 3D FERRIS WHEEL ----------------
  function createCentralPark3D(park, poolWaterMat, isHyper = false) {
    const grp = new THREE.Group();
    const w = park.w || 72, d = park.d || 72;
    const grass = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, d), new THREE.MeshStandardMaterial({ color: isHyper ? 0x166534 : 0x22c55e, roughness: 0.85 }));
    grass.position.y = 0.21; grass.receiveShadow = true; grp.add(grass);

    // Cross Park Stone Walkways (Anti-Flicker PolygonOffset!)
    const pathMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const pathMat2 = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w - 4, 6), pathMat); p1.rotation.x = -Math.PI / 2; p1.position.y = 0.45;
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(6, d - 4), pathMat2); p2.rotation.x = -Math.PI / 2; p2.position.y = 0.465;
    grp.add(p1, p2);

    // Park Entrance Arch
    const archMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0x38bdf8 : 0xfacc15, metalness: 0.7, roughness: 0.25 });
    const aL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8.5, 1.2), archMat); aL.position.set(-5.5, 4.25, d / 2 - 2);
    const aR = aL.clone(); aR.position.x = 5.5;
    const aTop = new THREE.Mesh(new THREE.BoxGeometry(13.5, 2.2, 1.4), new THREE.MeshBasicMaterial({ map: makeSignTexture(isHyper ? "HYPER NEON PARK" : "XYROX CENTRAL PARK", "#14532d", "#fef08a") }));
    aTop.position.set(0, 8.6, d / 2 - 2);
    grp.add(aL, aR, aTop);

    // Scenic Duck Pond & Fountain in South-West Quadrant
    const pond = new THREE.Mesh(new THREE.CircleGeometry(10.5, 24), poolWaterMat || new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    pond.rotation.x = -Math.PI / 2; pond.position.set(-16, 0.48, 16);
    const pondRim = new THREE.Mesh(new THREE.TorusGeometry(10.6, 0.55, 8, 24), pathMat); pondRim.rotation.x = Math.PI / 2; pondRim.position.set(-16, 0.55, 16);
    grp.add(pond, pondRim);

    // Colorful Flowerbeds, Park Benches & Trees!
    const flowerCols = [0xf43f5e, 0xfacc15, 0xc084fc, 0x38bdf8];
    [[-18, -16], [18, 16], [18, -18], [-16, -24]].forEach((pos, idx) => {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(8, 0.5, 4.2), new THREE.MeshStandardMaterial({ color: 0x78350f })); bed.position.set(pos[0], 0.5, pos[1]);
      const flw = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 3.4), new THREE.MeshStandardMaterial({ color: flowerCols[idx % 4] })); flw.position.set(pos[0], 0.9, pos[1]);
      grp.add(bed, flw);
    });
    [[-26, 26], [26, 26], [-26, -26], [26, -26], [24, 6], [-24, -6]].forEach((tp, i) => {
      grp.add(createLowPolyTree(tp[0], tp[1], i % 2 === 0, 1.05));
    });
    // Park Benches
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 });
    [[-8, 6], [8, 6], [-8, -6], [8, -6]].forEach(bp => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.7, 1.0), benchMat); b.position.set(bp[0], 0.75, bp[1]); grp.add(b);
    });

    // === GIANT ANIMATED 3D FERRIS WHEEL (North-East Fun Zone!) ===
    const fwGroup = new THREE.Group(); fwGroup.position.set(14, 0.42, -12);
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.8, roughness: 0.2 });
    const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 20, 8), steelMat); leg1.position.set(-4.5, 9.2, 3.2); leg1.rotation.z = -0.22;
    const leg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 20, 8), steelMat); leg2.position.set(4.5, 9.2, 3.2); leg2.rotation.z = 0.22;
    const leg3 = leg1.clone(); leg3.position.z = -3.2;
    const leg4 = leg2.clone(); leg4.position.z = -3.2;
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 7.6, 12), archMat); axle.rotation.x = Math.PI / 2; axle.position.y = 18.2;
    fwGroup.add(leg1, leg2, leg3, leg4, axle);

    const wheelRotor = new THREE.Group(); wheelRotor.position.set(0, 18.2, 0);
    const wheelR = 14.2;
    const rimF = new THREE.Mesh(new THREE.TorusGeometry(wheelR, 0.35, 8, 32), new THREE.MeshBasicMaterial({ color: isHyper ? 0x38bdf8 : 0xfacc15 })); rimF.position.z = 1.6;
    const rimB = rimF.clone(); rimB.position.z = -1.6;
    wheelRotor.add(rimF, rimB);

    const gondolas = [];
    const cabinCols = [0xef4444, 0x38bdf8, 0xfacc15, 0x22c55e, 0xd946ef, 0xf97316];
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, wheelR * 2, 6), steelMat);
      spoke.rotation.z = ang; wheelRotor.add(spoke);

      const cabPivot = new THREE.Group();
      cabPivot.position.set(Math.cos(ang) * wheelR, Math.sin(ang) * wheelR, 0);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.3, 2.4), new THREE.MeshStandardMaterial({ color: cabinCols[i % cabinCols.length], roughness: 0.3, metalness: 0.35 }));
      cab.position.y = -1.2; cab.castShadow = true;
      cabPivot.add(cab);
      wheelRotor.add(cabPivot);
      gondolas.push(cabPivot);
    }
    fwGroup.add(wheelRotor);
    grp.add(fwGroup);

    const lbl = makeLabelSprite(park.name, "rgba(20,83,45,0.9)", "#fef08a");
    lbl.scale.set(16, 2.5, 1); lbl.position.set(0, 36, 0); grp.add(lbl);
    grp.position.set(park.x, 0, park.z);
    grp.userData = { wheelRotor, gondolas };
    return grp;
  }

  // ---------------- 3D WILDLIFE ZOO WITH HIGH-DETAIL ARTICULATED 3D ANIMALS! ----------------
  function create3DAnimal(type) {
    if (window.XyroxBioMorph && window.XyroxBioMorph.createDetailedAnimalMesh) {
      const m = window.XyroxBioMorph.createDetailedAnimalMesh(type, "", false);
      if (type === "elephant") m.scale.setScalar(0.95);
      else if (type === "lion") m.scale.setScalar(1.06);
      else if (type === "giraffe") m.scale.setScalar(1.04);
      else if (type === "deer") m.scale.setScalar(1.04);
      return m;
    }
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 1.8), mat); body.position.y = 1.4; grp.add(body);
    return grp;
  }

  function createWildlifeZoo3D(zoo) {
    const grp = new THREE.Group();
    const w = zoo.w || 74, d = zoo.d || 74;
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, d), new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 }));
    base.position.y = 0.21; base.receiveShadow = true; grp.add(base);

    // Central Visitor Viewing Crosswalk (Anti-Flicker PolygonOffset!)
    const walkMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.78, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const walkMat2 = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.78, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const w1 = new THREE.Mesh(new THREE.PlaneGeometry(w - 4, 8), walkMat); w1.rotation.x = -Math.PI / 2; w1.position.y = 0.45;
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(8, d - 4), walkMat2); w2.rotation.x = -Math.PI / 2; w2.position.y = 0.465;
    grp.add(w1, w2);

    // Grand Wooden Zoo Entrance Gate
    const wood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const gL = new THREE.Mesh(new THREE.BoxGeometry(1.6, 9, 1.6), wood); gL.position.set(-6.5, 4.5, d / 2 - 2);
    const gR = gL.clone(); gR.position.x = 6.5;
    const gSign = new THREE.Mesh(new THREE.BoxGeometry(16, 2.6, 1.2), new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX WILDLIFE ZOO", "#365314", "#fef08a") }));
    gSign.position.set(0, 9.2, d / 2 - 2);
    grp.add(gL, gR, gSign);

    // 4 Fenced Animal Enclosures with Living Animated 3D Animals!
    const habitats = [
      { cx: -19, cz: -19, label: "ELEPHANT SANCTUARY", type: "elephant", count: 2, floorCol: 0x65a30d },
      { cx:  19, cz: -19, label: "GIRAFFE SAVANNA",    type: "giraffe",  count: 2, floorCol: 0xca8a04 },
      { cx: -19, cz:  19, label: "ROYAL LION PRIDE",   type: "lion",     count: 2, floorCol: 0xd97706 },
      { cx:  19, cz:  19, label: "SPOTTED DEER PARK",  type: "deer",     count: 3, floorCol: 0x16a34a }
    ];
    const fenceMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.7 });
    const animals = [];

    habitats.forEach(h => {
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ color: h.floorCol, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
      pad.rotation.x = -Math.PI / 2; pad.position.set(h.cx, 0.47, h.cz); grp.add(pad);
      // 4 Low Viewing Fence Rails
      const fN = new THREE.Mesh(new THREE.BoxGeometry(24, 1.6, 0.35), fenceMat); fN.position.set(h.cx, 1.2, h.cz - 12);
      const fS = fN.clone(); fS.position.z = h.cz + 12;
      const fW = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.6, 24), fenceMat); fW.position.set(h.cx - 12, 1.2, h.cz);
      const fE = fW.clone(); fE.position.x = h.cx + 12;
      const sgn = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.5, 0.25), new THREE.MeshBasicMaterial({ map: makeSignTexture(h.label, "#1c1917", "#facc15") }));
      sgn.position.set(h.cx, 3.0, h.cz + (h.cz < 0 ? 12 : -12));
      grp.add(fN, fS, fW, fE, sgn, createLowPolyTree(h.cx - 8, h.cz - 8, false, 0.9));

      for (let i = 0; i < h.count; i++) {
        const am = create3DAnimal(h.type);
        const ax = h.cx + (i - 0.5) * 6, az = h.cz + (i % 2 === 0 ? -2 : 3);
        am.position.set(ax, 0.46, az);
        grp.add(am);
        animals.push({ mesh: am, cx: h.cx, cz: h.cz, angle: i * 2.1, speed: 0.012 + i * 0.004, rad: 4.5 + i * 1.6 });
      }
    });

    const lbl = makeLabelSprite(zoo.name, "rgba(54,83,20,0.92)", "#fef08a");
    lbl.scale.set(16, 2.5, 1); lbl.position.set(0, 14, 0); grp.add(lbl);
    grp.position.set(zoo.x, 0, zoo.z);
    grp.userData = { animals };
    return grp;
  }

  // ---------------- 3D FOOTBALL TURF WITH 2 GOAL NETS + INTERACTIVE PHYSICS BALL ----------------
  function makeSoccerBallTexture() {
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const x = c.getContext("2d");
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, 128, 128);
    x.fillStyle = "#09090b";
    for (let r = 0; r < 4; r++) for (let col = 0; col < 4; col++) {
      if ((r + col) % 2 === 0) {
        x.beginPath(); x.arc(col * 32 + 16, r * 32 + 16, 10, 0, Math.PI * 2); x.fill();
      }
    }
    return new THREE.CanvasTexture(c);
  }

  function makeFootballPitchTexture() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    // Lush Alternating Mowed Green Turf Stripes!
    for (let i = 0; i < 12; i++) {
      x.fillStyle = i % 2 === 0 ? "#15803d" : "#16a34a";
      x.fillRect(i * (512 / 12), 0, 512 / 12 + 1, 512);
    }
    // Crisp White Pitch Markings (Boundary, Halfway Line, Center Circle, Penalty Boxes!)
    x.strokeStyle = "#ffffff"; x.lineWidth = 6;
    x.strokeRect(18, 18, 476, 476);
    x.beginPath(); x.moveTo(256, 18); x.lineTo(256, 494); x.stroke();
    x.beginPath(); x.arc(256, 256, 56, 0, Math.PI * 2); x.stroke();
    x.fillStyle = "#ffffff"; x.beginPath(); x.arc(256, 256, 6, 0, Math.PI * 2); x.fill();
    // Left & Right Penalty Boxes
    x.strokeRect(18, 136, 86, 240);
    x.strokeRect(18, 196, 36, 120);
    x.strokeRect(408, 136, 86, 240);
    x.strokeRect(458, 196, 36, 120);
    return new THREE.CanvasTexture(c);
  }

  function createFootballTurf3D(turf, isHyper = false) {
    const grp = new THREE.Group();
    const w = turf.w || 68, d = turf.d || 44;

    // Turf Concrete Apron + Striped Pitch Surface
    const apron = new THREE.Mesh(new THREE.BoxGeometry(w, 0.38, d), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
    apron.position.y = 0.19; apron.receiveShadow = true; grp.add(apron);

    const pitchW = w - 6, pitchD = d - 6;
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(pitchW, pitchD), new THREE.MeshStandardMaterial({ map: makeFootballPitchTexture(), roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    pitch.rotation.x = -Math.PI / 2; pitch.position.y = 0.43; pitch.receiveShadow = true; grp.add(pitch);

    // 2 Detailed 3D Goalposts with White Mesh Nets (West = AWAY Goal, East = HOME Goal!)
    const postMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.5, roughness: 0.2 });
    const netMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, wireframe: true, transparent: true, opacity: 0.72 });
    const goalW = 11.5, goalH = 4.6, goalD = 3.2;

    [-1, 1].forEach(side => {
      const gx = side * (pitchW / 2 - 1.2);
      const gGrp = new THREE.Group(); gGrp.position.set(gx, 0.42, 0);
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, goalH, 8), postMat); pL.position.set(0, goalH / 2, -goalW / 2);
      const pR = pL.clone(); pR.position.z = goalW / 2;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, goalW, 8), postMat); bar.rotation.x = Math.PI / 2; bar.position.set(0, goalH, 0);
      // 3D Back & Side Goal Netting!
      const backNet = new THREE.Mesh(new THREE.PlaneGeometry(goalW, goalH, 10, 5), netMat);
      backNet.rotation.y = Math.PI / 2; backNet.position.set(side * goalD, goalH / 2, 0);
      const topNet = new THREE.Mesh(new THREE.PlaneGeometry(goalD, goalW, 4, 10), netMat);
      topNet.rotation.x = Math.PI / 2; topNet.position.set(side * goalD / 2, goalH, 0);
      const sideNet1 = new THREE.Mesh(new THREE.PlaneGeometry(goalD, goalH, 4, 5), netMat); sideNet1.position.set(side * goalD / 2, goalH / 2, -goalW / 2);
      const sideNet2 = sideNet1.clone(); sideNet2.position.z = goalW / 2;
      gGrp.add(pL, pR, bar, backNet, topNet, sideNet1, sideNet2);
      grp.add(gGrp);
    });

    // Low Perimeter Turf Boards + 4 Tall Stadium Floodlight Towers + Scoreboard!
    const boardMat = new THREE.MeshStandardMaterial({ color: isHyper ? 0x38bdf8 : 0x0f172a, roughness: 0.4 });
    const bN = new THREE.Mesh(new THREE.BoxGeometry(w - 2, 1.3, 0.45), boardMat); bN.position.set(0, 0.9, -d / 2 + 0.8);
    const bS1 = new THREE.Mesh(new THREE.BoxGeometry(w / 2 - 6, 1.3, 0.45), boardMat); bS1.position.set(-w / 4 - 2.5, 0.9, d / 2 - 0.8);
    const bS2 = bS1.clone(); bS2.position.x = w / 4 + 2.5; // Open South Entrance Gap!
    grp.add(bN, bS1, bS2);

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 17, 8), poleMat); m.position.set(c[0] * (w / 2 - 1.5), 8.5, c[1] * (d / 2 - 1.5));
      const bank = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 0.7), new THREE.MeshBasicMaterial({ color: 0xfef9c3 })); bank.position.set(c[0] * (w / 2 - 1.5), 17.2, c[1] * (d / 2 - 1.5));
      grp.add(m, bank);
    });

    const boardSign = new THREE.Mesh(new THREE.BoxGeometry(16, 2.8, 0.5), new THREE.MeshBasicMaterial({ map: makeSignTexture("CHAMPIONS FOOTBALL TURF", "#064e3b", "#facc15") }));
    boardSign.position.set(0, 7.5, -d / 2 + 0.8); grp.add(boardSign);

    // Interactive 3D Physics Soccer Ball (Spawned in World Coordinates inside engine3d.js!)
    const ballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 16, 14),
      new THREE.MeshStandardMaterial({ map: makeSoccerBallTexture(), roughness: 0.35, metalness: 0.05 })
    );
    ballMesh.castShadow = true;

    const lbl = makeLabelSprite(turf.name, "rgba(6,78,59,0.92)", "#4ade80");
    lbl.scale.set(16, 2.5, 1); lbl.position.set(0, 14, 0); grp.add(lbl);
    grp.position.set(turf.x, 0, turf.z);

    return {
      group: grp,
      ballMesh,
      bounds: { cx: turf.x, cz: turf.z, halfW: pitchW / 2 - 1.0, halfD: pitchD / 2 - 1.0, goalHalfZ: goalW / 2 - 0.4, goalX: pitchW / 2 - 1.2 }
    };
  }


  // ---------------- 3D GOLDEN CAR KEY (FOR TAXI JOB HANDOVER ANIMATION!) ----------------
  function create3DCarKeyMesh() {
    const grp = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.95, roughness: 0.12 });
    const fobMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.25, metalness: 0.5 });
    const fob = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.62), fobMat);
    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.22), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); btn.position.z = 0.05;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.65), gold); blade.position.set(0, 0, 0.58);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 12), gold); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0, -0.44);
    grp.add(fob, btn, blade, ring);
    return grp;
  }

  // ---------------- ANIMATED 3D WAITING TAXI PASSENGER ----------------
  function createTaxiWaitingPassenger(color, name, gender = "male") {
    const grp = new THREE.Group();
    const person = createDudeCharacter(color, "TAXI: " + name, false, "none", gender);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.8, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.42;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 95, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.y = 47.5;
    grp.add(person, ring, beam);
    grp.userData = { person, ring, beam };
    return grp;
  }

  // ---------------- GLOWING 3D HEART PARTICLE (CO-SLEEP ROMANTIC MOOD!) ----------------
  function createHeartParticleMesh(color = 0xf43f5e) {
    const grp = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 });
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), mat); l.position.set(-0.14, 0.1, 0);
    const r = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), mat); r.position.set(0.14, 0.1, 0);
    const bot = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.46, 8), mat); bot.rotation.x = Math.PI; bot.position.set(0, -0.14, 0);
    grp.add(l, r, bot);
    return grp;
  }

  // ---------------- PREMIUM 3D COMMERCIAL AIRLINER CABIN INTERIOR (INDOOR FLIGHT + BOARDING!) ----------------
  function makeSpeechBubbleSprite(senderName, text) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 112;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(8, 18, 42, 0.94)";
    x.fillRect(10, 8, 492, 82);
    x.strokeStyle = "#facc15"; x.lineWidth = 4; x.strokeRect(10, 8, 492, 82);
    x.fillStyle = "#38bdf8"; x.font = "900 21px 'Segoe UI', sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(String(senderName || "Friend").slice(0, 18).toUpperCase(), 256, 30);
    x.fillStyle = "#ffffff"; x.font = "800 24px 'Segoe UI', sans-serif";
    x.fillText(String(text || "").slice(0, 32), 256, 64);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
    sp.scale.set(6.8, 1.5, 1);
    return sp;
  }

  function createAirplaneCabin3D(destName, isHyper = false, playerColor = "#38bdf8", playerGlasses = "classic", playerGender = "male", crewList = null) {
    const grp = new THREE.Group();
    const cabL = 28, cabW = 7.4, cabH = 4.8;

    // Warm Cabin Lighting + Futuristic Blue Mood LED Strip
    grp.add(new THREE.AmbientLight(0xe0f2fe, 0.78));
    const p1 = new THREE.PointLight(0xffffff, 1.1, 32); p1.position.set(0, 4.1, 4);
    const p2 = new THREE.PointLight(isHyper ? 0xd946ef : 0x38bdf8, 0.85, 32); p2.position.set(0, 4.1, -6);
    grp.add(p1, p2);

    // Carpeted Center Aisle Floor + Glowing Safety Strip Lights!
    const floor = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.3, cabL), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }));
    floor.position.y = -0.15; grp.add(floor);
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(1.9, cabL - 1), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.9 }));
    carpet.rotation.x = -Math.PI / 2; carpet.position.y = 0.03; grp.add(carpet);
    [-0.95, 0.95].forEach(lx => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, cabL - 2), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      strip.position.set(lx, 0.04, 0); grp.add(strip);
    });

    // Curved Cabin Ceiling + Side Walls + Overhead Luggage Bins
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, metalness: 0.1 });
    const binMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.15 });
    const ceil = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.4, cabL), wallMat); ceil.position.y = cabH; grp.add(ceil);
    const moodLed = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, cabL - 2), new THREE.MeshBasicMaterial({ color: isHyper ? 0xd946ef : 0x38bdf8 }));
    moodLed.position.set(0, cabH - 0.22, 0); grp.add(moodLed);

    // Front Cockpit Bulkhead Door + Destination Flight Display!
    const bulkF = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, 0.4), wallMat); bulkF.position.set(0, cabH / 2, -cabL / 2);
    const bulkB = bulkF.clone(); bulkB.position.z = cabL / 2;
    const fltScr = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.3), new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX AIR -> " + destName, "#0c4a6e", "#facc15") }));
    fltScr.position.set(0, 3.3, -cabL / 2 + 0.25);
    grp.add(bulkF, bulkB, fltScr);

    // Left & Right Cabin Walls with Oval Window Cutouts & Sky Panels Looking Outside!
    [-1, 1].forEach(side => {
      const wx = side * (cabW / 2);
      const lowWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.6, cabL), wallMat); lowWall.position.set(wx, 0.8, 0);
      const hiWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.6, cabL), wallMat); hiWall.position.set(wx, 4.0, 0);
      const bin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.95, cabL - 2), binMat); bin.position.set(side * (cabW / 2 - 0.85), 3.75, 0);
      grp.add(lowWall, hiWall, bin);
      // Window Pillars between oval glass windows!
      for (let z = -12; z <= 12; z += 3.2) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.6, 1.5), wallMat); pillar.position.set(wx, 2.4, z);
        const wFrame = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 6, 14), new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }));
        wFrame.rotation.y = Math.PI / 2; wFrame.scale.set(0.85, 1.25, 1); wFrame.position.set(wx - side * 0.14, 2.4, z + 1.6);
        grp.add(pillar, wFrame);
      }
    });

    // Animated Exterior Sky + Drifting 3D Clouds visible right outside the cabin windows!
    const extSkyMat = new THREE.MeshBasicMaterial({ color: isHyper ? 0x1e1b4b : 0x38bdf8, side: THREE.BackSide });
    const extBox = new THREE.Mesh(new THREE.BoxGeometry(90, 50, 120), extSkyMat); extBox.position.y = 4; grp.add(extBox);
    const cabinClouds = [];
    const cMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 });
    for (let i = 0; i < 18; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const cl = new THREE.Mesh(new THREE.BoxGeometry(4.5 + (i % 3) * 2, 1.8, 7.5 + (i % 4) * 2), cMat);
      cl.position.set(side * (11 + (i % 4) * 4), 0.5 + (i % 3) * 2.2, -50 + i * 6);
      grp.add(cl); cabinClouds.push(cl);
    }
    // Airplane Wing visible right out the window!
    const winWing = new THREE.Mesh(new THREE.BoxGeometry(14, 0.32, 4.8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.2 }));
    winWing.position.set(10.5, 1.1, -1.5); winWing.rotation.y = -0.22; grp.add(winWing);

    // Rows of Plush Blue Business-Class Airline Seats!
    const seatMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    for (let z = -9.5; z <= 9.5; z += 3.1) {
      [-2.35, -1.35, 1.35, 2.35].forEach(sx => {
        const sBase = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.55, 0.92), seatMat); sBase.position.set(sx, 0.55, z);
        const sBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.45, 0.24), seatMat); sBack.position.set(sx, 1.32, z + 0.36);
        const sHead = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.14), headMat); sHead.position.set(sx, 1.92, z + 0.24);
        grp.add(sBase, sBack, sHead);
      });
    }

    // Friendly Flight Attendant welcoming passengers at front galley + ALL Multiplayer Squad Friends inside cabin!
    const crew = createDudeCharacter("#0284c7", "Flight Crew", false, "none", "female");
    crew.position.set(-1.1, 0, -11.5); crew.rotation.y = 0.25;
    grp.add(crew);

    const passengers = (Array.isArray(crewList) && crewList.length > 0)
      ? crewList
      : [{ name: "", outfitColor: playerColor, glasses: playerGlasses, gender: playerGender, isVIP: false }];

    // Adjacent Window & Aisle Seats for up to 8 Multiplayer Friends!
    const seatCoords = [
      { x: 1.35,  z: -0.2 }, { x: 2.35,  z: -0.2 },
      { x: -1.35, z: -0.2 }, { x: -2.35, z: -0.2 },
      { x: 1.35,  z: -3.3 }, { x: 2.35,  z: -3.3 },
      { x: -1.35, z: -3.3 }, { x: -2.35, z: -3.3 }
    ];
    const cabinPassengers = [];
    passengers.slice(0, 8).forEach((pm, idx) => {
      const m = (pm.animalForm && window.XyroxBioMorph && window.XyroxBioMorph.createDetailedAnimalMesh)
        ? window.XyroxBioMorph.createDetailedAnimalMesh(pm.animalForm, pm.name || "", !!pm.isVIP)
        : createDudeCharacter(pm.outfitColor || playerColor, pm.name || "", !!pm.isVIP, pm.glasses || "classic", pm.gender || "male", pm.custom || null);
      m.position.set(0, 0, 10.5 + idx * 1.9);
      m.rotation.y = Math.PI;
      grp.add(m);
      cabinPassengers.push({ mesh: m, idx, seat: seatCoords[idx % seatCoords.length], startZ: 10.5 + idx * 1.9 });
    });

    const cabinPlayer = cabinPassengers[0] ? cabinPassengers[0].mesh : null;
    grp.userData = { cabinClouds, cabinPlayer, cabinPassengers, crew };
    return grp;
  }


  // ---------------- v28.0 PER-VEHICLE STRUCTURE-MATCHED 1ST-PERSON COCKPIT VIEW MODELS! ----------------
  // Every single vehicle class builds a distinct interior cockpit matching its exact structure, steering & paint color:
  // F1 (Halo + Butterfly Wheel) | Cybertruck (Tesla Yoke + Steel Wedge) | Hypercars (D-Wheel + Paddles)
  // Rolls/Luxury (Wood Wheel + Spirit Hood Ornament) | G-Wagon (Boxy Hood Pods) | Monster (Roll Cage)
  // Taxi (Digital Fare Meter) | Muscle (Dual Chrome Pods) | Bus (Wide Panoramic Windshield + Big Tilted Wheel + Fare Box)
  // Superbike / Cruiser / Scooter (3 Distinct Handlebars) | Helicopter & Fighter Jet (Aviation Stick + HUD Canopy) | Yacht (Ship Wheel)!
  function createVehicleCockpitViewModel(spec, skinHex = "#f5c6a5", sleeveHex = "#38bdf8", pantHex = "#1e3a8a", shoeHex = "#09090b") {
    const grp = new THREE.Group();
    const s = spec || {};
    const shape = s.shape || "muscle";
    const isBike = !!s.bike;
    const isBus = !!s.bus;
    const isAir = (s.cat === "air");
    const isBoat = (s.cat === "boat" || shape === "yacht");
    const bodyHex = (s.color !== undefined) ? s.color : 0x38bdf8;
    const accentHex = s.neon ? 0x06b6d4 : (shape === "ferrari" || shape === "f1") ? 0xef4444 : (shape === "lambo" || shape === "taxi") ? 0xfacc15 : (shape === "porsche") ? 0x22c55e : (shape === "rolls") ? 0xfbbf24 : 0x38bdf8;

    const dashDark  = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.44, metalness: 0.30 });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.32, metalness: 0.45 });
    const steelMat  = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.82 });
    const woodMat   = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.36, metalness: 0.16 });
    const creamMat  = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.55, metalness: 0.08 });
    const paintMat  = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.22, metalness: 0.58 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.90 });
    const leatherMat= new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.56, metalness: 0.12 });
    const skinMat   = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex), roughness: 0.58 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(sleeveHex), roughness: 0.45 });
    const accGlow   = new THREE.MeshBasicMaterial({ color: accentHex });
    const goldGlow  = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const greenGlow = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
    const redGlow   = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    const steeringPivot = new THREE.Group();
    let steerMode = "wheel"; // "wheel" | "bar" | "stick"

    function addGrippingHands(pivot, radiusX, yOff, zOff, armAngX = 0.42) {
      [-1, 1].forEach(side => {
        const hand = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.095, 0.088), skinMat);
        hand.position.set(side * radiusX, yOff, zOff);
        const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.092, 0.05), chromeMat);
        cuff.position.set(side * (radiusX + 0.045), yOff - 0.06, zOff + 0.08);
        cuff.rotation.set(armAngX, side * 0.24, 0);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.096, 0.38), sleeveMat);
        arm.position.set(side * (radiusX + 0.105), yOff - 0.17, zOff + 0.24);
        arm.rotation.set(armAngX, side * 0.24, 0);
        pivot.add(hand, cuff, arm);
      });
    }

    if (isBike) {
      steerMode = "bar";
      const bStyle = s.bikeStyle || "superbike";
      if (bStyle === "scooter") {
        // ELECTRIC CITY SCOOTER: Upright stem, mini digital battery speedo, front painted shield & basket!
        const shield = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.18), paintMat);
        shield.position.set(0, -0.44, -0.78);
        const basket = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.26), new THREE.MeshStandardMaterial({ color: 0x475569, wireframe: true }));
        basket.position.set(0, -0.34, -0.96);
        grp.add(shield, basket);

        steeringPivot.position.set(0, -0.28, -0.58);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.34, 10), chromeMat); stem.position.y = -0.14;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.68, 10), chromeMat); bar.rotation.z = Math.PI / 2;
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.10, 0.08), dashDark); pod.position.set(0, 0.04, -0.02);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.065), greenGlow); scr.position.set(0, 0.045, 0.022);
        steeringPivot.add(stem, bar, pod, scr);
        [-1, 1].forEach(side => {
          const g = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.15, 8), leatherMat);
          g.rotation.z = Math.PI / 2; g.position.set(side * 0.28, 0, 0.01);
          steeringPivot.add(g);
        });
        addGrippingHands(steeringPivot, 0.29, 0.02, 0.05, 0.15);
      } else if (bStyle === "cruiser") {
        // HARLEY / ROYAL CLASSIC CRUISER: High chrome wide bars, twin round chrome dials & classic round headlamp!
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.14, 16), chromeMat);
        lamp.rotation.x = Math.PI / 2; lamp.position.set(0, -0.34, -0.92);
        const tank = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.45), paintMat);
        tank.position.set(0, -0.52, -0.52);
        grp.add(lamp, tank);

        steeringPivot.position.set(0, -0.22, -0.56);
        const riserL = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.20, 8), chromeMat); riserL.position.set(-0.08, -0.10, 0);
        const riserR = riserL.clone(); riserR.position.x = 0.08;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.94, 10), chromeMat); bar.rotation.z = Math.PI / 2;
        const dialL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 16), chromeMat); dialL.rotation.x = Math.PI / 2 - 0.4; dialL.position.set(-0.08, -0.02, -0.05);
        const dialR = dialL.clone(); dialR.position.x = 0.08;
        const faceL = new THREE.Mesh(new THREE.CircleGeometry(0.052, 16), goldGlow); faceL.position.set(-0.08, -0.008, -0.026); faceL.rotation.x = -0.4;
        const faceR = new THREE.Mesh(new THREE.CircleGeometry(0.052, 16), accGlow); faceR.position.set(0.08, -0.008, -0.026); faceR.rotation.x = -0.4;
        steeringPivot.add(riserL, riserR, bar, dialL, dialR, faceL, faceR);
        [-1, 1].forEach(side => {
          const g = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.18, 10), leatherMat);
          g.rotation.z = Math.PI / 2; g.position.set(side * 0.40, 0, 0.04); g.rotation.y = side * 0.22;
          const mir = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.015, 12), chromeMat);
          mir.rotation.x = Math.PI / 2; mir.position.set(side * 0.38, 0.15, -0.02);
          steeringPivot.add(g, mir);
        });
        addGrippingHands(steeringPivot, 0.40, 0.02, 0.07, 0.12);
      } else {
        // SUPERBIKE (Ducati / Ninja H2R / BMW S1000RR / Cyber Moto): Low clip-on bars, aerodynamic painted fairing & bubble windscreen!
        const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.26, 0.44), paintMat);
        fairing.position.set(0, -0.35, -0.82); fairing.rotation.x = 0.28;
        const windScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(0.58, 0.36),
          new THREE.MeshStandardMaterial({ color: accentHex, transparent: true, opacity: 0.24, roughness: 0.08, metalness: 0.85, side: THREE.DoubleSide })
        );
        windScreen.position.set(0, -0.06, -0.86); windScreen.rotation.x = -0.58;
        const tft = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.05), dashDark); tft.position.set(0, -0.25, -0.68); tft.rotation.x = -0.35;
        const tftScr = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.095), accGlow); tftScr.position.set(0, -0.245, -0.652); tftScr.rotation.x = -0.35;
        const shiftBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.02), redGlow); shiftBar.position.set(0, -0.185, -0.65);
        grp.add(fairing, windScreen, tft, tftScr, shiftBar);

        steeringPivot.position.set(0, -0.37, -0.55);
        const triple = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.10), chromeMat);
        steeringPivot.add(triple);
        [-1, 1].forEach(side => {
          const clip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 10), chromeMat);
          clip.rotation.z = Math.PI / 2 - side * 0.18; clip.rotation.y = side * 0.22;
          clip.position.set(side * 0.26, -0.02, 0.03);
          const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.16, 10), leatherMat);
          grip.rotation.z = Math.PI / 2 - side * 0.18; grip.rotation.y = side * 0.22;
          grip.position.set(side * 0.34, -0.03, 0.05);
          steeringPivot.add(clip, grip);
        });
        addGrippingHands(steeringPivot, 0.35, -0.01, 0.07, 0.22);
      }
      grp.add(steeringPivot);

    } else if (isAir) {
      // HELICOPTER & JET AVIATION COCKPIT: Glass canopy frame, glowing MFD radar/altimeter & 2-axis Cyclic Flight Stick!
      steerMode = "stick";
      const isFighter = (s.jetStyle === "fighter");
      const dash = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.26, 0.65), dashDark);
      dash.position.set(0, -0.44, -0.78);
      const mfdL = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.24), greenGlow); mfdL.position.set(-0.42, -0.26, -0.64); mfdL.rotation.x = -0.18;
      const mfdC = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.24), accGlow);   mfdC.position.set(0, -0.26, -0.64); mfdC.rotation.x = -0.18;
      const mfdR = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.24), goldGlow);  mfdR.position.set(0.42, -0.26, -0.64); mfdR.rotation.x = -0.18;
      const canopyL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.10), carbonMat); canopyL.position.set(-0.92, 0.12, -0.65); canopyL.rotation.set(0.30, 0, -0.24);
      const canopyR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.10), carbonMat); canopyR.position.set(0.92, 0.12, -0.65); canopyR.rotation.set(0.30, 0, 0.24);
      const topArch = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 0.14), carbonMat); topArch.position.set(0, 0.58, -0.52);
      grp.add(dash, mfdL, mfdC, mfdR, canopyL, canopyR, topArch);

      if (isFighter) {
        // Translucent Green Fighter HUD Targeting Glass right in front of pilot!
        const hudGlass = new THREE.Mesh(
          new THREE.PlaneGeometry(0.44, 0.34),
          new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
        );
        hudGlass.position.set(0, -0.02, -0.68);
        const reticle = new THREE.Mesh(new THREE.RingGeometry(0.055, 0.068, 20), greenGlow);
        reticle.position.set(0, -0.02, -0.675);
        grp.add(hudGlass, reticle);
      }

      steeringPivot.position.set(0, -0.46, -0.50);
      const stickShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.30, 10), carbonMat); stickShaft.position.y = 0.14;
      const stickGrip  = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.09), leatherMat); stickGrip.position.set(0, 0.28, 0.01);
      const triggerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.04), redGlow); triggerBtn.position.set(0, 0.33, -0.03);
      const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.095, 0.095), skinMat); rHand.position.set(0.02, 0.28, 0.03);
      const rArm  = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.38), sleeveMat); rArm.position.set(0.14, 0.18, 0.22); rArm.rotation.set(0.35, 0.45, 0);
      steeringPivot.add(stickShaft, stickGrip, triggerBtn, rHand, rArm);
      // Left throttle hand resting on left throttle lever
      const thrBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.26), carbonMat); thrBase.position.set(-0.48, -0.34, -0.54);
      const lHand   = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.085, 0.10), skinMat); lHand.position.set(-0.48, -0.26, -0.52);
      const lArm    = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.36), sleeveMat); lArm.position.set(-0.46, -0.32, -0.30); lArm.rotation.x = 0.25;
      grp.add(thrBase, lHand, lArm, steeringPivot);

    } else if (isBoat) {
      // LUXURY SUPERYACHT CAPTAIN'S BRIDGE: Teak wood console + Spoked Captain's Ship Wheel!
      const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.28, 0.62), woodMat); consoleBox.position.set(0, -0.44, -0.78);
      const sonar = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.22), accGlow); sonar.position.set(0.45, -0.28, -0.64);
      const bowDeck = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.25), creamMat); bowDeck.position.set(0, -0.48, -1.55);
      grp.add(consoleBox, sonar, bowDeck);

      steeringPivot.position.set(0, -0.28, -0.50); steeringPivot.rotation.x = -0.32;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 10, 24), woodMat);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 14), chromeMat); hub.rotation.x = Math.PI / 2;
      steeringPivot.add(rim, hub);
      for (let k = 0; k < 6; k++) {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.56, 6), woodMat);
        sp.rotation.z = (k / 6) * Math.PI;
        steeringPivot.add(sp);
      }
      addGrippingHands(steeringPivot, 0.22, 0.01, 0.02);
      grp.add(steeringPivot);

    } else if (shape === "f1") {
      // FORMULA 1 HYPER RACER: Open-wheel nose cone, front tires visible on sides, CENTER HALO BAR & F1 Butterfly Wheel!
      const tub = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.26, 0.72), carbonMat); tub.position.set(0, -0.42, -0.78);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 1.35), paintMat); nose.position.set(0, -0.42, -1.55); nose.rotation.x = 0.07;
      const wheelL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.26, 16), leatherMat); wheelL.rotation.z = Math.PI / 2; wheelL.position.set(-0.68, -0.36, -1.35);
      const wheelR = wheelL.clone(); wheelR.position.x = 0.68;
      // Iconic F1 Center Halo Titanium Protection Bar!
      const haloPost = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.52, 10), carbonMat); haloPost.position.set(0, 0.02, -0.82); haloPost.rotation.x = 0.28;
      const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 10, 24, Math.PI), carbonMat); haloRing.rotation.x = Math.PI / 2; haloRing.position.set(0, 0.26, -0.22);
      grp.add(tub, nose, wheelL, wheelR, haloPost, haloRing);

      steeringPivot.position.set(0, -0.24, -0.48); steeringPivot.rotation.x = -0.15;
      const f1Plate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.19, 0.045), carbonMat);
      const f1Scr   = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.085), accGlow); f1Scr.position.set(0, 0.01, 0.025);
      const ledL    = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), greenGlow); ledL.position.set(-0.07, 0.075, 0.025);
      const ledC    = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), goldGlow);  ledC.position.set(0, 0.075, 0.025);
      const ledR    = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), redGlow);   ledR.position.set(0.07, 0.075, 0.025);
      const gL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.18, 0.06), leatherMat); gL.position.set(-0.18, 0, 0.01);
      const gR = gL.clone(); gR.position.x = 0.18;
      steeringPivot.add(f1Plate, f1Scr, ledL, ledC, ledR, gL, gR);
      addGrippingHands(steeringPivot, 0.19, 0.0, 0.03);
      grp.add(steeringPivot);

    } else if (shape === "cybertruck") {
      // TESLA CYBERTRUCK: Angular metallic stainless dash, huge center touchscreen & OPEN-TOP TESLA YOKE WHEEL!
      const dash = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.20, 0.72), steelMat); dash.position.set(0, -0.42, -0.82);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.07, 1.05), steelMat); hood.position.set(0, -0.46, -1.52); hood.rotation.x = 0.09;
      const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.04), dashDark); tablet.position.set(0.56, -0.26, -0.66); tablet.rotation.y = -0.18;
      const tabScr = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.24), accGlow); tabScr.position.set(0.55, -0.26, -0.638); tabScr.rotation.y = -0.18;
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.15, 0.12), steelMat); pL.position.set(-0.92, 0.14, -0.72); pL.rotation.set(0.48, 0, -0.22);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.15, 0.12), steelMat); pR.position.set(1.12, 0.14, -0.72); pR.rotation.set(0.48, 0, 0.22);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.18), steelMat); roof.position.set(0.10, 0.58, -0.54);
      grp.add(dash, hood, tablet, tabScr, pL, pR, roof);

      steeringPivot.position.set(0, -0.29, -0.50); steeringPivot.rotation.x = -0.24;
      // Open-Top Rectangular Tesla Yoke!
      const yokeBot = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.044, 0.044), leatherMat); yokeBot.position.set(0, -0.11, 0);
      const yokeL   = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.22, 0.046), leatherMat); yokeL.position.set(-0.19, 0, 0);
      const yokeR   = yokeL.clone(); yokeR.position.x = 0.19;
      const hub     = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.05), dashDark); hub.position.set(0, -0.02, 0.01);
      const spL     = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.03), steelMat); spL.position.set(-0.11, -0.02, 0);
      const spR     = spL.clone(); spR.position.x = 0.11;
      steeringPivot.add(yokeBot, yokeL, yokeR, hub, spL, spR);
      addGrippingHands(steeringPivot, 0.195, 0.01, 0.02);
      grp.add(steeringPivot);

    } else if (isBus) {
      // CITY TRANSIT BUS: Commanding panoramic flat windshield with dual wipers, huge tilted Bus Wheel & Ticket Fare Box!
      const dash = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 0.65), dashDark); dash.position.set(0, -0.44, -0.78);
      const routeDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.12), goldGlow); routeDisp.position.set(0.62, 0.48, -0.62);
      const fareBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.28), steelMat); fareBox.position.set(0.68, -0.32, -0.64);
      const gauge = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.12), accGlow); gauge.position.set(0, -0.30, -0.68); gauge.rotation.x = -0.3;
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.12), paintMat); pL.position.set(-1.12, 0.14, -0.72);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.12), paintMat); pR.position.set(1.26, 0.14, -0.72);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 0.20), dashDark); roof.position.set(0.07, 0.64, -0.66);
      const wiper1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.46, 0.02), carbonMat); wiper1.position.set(-0.35, -0.18, -0.82); wiper1.rotation.z = -0.45;
      const wiper2 = wiper1.clone(); wiper2.position.x = 0.45;
      grp.add(dash, routeDisp, fareBox, gauge, pL, pR, roof, wiper1, wiper2);

      // Large classic tilted Bus Steering Wheel!
      steeringPivot.position.set(0, -0.32, -0.48); steeringPivot.rotation.x = -0.72;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.026, 10, 28), leatherMat);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 14), dashDark); hub.rotation.x = Math.PI / 2;
      const sp1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.032, 0.026), chromeMat);
      const sp2 = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.026), chromeMat); sp2.position.y = -0.12;
      steeringPivot.add(rim, hub, sp1, sp2);
      addGrippingHands(steeringPivot, 0.25, 0.01, 0.02, 0.55);
      grp.add(steeringPivot);

    } else if (shape === "rolls" || shape === "gwagon" || shape === "monster") {
      // LUXURY ROLLS-ROYCE / G-WAGON / MONSTER TRUCK CAB!
      const isRolls = (shape === "rolls");
      const isMonster = (shape === "monster");
      const dMat = isRolls ? woodMat : dashDark;
      const dash = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 0.64), dMat); dash.position.set(0, -0.42, -0.78);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.10, 1.05), paintMat); hood.position.set(0, -0.44, -1.52);
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.12, 0.12), isRolls ? creamMat : dashDark); pL.position.set(-0.92, 0.12, -0.68); pL.rotation.set(0.16, 0, -0.12);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.12, 0.12), isRolls ? creamMat : dashDark); pR.position.set(1.12, 0.12, -0.68); pR.rotation.set(0.16, 0, 0.12);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.10, 0.18), isRolls ? creamMat : dashDark); roof.position.set(0.10, 0.58, -0.60);
      grp.add(dash, hood, pL, pR, roof);

      if (isRolls) {
        // Golden Spirit Hood Ornament + Luxury Chrome Clock!
        const spirit = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 6), goldGlow); spirit.position.set(0.12, -0.34, -1.92);
        const clock = new THREE.Mesh(new THREE.CircleGeometry(0.055, 16), goldGlow); clock.position.set(0.42, -0.28, -0.62);
        grp.add(spirit, clock);
      } else if (shape === "gwagon") {
        // Iconic G-Wagon hood-mounted turn indicator pods!
        [-0.68, 0.78].forEach(gx => {
          const pod = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.14), goldGlow); pod.position.set(gx, -0.36, -1.72);
          grp.add(pod);
        });
      } else if (isMonster) {
        // Monster Truck Heavy Tubular Roll Cage!
        const barTop = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 8), new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.6 }));
        barTop.rotation.z = Math.PI / 2; barTop.position.set(0.1, 0.48, -0.58);
        grp.add(barTop);
      }

      const dialL = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.06, 16), isRolls ? goldGlow : accGlow); dialL.position.set(-0.09, -0.27, -0.62);
      const dialR = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.06, 16), isRolls ? goldGlow : redGlow); dialR.position.set(0.09, -0.27, -0.62);
      grp.add(dialL, dialR);

      steeringPivot.position.set(0, -0.28, -0.50); steeringPivot.rotation.x = -0.30;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(isMonster ? 0.22 : 0.20, 0.024, 10, 28), isRolls ? woodMat : leatherMat);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 14), dMat); hub.rotation.x = Math.PI / 2;
      const sp1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.028, 0.025), chromeMat);
      const sp2 = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.18, 0.025), chromeMat); sp2.position.y = -0.09;
      steeringPivot.add(rim, hub, sp1, sp2);
      addGrippingHands(steeringPivot, isMonster ? 0.22 : 0.20, 0.01, 0.02);
      grp.add(steeringPivot);

    } else {
      // HYPERCARS / SUPERCARS (Bugatti, Lambo, Ferrari, Porsche) & MUSCLE / TAXI / SEDAN!
      const isSuper = (s.cat === "super" && shape !== "muscle");
      const isTaxi = !!s.taxi;
      const dash = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.22, 0.62), isSuper ? carbonMat : dashDark); dash.position.set(0, -0.44, -0.78);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.032, 0.05), accGlow); trim.position.set(0, -0.33, -0.52);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.08, 0.92), paintMat); hood.position.set(0, -0.45, -1.46); hood.rotation.x = isSuper ? 0.08 : 0.04;
      const cluster = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.06), dashDark); cluster.position.set(0, -0.29, -0.66); cluster.rotation.x = -0.18;
      const dialL = new THREE.Mesh(new THREE.RingGeometry(0.042, 0.056, 16), accGlow); dialL.position.set(-0.10, -0.28, -0.625);
      const dialR = new THREE.Mesh(new THREE.RingGeometry(0.042, 0.056, 16), goldGlow); dialR.position.set(0.10, -0.28, -0.625);
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.06, 0.12), dashDark); pL.position.set(-0.88, 0.10, -0.68); pL.rotation.set(isSuper ? 0.36 : 0.24, 0, -0.22);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.06, 0.12), dashDark); pR.position.set(1.08, 0.10, -0.68); pR.rotation.set(isSuper ? 0.36 : 0.24, 0, 0.22);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.10, 0.18), dashDark); roof.position.set(0.10, 0.56, -0.58);
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.085, 0.04), carbonMat); mirror.position.set(0.24, 0.44, -0.56);
      grp.add(dash, trim, hood, cluster, dialL, dialR, pL, pR, roof, mirror);

      if (isTaxi) {
        // Digital Taxi Fare Meter mounted right on dashboard!
        const meter = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.08), dashDark); meter.position.set(0.46, -0.26, -0.64);
        const mDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.09), greenGlow); mDisp.position.set(0.46, -0.26, -0.598);
        grp.add(meter, mDisp);
      } else {
        const navScr = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.19, 0.05), dashDark); navScr.position.set(0.56, -0.30, -0.66); navScr.rotation.y = -0.24;
        const navGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.15), accGlow); navGlow.position.set(0.55, -0.30, -0.632); navGlow.rotation.y = -0.24;
        grp.add(navScr, navGlow);
      }

      steeringPivot.position.set(0, -0.29, -0.50); steeringPivot.rotation.x = -0.26;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.024, 10, 28), leatherMat);
      const topMark = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.052, 0.052), accGlow); topMark.position.set(0, 0.19, 0);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.04, 14), isSuper ? carbonMat : dashDark); hub.rotation.x = Math.PI / 2;
      const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.046, 12), accGlow); badge.rotation.x = Math.PI / 2;
      const spL = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.028, 0.025), chromeMat); spL.position.set(-0.085, 0, 0);
      const spR = spL.clone(); spR.position.set(0.085, 0, 0);
      const spB = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.16, 0.025), chromeMat); spB.position.set(0, -0.085, 0);
      steeringPivot.add(rim, topMark, hub, badge, spL, spR, spB);
      if (isSuper) {
        // Metallic Sport Paddle Shifters behind steering wheel!
        [-0.13, 0.13].forEach(px => {
          const pad = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.095, 0.015), redGlow); pad.position.set(px, 0.02, -0.035);
          steeringPivot.add(pad);
        });
      }
      addGrippingHands(steeringPivot, 0.19, 0.01, 0.02);
      grp.add(steeringPivot);
    }


    // === v30.0 DR. DRIVING 3D ANIMATED GEAR SHIFTER LEVER, WINDSHIELD WIPERS & DASH INDICATORS ===
    let gearStickPivot = null, wiperPivotL = null, wiperPivotR = null, dashIndL = null, dashIndR = null, dashHlLamp = null;
    if (!isBike && !isAir && !isBoat) {
      // 3D Center Console Gear Box & Moving P/R/N/D Shifter Stick on Right Side of Driver!
      const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.36), dashDark);
      consoleBase.position.set(0.42, -0.52, -0.52);
      const gearGate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.22), chromeMat);
      gearGate.position.set(0.42, -0.445, -0.52);
      gearStickPivot = new THREE.Group();
      gearStickPivot.position.set(0.42, -0.45, -0.52);
      const stickRod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.16, 8), chromeMat);
      stickRod.position.y = 0.08;
      const stickKnob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), shape === "rolls" ? woodMat : leatherMat);
      stickKnob.position.y = 0.17;
      const knobCap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.015, 10), accGlow);
      knobCap.position.y = 0.20;
      gearStickPivot.add(stickRod, stickKnob, knobCap);
      grp.add(consoleBase, gearGate, gearStickPivot);

      // Animated Dual 3D Windshield Wipers (hidden at rest at bottom of windshield, sweep cleanly when ON!)
      if (shape !== "f1") {
        const wBladeMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.45 });
        wiperPivotL = new THREE.Group(); wiperPivotL.position.set(-0.36, -0.34, -0.82);
        const wbL = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.56, 0.02), wBladeMat); wbL.position.y = 0.28;
        wiperPivotL.add(wbL); wiperPivotL.rotation.z = -1.35;
        wiperPivotR = new THREE.Group(); wiperPivotR.position.set(0.34, -0.34, -0.82);
        const wbR = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.56, 0.02), wBladeMat); wbR.position.y = 0.28;
        wiperPivotR.add(wbR); wiperPivotR.rotation.z = -1.35;
        grp.add(wiperPivotL, wiperPivotR);
      }
    }

    // === v31.0 RICH 3D CAR RADIO / STEREO HEAD UNIT (EQUALIZER + KNOBS), AC VENTS & LIVE SPEEDO NEEDLES! ===
    let speedoNeedle = null, rpmNeedle = null, radioScreenMat = null;
    const radioEqBars = [];

    if (!isBike && !isAir && !isBoat && shape !== "f1") {
      // 3D Center Dashboard Stereo Radio Unit (FM Tuner + 2 Rotary Knobs + 5 Animated Equalizer Bars!)
      const radGrp = new THREE.Group();
      radGrp.position.set(0.46, -0.35, -0.60);
      radGrp.rotation.y = -0.22;
      const radFace = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.045), carbonMat);
      const radBezel = new THREE.Mesh(new THREE.BoxGeometry(0.335, 0.155, 0.03), chromeMat); radBezel.position.z = -0.01;
      radioScreenMat = new THREE.MeshBasicMaterial({ color: 0x0c4a6e });
      const radDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.072), radioScreenMat);
      radDisp.position.set(0, 0.014, 0.025);
      // 2 Rotary Volume & Tune Knobs + 4 Preset Buttons
      [-0.125, 0.125].forEach(kx => {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.028, 12), chromeMat);
        knob.rotation.x = Math.PI / 2; knob.position.set(kx, 0.005, 0.028);
        radGrp.add(knob);
      });
      for (let pb = 0; pb < 4; pb++) {
        const btn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, 0.014), pb === 0 ? accGlow : steelMat);
        btn.position.set(-0.06 + pb * 0.04, -0.042, 0.026);
        radGrp.add(btn);
      }
      // 5 Live Animated 3D Audio Equalizer Bars on the Stereo Display!
      const eqCols = [0x38bdf8, 0x22c55e, 0xfacc15, 0xf97316, 0xec4899];
      for (let eb = 0; eb < 5; eb++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.048, 0.008), new THREE.MeshBasicMaterial({ color: eqCols[eb] }));
        bar.position.set(-0.062 + eb * 0.031, -0.012, 0.028);
        bar.scale.y = 0.25;
        radGrp.add(bar);
        radioEqBars.push(bar);
      }
      grp.add(radGrp);

      // Sleek 3D AC Air Vents with Slats on Left & Center Dashboard!
      [-0.48, 0.26].forEach(vx => {
        const vBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.075, 0.04), dashDark);
        vBox.position.set(vx, -0.34, -0.64);
        const vRim = new THREE.Mesh(new THREE.BoxGeometry(0.172, 0.086, 0.025), chromeMat);
        vRim.position.set(vx, -0.34, -0.65);
        grp.add(vBox, vRim);
        for (let sl = -1; sl <= 1; sl++) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.008, 0.015), steelMat);
          slat.position.set(vx, -0.34 + sl * 0.020, -0.618);
          grp.add(slat);
        }
      });

      // Live Sweeping Red Speedometer & RPM Needles inside Instrument Cluster!
      const needleMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      speedoNeedle = new THREE.Group();
      speedoNeedle.position.set(-0.095, -0.28, -0.616);
      const snBar = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.046, 0.006), needleMat); snBar.position.y = 0.02;
      speedoNeedle.add(snBar); speedoNeedle.rotation.z = 1.9;
      rpmNeedle = new THREE.Group();
      rpmNeedle.position.set(0.095, -0.28, -0.616);
      const rnBar = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.046, 0.006), goldGlow); rnBar.position.y = 0.02;
      rpmNeedle.add(rnBar); rpmNeedle.rotation.z = 1.9;
      grp.add(speedoNeedle, rpmNeedle);
    }

    // Glowing Green Left/Right Turn-Signal Arrows & Blue Headlight Beam Lamp on Instrument Cluster!
    const indLMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const indRMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const hlLampMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    dashIndL = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.044, 3), indLMat);
    dashIndL.rotation.z = Math.PI / 2; dashIndL.position.set(-0.18, -0.22, -0.615); dashIndL.visible = false;
    dashIndR = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.044, 3), indRMat);
    dashIndR.rotation.z = -Math.PI / 2; dashIndR.position.set(0.18, -0.22, -0.615); dashIndR.visible = false;
    dashHlLamp = new THREE.Mesh(new THREE.CircleGeometry(0.018, 10), hlLampMat);
    dashHlLamp.position.set(0, -0.22, -0.615); dashHlLamp.visible = false;
    grp.add(dashIndL, dashIndR, dashHlLamp);


    // === v32.0 COMPLETE FULL 360° DR. DRIVING CABIN INTERIOR, 3D PEDALS & DRIVER LEGS/SHOES! ===
    const pantMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(pantHex || "#1e3a8a"), roughness: 0.65 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(shoeHex || "#09090b"), roughness: 0.35 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42 });
    const carpetMat = new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.92 });
    const seatMat = new THREE.MeshStandardMaterial({ color: shape === "rolls" ? 0xfef3c7 : 0x1e293b, roughness: 0.68 });
    const pedalRubberMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.72, metalness: 0.25 });

    let gasPedalPivot = null, brakePedalPivot = null, rightFootPivot = null, leftFootRest = null;

    if (!isBike && !isAir && !isBoat) {
      // 1) Lower Dashboard Wall, Steering Column & Passenger Glovebox
      const lowerDash = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.36, 0.38), dashDark);
      lowerDash.position.set(0.10, -0.66, -0.82);
      const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.42, 10), carbonMat);
      steerCol.rotation.x = Math.PI / 2 - 0.24;
      steerCol.position.set(0, -0.34, -0.68);
      const glovebox = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.05), shape === "rolls" ? woodMat : carbonMat);
      glovebox.position.set(0.84, -0.58, -0.62);
      const gloveHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.028, 0.03), chromeMat);
      gloveHandle.position.set(0.84, -0.50, -0.59);
      grp.add(lowerDash, steerCol, glovebox, gloveHandle);

      // 2) Full Cabin Floor Carpet & Footwell Wall (Visible when you look DOWN!)
      const floorCarpet = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 1.85), carpetMat);
      floorCarpet.position.set(0.12, -1.24, -0.45);
      const firewall = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.72, 0.08), carpetMat);
      firewall.position.set(0.12, -0.92, -1.18);
      const centerTunnel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 1.38), dashDark);
      centerTunnel.position.set(0.42, -0.96, -0.48);
      grp.add(floorCarpet, firewall, centerTunnel);

      // 3) 3D BRAKE PEDAL (Wide Left) & 3D ACCELERATOR / GAS PEDAL (Tall Right) in Footwell!
      // Glowing subtle floorwell ambient LED so pedals & shoes are clearly visible even at night!
      const footLight = new THREE.PointLight(accentHex, 0.95, 2.8);
      footLight.position.set(0.05, -0.78, -0.68);
      grp.add(footLight);

      brakePedalPivot = new THREE.Group();
      brakePedalPivot.position.set(-0.07, -0.78, -0.96);
      const bArm = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.28, 0.03), chromeMat); bArm.position.set(0, -0.14, 0);
      const bPad = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.035), pedalRubberMat); bPad.position.set(0, -0.28, 0.02); bPad.rotation.x = -0.35;
      const bTrim = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.022, 0.04), redGlow); bTrim.position.set(0, -0.23, 0.025);
      brakePedalPivot.add(bArm, bPad, bTrim);

      gasPedalPivot = new THREE.Group();
      gasPedalPivot.position.set(0.13, -0.78, -0.98);
      const gArm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.30, 0.03), chromeMat); gArm.position.set(0, -0.15, 0);
      const gPad = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.22, 0.032), chromeMat); gPad.position.set(0, -0.28, 0.02); gPad.rotation.x = -0.38;
      const gTrim = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.022, 0.04), greenGlow); gTrim.position.set(0, -0.19, 0.03);
      gasPedalPivot.add(gArm, gPad, gTrim);
      grp.add(brakePedalPivot, gasPedalPivot);

      // 4) DRIVER'S 3D SEATED BODY, LEGS & SHOES (Right Foot PHYSICALLY shifts & presses Brake / Gas Pedals!)
      const driverLap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.44), pantMat);
      driverLap.position.set(0.0, -0.82, -0.16);
      // Left leg resting cleanly on footrest
      const lThigh = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 0.50), pantMat); lThigh.position.set(-0.18, -0.86, -0.44); lThigh.rotation.x = 0.25;
      const lShin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.40, 0.18), pantMat); lShin.position.set(-0.22, -1.04, -0.76); lShin.rotation.x = -0.36;
      leftFootRest = new THREE.Group(); leftFootRest.position.set(-0.24, -1.16, -0.90);
      const lShoeM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.26), shoeMat);
      const lSoleM = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.035, 0.27), soleMat); lSoleM.position.y = -0.05;
      leftFootRest.add(lShoeM, lSoleM);

      // Right leg + animated foot/shoe pivot that moves between Gas Pedal (+0.13) & Brake Pedal (-0.07) and pushes down!
      rightFootPivot = new THREE.Group();
      rightFootPivot.position.set(0.13, -0.84, -0.42);
      const rThigh = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 0.48), pantMat); rThigh.position.set(0, -0.02, -0.06); rThigh.rotation.x = 0.22;
      const rShin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.40, 0.18), pantMat); rShin.position.set(0, -0.19, -0.32); rShin.rotation.x = -0.42;
      const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.28), shoeMat); rShoe.position.set(0, -0.26, -0.46); rShoe.rotation.x = 0.58;
      const rSole = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.035, 0.29), soleMat); rSole.position.set(0, -0.30, -0.48); rSole.rotation.x = 0.58;
      rightFootPivot.add(rThigh, rShin, rShoe, rSole);
      grp.add(driverLap, lThigh, lShin, leftFootRest, rightFootPivot);

      // 5) FULL LEFT & RIGHT INTERIOR DOOR PANELS + SIDE-VIEW MIRRORS + PASSENGER SEAT!
      if (shape !== "f1") {
        // Left Driver Door Panel + Armrest + Exterior Side Mirror
        const doorLPanel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 1.55), dashDark);
        doorLPanel.position.set(-0.78, -0.56, -0.22);
        const doorLTrim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 1.48), paintMat);
        doorLTrim.position.set(-0.78, -0.14, -0.22);
        const doorLArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.72), leatherMat);
        doorLArm.position.set(-0.72, -0.36, -0.20);
        const sideMirL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), paintMat);
        sideMirL.position.set(-1.02, -0.05, -0.74); sideMirL.rotation.y = 0.25;
        const sideMirLGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.92, roughness: 0.08 }));
        sideMirLGlass.position.set(-1.02, -0.05, -0.695); sideMirLGlass.rotation.y = 0.25;

        // Right Passenger Door Panel + Exterior Side Mirror
        const doorRPanel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 1.55), dashDark);
        doorRPanel.position.set(1.18, -0.56, -0.22);
        const doorRTrim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 1.48), paintMat);
        doorRTrim.position.set(1.18, -0.14, -0.22);
        const sideMirR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), paintMat);
        sideMirR.position.set(1.36, -0.05, -0.74); sideMirR.rotation.y = -0.25;
        const sideMirRGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.10), new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.92, roughness: 0.08 }));
        sideMirRGlass.position.set(1.36, -0.05, -0.695); sideMirRGlass.rotation.y = -0.25;

        // Right Passenger Seat (Visible when looking right inside the cabin!)
        const pSeatBase = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.56), seatMat);
        pSeatBase.position.set(0.84, -0.84, -0.12);
        const pSeatBack = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.78, 0.16), seatMat);
        pSeatBack.position.set(0.84, -0.42, 0.16); pSeatBack.rotation.x = -0.16;
        const pHeadRest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.12), seatMat);
        pHeadRest.position.set(0.84, 0.06, 0.22);

        // Cabin Roof Headliner + Sun Visors
        const roofHead = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.06, 1.35), dashDark);
        roofHead.position.set(0.16, 0.60, 0.02);
        const visorL = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.03), seatMat);
        visorL.position.set(-0.28, 0.48, -0.58); visorL.rotation.x = 0.24;
        const visorR = visorL.clone(); visorR.position.x = 0.68;

        grp.add(doorLPanel, doorLTrim, doorLArm, sideMirL, sideMirLGlass, doorRPanel, doorRTrim, sideMirR, sideMirRGlass, pSeatBase, pSeatBack, pHeadRest, roofHead, visorL, visorR);
      }
    }

    grp.visible = false;
    grp.userData = {
      steeringPivot, steerMode, skinMat, sleeveMat, pantMat, shoeMat, isBike, vehicleName: s.name || "",
      gearStickPivot, wiperPivotL, wiperPivotR, dashIndL, dashIndR, dashHlLamp,
      speedoNeedle, rpmNeedle, radioEqBars, radioScreenMat,
      gasPedalPivot, brakePedalPivot, rightFootPivot
    };
    return grp;
  }

  // ---------------- v28.0 KNOCKABLE FALLING 3D STREET LAMP POST ----------------
  function createFallenLampPost3D(isHyper = false) {
    const grp = new THREE.Group();
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.28 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: isHyper ? 0x38bdf8 : 0xfef08a });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 8.6, 8), poleMat); pole.position.y = 4.3;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.3), poleMat); arm.position.set(0, 8.5, -1.1);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.95), poleMat); head.position.set(0, 8.42, -2.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 8), bulbMat); bulb.position.set(0, 8.22, -2.2);
    grp.add(pole, arm, head, bulb);
    return grp;
  }

  // ---------------- v28.0 SCULPTED SOLID ALPINE SNOW PEAK ----------------
  function createSculptedAlpinePeak3D(x, z, radius = 40, height = 64) {
    const grp = new THREE.Group();
    const rockDark = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.92 });
    const pineGreen = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.86 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });

    const baseSkirt = new THREE.Mesh(new THREE.ConeGeometry(radius, height * 0.42, 10), pineGreen);
    baseSkirt.position.y = height * 0.21; baseSkirt.receiveShadow = true;
    const midCliff = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.76, height * 0.68, 9), rockDark);
    midCliff.position.y = height * 0.48; midCliff.rotation.y = 0.4; midCliff.castShadow = true;
    const snowCap = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.44, height * 0.48, 8), snowMat);
    snowCap.position.y = height * 0.78; snowCap.rotation.y = 0.2;
    const subPeak = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.48, height * 0.56, 7), rockDark);
    subPeak.position.set(radius * 0.34, height * 0.28, radius * 0.22);
    const subSnow = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.24, height * 0.28, 7), snowMat);
    subSnow.position.set(radius * 0.34, height * 0.48, radius * 0.22);
    grp.add(baseSkirt, midCliff, snowCap, subPeak, subSnow);

    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const tr = createLowPolyTree(Math.cos(a) * (radius * 0.82), Math.sin(a) * (radius * 0.82), false, 0.95);
      tr.position.y = 2.0;
      grp.add(tr);
    }
    grp.position.set(x, 0, z);
    return grp;
  }

  // ---------------- v28.0 DRIVEABLE SCENIC SPIRAL GHAT MOUNTAIN ----------------
  function createScenicSpiralMountain3D(cfg) {
    const grp = new THREE.Group();
    const cx = cfg.cx, cz = cfg.cz;
    const rStart = cfg.rStart, rEnd = cfg.rEnd, halfW = cfg.halfW;
    const baseRoadY = cfg.baseRoadY, summitY = cfg.summitY;
    const totalAng = cfg.totalAng;

    const rockMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.90 });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.86 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.72 });
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.76, metalness: 0.12 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.65, roughness: 0.32 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });

    const coreBotR = rStart - halfW - 0.2;
    const coreTopR = rEnd - halfW + 2.5;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(coreTopR, coreBotR, summitY, 24), rockMat);
    core.position.y = summitY / 2; core.receiveShadow = true; core.castShadow = true;
    const greenSkirt = new THREE.Mesh(new THREE.CylinderGeometry(coreBotR * 0.90, coreBotR + 4.8, 7.5, 22), grassMat);
    greenSkirt.position.y = 3.75;
    const summitPeak = new THREE.Mesh(new THREE.ConeGeometry(8.5, 16, 7), snowMat);
    summitPeak.position.set(0, summitY + 7.5, -11.5);
    grp.add(core, greenSkirt, summitPeak);

    const steps = 68;
    const roadW = halfW * 2;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const th0 = t0 * totalAng, th1 = t1 * totalAng;
      const r0 = rStart + (rEnd - rStart) * t0, r1 = rStart + (rEnd - rStart) * t1;
      const y0 = baseRoadY + (summitY - baseRoadY) * t0, y1 = baseRoadY + (summitY - baseRoadY) * t1;

      const x0 = Math.sin(th0) * r0, z0 = Math.cos(th0) * r0;
      const x1 = Math.sin(th1) * r1, z1 = Math.cos(th1) * r1;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, mz = (z0 + z1) * 0.5;
      const ddx = x1 - x0, ddy = y1 - y0, ddz = z1 - z0;
      const segHoriz = Math.hypot(ddx, ddz);
      const segLen = Math.hypot(segHoriz, ddy) + 0.85;
      const yaw = Math.atan2(ddx, ddz);
      const pitch = -Math.atan2(ddy, segHoriz);

      const segGrp = new THREE.Group();
      segGrp.position.set(mx, my, mz);
      segGrp.rotation.order = "YXZ";
      segGrp.rotation.set(pitch, yaw, 0);

      const deck = new THREE.Mesh(new THREE.BoxGeometry(roadW, 1.2, segLen), roadMat);
      deck.position.y = -0.6; deck.receiveShadow = true;
      const rockSupport = new THREE.Mesh(new THREE.BoxGeometry(roadW - 0.8, 3.6, segLen * 0.96), rockMat);
      rockSupport.position.y = -2.8;
      segGrp.add(deck, rockSupport);

      if (i % 2 === 0) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, segLen * 0.55), stripeMat);
        dash.position.y = 0.03;
        segGrp.add(dash);
      }

      if (i >= 2) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, segLen), railMat);
        rail.position.set(halfW - 0.25, 0.92, 0);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.15, 0.26), postMat);
        post.position.set(halfW - 0.25, 0.55, 0);
        segGrp.add(rail, post);
        if (i % 3 === 0) {
          const ref = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), glowMat);
          ref.position.set(halfW - 0.25, 1.18, 0);
          segGrp.add(ref);
        }
      }
      grp.add(segGrp);
    }

    const rampLen = 20;
    const rampPitch = Math.atan2(baseRoadY - 0.16, rampLen);
    const appDeck = new THREE.Mesh(new THREE.BoxGeometry(rampLen + 2, 0.8, roadW), roadMat);
    appDeck.position.set(-rampLen / 2, (baseRoadY + 0.16) / 2 - 0.38, rStart);
    appDeck.rotation.z = rampPitch;
    appDeck.receiveShadow = true;
    grp.add(appDeck);

    const archL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 8.2, 0.9), postMat); archL.position.set(-16, 4.1, rStart - halfW - 0.2);
    const archR = archL.clone(); archR.position.z = rStart + halfW + 0.2;
    const archSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 2.2, roadW + 2.4),
      new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX MOUNTAIN GHAT ROAD — DRIVE UP!", "#14532d", "#fef08a") })
    );
    archSign.position.set(-16, 8.2, rStart);
    grp.add(archL, archR, archSign);

    const sumDeck = new THREE.Mesh(new THREE.CylinderGeometry(cfg.rSummit, cfg.rSummit + 1.2, 1.4, 28), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 }));
    sumDeck.position.y = summitY - 0.7; sumDeck.receiveShadow = true;
    const sumRing = new THREE.Mesh(new THREE.RingGeometry(cfg.rSummit - 1.8, cfg.rSummit - 1.0, 28), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
    sumRing.rotation.x = -Math.PI / 2; sumRing.position.y = summitY + 0.04;
    const sumSign = new THREE.Mesh(
      new THREE.BoxGeometry(12, 2.4, 0.45),
      new THREE.MeshBasicMaterial({ map: makeSignTexture("XYROX SUMMIT VIEWPOINT", "#0c4a6e", "#facc15") })
    );
    sumSign.position.set(0, summitY + 4.8, -cfg.rSummit + 2.5);
    const sp1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.2, 8), postMat); sp1.position.set(-4.5, summitY + 2.1, -cfg.rSummit + 2.5);
    const sp2 = sp1.clone(); sp2.position.x = 4.5;
    grp.add(sumDeck, sumRing, sumSign, sp1, sp2);

    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      let df = a - cfg.topExitAng;
      while (df > Math.PI) df -= Math.PI * 2;
      while (df < -Math.PI) df += Math.PI * 2;
      if (Math.abs(df) < 0.44) continue;
      const pPost = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.3, 0.28), railMat);
      pPost.position.set(Math.sin(a) * (cfg.rSummit - 0.5), summitY + 0.65, Math.cos(a) * (cfg.rSummit - 0.5));
      grp.add(pPost);
    }

    const lbl = makeLabelSprite("SCENIC MOUNTAIN GHAT ROAD (DRIVE TO SUMMIT!)", "rgba(20, 83, 45, 0.92)", "#fef08a");
    lbl.scale.set(22, 3.0, 1); lbl.position.set(0, summitY + 18, 0);
    grp.add(lbl);

    grp.position.set(cx, 0, cz);
    return grp;
  }

  return {
    makeFacadeMaps, makeSignTexture, makeLabelSprite, makeSpeechBubbleSprite,
    createVehicleCockpitViewModel, createFallenLampPost3D, createSculptedAlpinePeak3D, createScenicSpiralMountain3D,
    createDudeCharacter, createBabyCharacter, updateCharacterGlasses, setCharacterHelmet, setCharacterTaxiUniform, setCharacterWeapon,
    createFPSViewModel, updateFPSWeapon, create3DVehicle, createCommercialAirliner,
    createDetailedBuilding, createEditableHome3D, buildInterior3D,
    createLowPolyTree, createStreetLamp, createSolidRamp3D, createChunkManager, createCityPlazaFountain, createBusStop3D, createCentralPark3D, createWildlifeZoo3D, createFootballTurf3D, create3DCarKeyMesh, createTaxiWaitingPassenger, createHeartParticleMesh, createAirplaneCabin3D
  };
})();
