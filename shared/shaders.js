
// ============================================================
// ANWAR'S XYROX CITY v17.0 — AAA ULTRA GRAPHICS SHADERS
// Seamless 1024x1024 Multi-Biome Terrain (ZERO Z-Fighting!)
// Crisp 512x512 Asphalt Roads, Seamless Intersections & 3D Footpath Pavers
// Volumetric Atmospheric Sky, HDR Reflections & Water Shaders
// ============================================================

window.XyroxShaders = (function() {

  let maxAniso = 6;

  function applyCrispFiltering(tex, isSprite = false) {
    if (!tex) return tex;
    tex.magFilter = THREE.LinearFilter;
    if (isSprite) {
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
    } else {
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = maxAniso;
    }
    tex.needsUpdate = true;
    return tex;
  }

  function enhanceSceneTextures(root) {
    if (!root || !root.traverse) return;
    root.traverse(obj => {
      if (!obj || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const isSp = !!obj.isSprite;
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (!m) continue;
        if (m.map && m.map.isCanvasTexture) applyCrispFiltering(m.map, isSp);
        if (m.bumpMap && m.bumpMap.isCanvasTexture) applyCrispFiltering(m.bumpMap, false);
        if (m.roughnessMap && m.roughnessMap.isCanvasTexture) applyCrispFiltering(m.roughnessMap, false);
      }
    });
  }

  function setMaxAnisotropy(val) {
    maxAniso = Math.max(1, Math.min(16, Number(val) || 6));
  }

  // ---------------- 1. VOLUMETRIC ATMOSPHERIC SCATTERING SKY DOME ----------------
  function createSkyDome() {
    const uniforms = {
      uTopColor:     { value: new THREE.Color(0x093a8f) },
      uMidColor:     { value: new THREE.Color(0x36a2f5) },
      uHorizonColor: { value: new THREE.Color(0xd8f1ff) },
      uSunDir:       { value: new THREE.Vector3(0.45, 0.55, -0.65).normalize() },
      uSunColor:     { value: new THREE.Color(0xfff5c0) },
      uNightFactor:  { value: 0.0 },
      uHyperMode:    { value: 0.0 },
      uTime:         { value: 0.0 }
    };

    const vertexShader = `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `;

    const fragmentShader = `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform float uHyperMode;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash2(i);
        float b = hash2(i + vec2(1.0, 0.0));
        float c = hash2(i + vec2(0.0, 1.0));
        float d = hash2(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbmClouds(vec2 p) {
        float v = 0.0;
        float amp = 0.54;
        for (int i = 0; i < 4; i++) {
          v += amp * noise2(p);
          p = p * 2.08 + vec2(1.7, 9.2);
          amp *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.16, 0.84, h));

        // Atmospheric Rayleigh + Mie Sun Scattering Glow & Solar Disc
        vec3 sDir = normalize(uSunDir);
        float sunAmt = max(dot(dir, sDir), 0.0);
        float dayFade = 1.0 - uNightFactor * 0.78;
        col += uSunColor * pow(sunAmt, 4.0) * 0.44 * dayFade;
        col += uSunColor * pow(sunAmt, 28.0) * 0.54 * dayFade;
        col += uSunColor * pow(sunAmt, 165.0) * 1.65 * (1.0 - uNightFactor * 0.88);
        col += vec3(1.0, 0.99, 0.94) * smoothstep(0.9984, 0.9994, sunAmt) * (1.0 - uNightFactor);

        // Glowing Moon Disc at Night
        if (uNightFactor > 0.35) {
          vec3 moonDir = normalize(vec3(-0.45, 0.48, -0.75));
          float moonAmt = max(dot(dir, moonDir), 0.0);
          col += vec3(0.75, 0.88, 1.0) * pow(moonAmt, 38.0) * 0.38 * uNightFactor;
          col += vec3(0.96, 0.98, 1.0) * smoothstep(0.9987, 0.9994, moonAmt) * uNightFactor;
        }

        // Volumetric Sunlit Cumulus Sky Clouds with Golden Silver-Lining Rim Light!
        if (dir.y > 0.025) {
          vec2 cloudUV = dir.xz / (dir.y + 0.18) * 1.42 + vec2(uTime * 0.010, uTime * 0.0045);
          float cRaw = fbmClouds(cloudUV);
          float cRawSun = fbmClouds(cloudUV + sDir.xz * 0.06);
          float cMask = smoothstep(0.46, 0.78, cRaw) * smoothstep(0.025, 0.20, dir.y);
          float edgeLit = clamp((cRaw - cRawSun) * 2.4 + 0.55, 0.0, 1.0);
          float silverLining = pow(sunAmt, 5.0) * smoothstep(0.38, 0.65, cRaw) * (1.0 - smoothstep(0.65, 0.85, cRaw));
          vec3 cloudBright = mix(vec3(1.0, 1.0, 1.0), uSunColor * 1.28, pow(sunAmt, 2.2) * 0.78);
          vec3 cloudShadow = mix(uMidColor * 0.72 + vec3(0.06, 0.08, 0.14), vec3(0.08, 0.13, 0.24), uNightFactor);
          vec3 cloudCol = mix(cloudShadow, cloudBright, edgeLit * (1.0 - uNightFactor * 0.76));
          cloudCol += uSunColor * silverLining * 0.95 * dayFade;
          if (uHyperMode > 0.1) {
            cloudCol = mix(cloudCol, vec3(0.28, 0.15, 0.58), uHyperMode * 0.52);
          }
          col = mix(col, cloudCol, cMask * 0.84);
        }

        // Subtle Milky Way Starlight Dust Band on Clear Nights
        if (uNightFactor > 0.35 && dir.y > 0.08) {
          float mwDist = abs(dir.x * 0.65 + dir.z * 0.45 - dir.y * 0.52);
          float mwBand = exp(-mwDist * 5.2) * fbmClouds(dir.xz * 3.8 + vec2(2.1, 4.3));
          col += vec3(0.16, 0.24, 0.48) * mwBand * 0.48 * uNightFactor * smoothstep(0.08, 0.30, dir.y);
        }

        // Hyper City Aurora Ribbons
        if (uHyperMode > 0.1 && dir.y > 0.06) {
          float wave = sin(dir.x * 8.0 + uTime * 0.7) * cos(dir.z * 7.0 - uTime * 0.5);
          float band = smoothstep(0.12, 0.36, dir.y) * (1.0 - smoothstep(0.46, 0.78, dir.y));
          vec3 aurora = mix(vec3(0.05, 0.92, 1.0), vec3(0.85, 0.26, 0.98), wave * 0.5 + 0.5);
          col += aurora * band * (0.28 + 0.14 * sin(uTime + dir.x * 5.0)) * uHyperMode;
        }

        // Twinkling Starfield at Night / Hyper City
        float starStrength = max(uNightFactor, uHyperMode * 0.68);
        if (starStrength > 0.12 && dir.y > 0.05) {
          vec3 grid = floor(dir * 220.0);
          float n = hash3(grid);
          if (n > 0.9938) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 3.5 + n * 120.0);
            col += vec3(0.95, 0.98, 1.0) * twinkle * starStrength * smoothstep(0.05, 0.22, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const mat = new THREE.ShaderMaterial({
      uniforms, vertexShader, fragmentShader,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 20), mat);
    mesh.renderOrder = -1000;
    mesh.frustumCulled = false;
    mesh.userData.uniforms = uniforms;
    return mesh;
  }

  // ---------------- 2. NEXT-GEN OCEAN & POOL WATER SHADER ----------------
  function createWaterMaterial(isPool = false) {
    const uniforms = {
      uTime:       { value: 0.0 },
      uDeepColor:  { value: new THREE.Color(isPool ? 0x0284c7 : 0x022c5c) },
      uShallowCol: { value: new THREE.Color(isPool ? 0x38bdf8 : 0x06b6d4) },
      uSkyColor:   { value: new THREE.Color(0xcceeff) },
      uSunDir:     { value: new THREE.Vector3(0.45, 0.55, -0.65).normalize() },
      uSunColor:   { value: new THREE.Color(0xfffbeb) },
      uWaveScale:  { value: isPool ? 0.05 : 0.42 }
    };

    const vertexShader = `
      uniform float uTime;
      uniform float uWaveScale;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float w1 = sin(wp.x * 0.062 + uTime * 1.95) * cos(wp.z * 0.054 + uTime * 1.45);
        float w2 = sin((wp.x * 0.8 + wp.z * 1.1) * 0.12 - uTime * 2.3) * 0.48;
        float w3 = cos((wp.x - wp.z) * 0.18 + uTime * 1.6) * 0.24;
        float h = (w1 + w2 + w3) * uWaveScale;
        wp.y += h;
        vWave = h;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowCol;
      uniform vec3 uSkyColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        float r1x = cos(vWorldPos.x * 0.28 + uTime * 2.3) * 0.13 + sin(vWorldPos.z * 0.48 - uTime * 2.1) * 0.09;
        float r1z = sin(vWorldPos.z * 0.30 + uTime * 1.95) * 0.13 + cos(vWorldPos.x * 0.42 + uTime * 1.75) * 0.09;
        float r2x = sin((vWorldPos.x + vWorldPos.z) * 0.85 + uTime * 3.2) * 0.055;
        float r2z = cos((vWorldPos.x - vWorldPos.z) * 0.92 - uTime * 2.9) * 0.055;
        vec3 N = normalize(vec3(r1x + r2x, 1.0, r1z + r2z));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
        vec3 waterCol = mix(uDeepColor, uShallowCol, clamp(vWave * 0.85 + 0.52, 0.0, 1.0));
        vec3 col = mix(waterCol, uSkyColor, clamp(fresnel * 0.80, 0.12, 0.84));

        vec3 H = normalize(L + V);
        float ndh = max(dot(N, H), 0.0);
        col += uSunColor * pow(ndh, 28.0) * 0.42;
        col += uSunColor * pow(ndh, 190.0) * 2.15;
        float sparkle = pow(max(dot(reflect(-L, N), V), 0.0), 96.0);
        col += uSunColor * sparkle * 0.85;

        float crest = smoothstep(0.18, 0.56, vWave + r1x * 0.4);
        col += vec3(0.06, 0.36, 0.44) * crest * 0.38;
        float foam = smoothstep(0.32, 0.58, vWave + r2x * 0.6);
        col = mix(col, vec3(0.95, 0.99, 1.0), foam * 0.30);

        gl_FragColor = vec4(col, 0.96);
      }
    `;

    return new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true });
  }

  // ---------------- 3. STUDIO-GRADE HDR PBR REFLECTION ENVIRONMENT MAP ----------------
  function createPBRReflectionEnv(renderer) {
    try {
      const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
      const x = c.getContext("2d");
      const g = x.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0.00, "#072a66");
      g.addColorStop(0.26, "#38bdf8");
      g.addColorStop(0.45, "#e0f2fe");
      g.addColorStop(0.49, "#fffbeb");
      g.addColorStop(0.51, "#475569");
      g.addColorStop(0.66, "#1e293b");
      g.addColorStop(1.00, "#070b14");
      x.fillStyle = g; x.fillRect(0, 0, 1024, 512);

      // Studio Softbox Highlight Strips + Luminous Sky Cloud Reflection Bands (Makes cars gleam like AAA racers!)
      x.fillStyle = "rgba(255, 255, 255, 0.62)";
      for (let i = 0; i < 10; i++) {
        x.beginPath();
        x.ellipse(60 + i * 106, 98 + (i % 3) * 34, 82 + (i % 2) * 35, 13, 0, 0, Math.PI * 2);
        x.fill();
      }
      x.fillStyle = "rgba(224, 242, 254, 0.45)";
      x.fillRect(0, 178, 1024, 14);
      x.fillStyle = "rgba(254, 249, 195, 0.38)";
      x.fillRect(0, 212, 1024, 8);
      // Subtle City Skyline Silhouette Reflection Band on Horizon (Makes car hoods & glass buildings look photorealistic!)
      x.fillStyle = "rgba(15, 23, 42, 0.45)";
      for (let bx = 0; bx < 1024; bx += 22) {
        const bh = 18 + ((bx * 37) % 44);
        x.fillRect(bx, 256 - bh, 16, bh);
      }
      const sg = x.createRadialGradient(740, 128, 6, 740, 128, 125);
      sg.addColorStop(0.0, "rgba(255,255,248,1)");
      sg.addColorStop(0.32, "rgba(254,240,138,0.88)");
      sg.addColorStop(1.0, "rgba(254,240,138,0)");
      x.fillStyle = sg; x.fillRect(610, 0, 260, 260);

      const cg = x.createLinearGradient(0, 236, 0, 272);
      cg.addColorStop(0, "rgba(56,189,248,0)");
      cg.addColorStop(0.5, "rgba(255,255,255,0.56)");
      cg.addColorStop(1, "rgba(15,23,42,0)");
      x.fillStyle = cg; x.fillRect(0, 236, 1024, 36);

      const tex = new THREE.CanvasTexture(c);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      if (THREE.PMREMGenerator) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        const envRT = pmrem.fromEquirectangular(tex);
        pmrem.dispose(); tex.dispose();
        return envRT.texture;
      }
      return tex;
    } catch (e) { return null; }
  }

  // ---------------- 4. ADDITIVE BLOOM GLOW HALO & VEHICLE CONTACT SHADOW ----------------
  let glowTexCache = null;
  function getGlowTexture() {
    if (glowTexCache) return glowTexCache;
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0.00, "rgba(255,255,255,1.0)");
    g.addColorStop(0.22, "rgba(255,255,255,0.72)");
    g.addColorStop(0.55, "rgba(255,255,255,0.20)");
    g.addColorStop(1.00, "rgba(255,255,255,0.0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    glowTexCache = new THREE.CanvasTexture(c);
    return glowTexCache;
  }

  function createGlowSprite(colorHex = 0xfef08a, scale = 3.2, opacity = 0.78) {
    const mat = new THREE.SpriteMaterial({
      map: getGlowTexture(), color: colorHex,
      transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(scale, scale, 1);
    return sp;
  }

  let shadowTexCache = null;
  function getContactShadowTexture() {
    if (shadowTexCache) return shadowTexCache;
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(64, 64, 14, 64, 64, 60);
    g.addColorStop(0.00, "rgba(2, 6, 15, 0.74)");
    g.addColorStop(0.55, "rgba(2, 6, 15, 0.44)");
    g.addColorStop(1.00, "rgba(2, 6, 15, 0.0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    shadowTexCache = new THREE.CanvasTexture(c);
    return shadowTexCache;
  }

  // ---------------- 5. SEAMLESS 1024x1024 MULTI-BIOME TERRAIN TEXTURE (ZERO Z-FIGHTING!) ----------------
  // Bakes ALL biomes (Downtown Grass, Beach Sand, Golden Desert, Snow Mountain, Emerald Forest, Airport Apron, Motorsport Plaza)
  // onto ONE single crisp terrain surface with natural soft organic transitions — 0 overlapping planes!
  function createSeamlessBiomeTerrainTexture(regionData) {
    const S = 2048;
    const c = document.createElement("canvas"); c.width = S; c.height = S;
    const x = c.getContext("2d");
    const isHyper = (regionData && regionData.id === "hyper");
    const worldSpan = 1180;
    const toPx = (w) => ((w + worldSpan / 2) / worldSpan) * S;

    const bg = x.createLinearGradient(0, 0, S, S);
    if (isHyper) { bg.addColorStop(0, "#122638"); bg.addColorStop(1, "#18344a"); }
    else { bg.addColorStop(0, "#239143"); bg.addColorStop(0.5, "#289c4a"); bg.addColorStop(1, "#1e823b"); }
    x.fillStyle = bg;
    x.fillRect(0, 0, S, S);

    (regionData.zones || []).forEach(z => {
      const cx = toPx(z.x), cz = toPx(z.z);
      const rw = (z.w / worldSpan) * S, rd = (z.d / worldSpan) * S;
      const hex = "#" + (z.color || 0x248f42).toString(16).padStart(6, "0");
      x.save();
      x.filter = "blur(18px)";
      x.fillStyle = hex;
      x.fillRect(cx - rw / 2, cz - rd / 2, rw, rd);
      x.restore();
    });

    if (!isHyper) {
      x.fillStyle = "rgba(187, 247, 208, 0.045)";
      for (let sy = 0; sy < S; sy += 24) x.fillRect(0, sy, S, 11);
    }

    for (let i = 0; i < 320; i++) {
      const px = Math.random() * S, py = Math.random() * S, rad = 18 + Math.random() * 68;
      const rg = x.createRadialGradient(px, py, 2, px, py, rad);
      rg.addColorStop(0, i % 3 === 0 ? "rgba(187,247,208,0.11)" : i % 3 === 1 ? "rgba(255,255,255,0.06)" : "rgba(5,46,22,0.11)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = rg; x.beginPath(); x.arc(px, py, rad, 0, Math.PI * 2); x.fill();
    }

    for (let i = 0; i < 55000; i++) {
      const px = Math.random() * S, py = Math.random() * S;
      x.fillStyle = (i % 3 === 0) ? "rgba(220,252,231,0.11)" : (i % 3 === 1) ? "rgba(5,46,22,0.12)" : "rgba(254,240,138,0.06)";
      x.fillRect(px, py, 2, 4);
    }

    if (!isHyper) {
      x.strokeStyle = "rgba(234, 201, 94, 0.80)";
      x.lineWidth = 58;
      x.strokeRect(29, 29, S - 58, S - 58);
      x.strokeStyle = "rgba(180, 142, 62, 0.55)";
      x.lineWidth = 14;
      x.strokeRect(7, 7, S - 14, S - 14);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createTerrainMicroBump() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#808080"; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6500; i++) {
      const px = Math.random() * 256, py = Math.random() * 256;
      const v = 70 + Math.floor(Math.random() * 120);
      x.fillStyle = `rgb(${v},${v},${v})`;
      x.fillRect(px, py, 2, 5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(96, 96);
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createTreeBarkMaps() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 256; b.height = 256;
    const bx = b.getContext("2d");
    // Tonal light-brown base so material.color * map stays rich warm coconut/tree brown!
    x.fillStyle = "#e6d2bf"; x.fillRect(0, 0, 256, 256);
    bx.fillStyle = "#888888"; bx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 110; i++) {
      const rx = Math.random() * 256, rw = 2 + Math.random() * 6;
      x.fillStyle = i % 2 === 0 ? "rgba(92, 52, 22, 0.45)" : "rgba(255, 240, 220, 0.25)";
      x.fillRect(rx, 0, rw, 256);
      bx.fillStyle = i % 2 === 0 ? "#383838" : "#c8c8c8";
      bx.fillRect(rx, 0, rw, 256);
    }
    // Distinct Coconut Palm Bark Rings (horizontal fibrous grooves)
    for (let ry = 0; ry < 256; ry += 16) {
      x.fillStyle = "rgba(70, 38, 14, 0.48)"; x.fillRect(0, ry, 256, 4);
      x.fillStyle = "rgba(255, 236, 210, 0.22)"; x.fillRect(0, ry + 4, 256, 2);
      bx.fillStyle = "#262626"; bx.fillRect(0, ry, 256, 4);
    }
    const map = applyCrispFiltering(new THREE.CanvasTexture(c), false);
    const bump = applyCrispFiltering(new THREE.CanvasTexture(b), false);
    map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2, 3); bump.repeat.set(2, 3);
    return { map, bump };
  }

  function createLeafCanopyMaps(baseHex = "#d8f5dc", hiHex = "#f4fff5", darkHex = "#8bc996") {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    // Tonal sunlit-leaf variation map (multiplies cleanly with material's rich green color — NEVER washes white!)
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, hiHex); g.addColorStop(0.5, baseHex); g.addColorStop(1, darkHex);
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    // Leaf blade veins & organic dappled foliage cluster detail
    for (let i = 0; i < 480; i++) {
      const lx = Math.random() * 256, ly = Math.random() * 256;
      const lr = 5 + Math.random() * 11;
      x.fillStyle = i % 3 === 0 ? "rgba(255, 255, 235, 0.24)" : i % 3 === 1 ? "rgba(18, 72, 32, 0.30)" : "rgba(42, 118, 56, 0.22)";
      x.beginPath(); x.ellipse(lx, ly, lr, lr * 0.52, Math.random() * 3.14, 0, Math.PI * 2); x.fill();
    }
    // Crisp central leaf midrib & side veins (looks awesome on curved palm & banana leaves!)
    x.strokeStyle = "rgba(220, 252, 200, 0.35)"; x.lineWidth = 4;
    x.beginPath(); x.moveTo(128, 0); x.lineTo(128, 256); x.stroke();
    x.strokeStyle = "rgba(20, 83, 45, 0.22)"; x.lineWidth = 2;
    for (let vy = 12; vy < 256; vy += 16) {
      x.beginPath(); x.moveTo(128, vy); x.lineTo(8, vy + 18); x.stroke();
      x.beginPath(); x.moveTo(128, vy); x.lineTo(248, vy + 18); x.stroke();
    }
    const map = applyCrispFiltering(new THREE.CanvasTexture(c), false);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    return { map, bump: null };
  }

  function createWindGrassMaterial(isHyper = false) {
    const uniforms = {
      uTime: { value: 0.0 },
      uBaseColor: { value: new THREE.Color(isHyper ? 0x0c3d52 : 0x0d5c26) },
      uTipColor:  { value: new THREE.Color(isHyper ? 0x38bdf8 : 0x4ade58) },
      uSunColor:  { value: new THREE.Color(0xfff5c0) },
      uNightFactor: { value: isHyper ? 0.65 : 0.0 },
      uFogColor:  { value: new THREE.Color(0xbce6ff) },
      uFogNear:   { value: 180.0 },
      uFogFar:    { value: 480.0 }
    };
    const vertexShader = `
      uniform float uTime;
      varying float vH;
      varying float vTint;
      varying float vDist;
      void main() {
        vH = clamp(uv.y, 0.0, 1.0);
        vec3 pos = position;
        #ifdef USE_INSTANCING
          vec4 instWorld = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float phase = instWorld.x * 0.17 + instWorld.z * 0.13;
          vTint = fract(sin(instWorld.x * 12.9898 + instWorld.z * 78.233) * 43758.5453);
          float sway = sin(uTime * 2.1 + phase) * 0.22 + cos(uTime * 1.35 + phase * 0.7) * 0.09;
          pos.x += sway * vH * vH;
          pos.z += sway * 0.55 * vH * vH;
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
        #else
          vTint = 0.5;
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        #endif
        vDist = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `;
    const fragmentShader = `
      uniform vec3 uBaseColor;
      uniform vec3 uTipColor;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;
      varying float vH;
      varying float vTint;
      varying float vDist;
      void main() {
        vec3 warmTip = mix(uTipColor, uSunColor * vec3(0.75, 0.96, 0.48), vTint * 0.35);
        vec3 col = mix(uBaseColor, warmTip, smoothstep(0.05, 0.95, vH));
        col *= (1.0 - uNightFactor * 0.62);
        col += uSunColor * pow(vH, 3.0) * 0.14 * (1.0 - uNightFactor * 0.85);
        float fogF = smoothstep(uFogNear, uFogFar, vDist);
        col = mix(col, uFogColor, fogF);
        gl_FragColor = vec4(col, 1.0);
      }
    `;
    return new THREE.ShaderMaterial({
      uniforms, vertexShader, fragmentShader,
      side: THREE.DoubleSide
    });
  }

  function createLushGrassTexture(baseHex = "#249c46") {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    x.fillStyle = baseHex; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 12000; i++) {
      x.fillStyle = i % 2 === 0 ? "rgba(187,247,208,0.12)" : "rgba(10,68,30,0.14)";
      x.fillRect(Math.random() * 512, Math.random() * 512, 2, 5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(48, 48);
    tex.anisotropy = maxAniso;
    return tex;
  }

  // ---------------- 6. AAA 512x512 ASPHALT ROAD TEXTURE (PROPER UV ASPECT FOR BOTH H & V SEGMENTS!) ----------------
  function createAsphaltMaps(isHyper = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");

    // Deep realistic modern charcoal asphalt + subtle polished tire-wear lane tracks!
    x.fillStyle = isHyper ? "#101624" : "#171c24"; x.fillRect(0, 0, 512, 512);
    [128, 384].forEach(lx => {
      const tg = x.createLinearGradient(lx - 48, 0, lx + 48, 0);
      tg.addColorStop(0, "rgba(0,0,0,0)"); tg.addColorStop(0.5, "rgba(255,255,255,0.045)"); tg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = tg; x.fillRect(lx - 48, 0, 96, 512);
    });
    bx.fillStyle = "#808080"; bx.fillRect(0, 0, 512, 512);

    // Fine stone aggregate grain & micro-pebble bump
    for (let i = 0; i < 18000; i++) {
      const px = Math.random() * 512, py = Math.random() * 512;
      const v = 18 + Math.floor(Math.random() * 34);
      x.fillStyle = `rgb(${v},${v+3},${v+7})`; x.fillRect(px, py, 2, 2);
      const bv = 86 + Math.floor(Math.random() * 88);
      bx.fillStyle = `rgb(${bv},${bv},${bv})`; bx.fillRect(px, py, 2, 2);
    }

    // Realistic darker worn tire tracks in both driving lanes
    [136, 376].forEach(cx => {
      const lg = x.createLinearGradient(cx - 56, 0, cx + 56, 0);
      lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.5, "rgba(0,0,0,0.28)"); lg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = lg; x.fillRect(cx - 56, 0, 112, 512);
    });

    // Crisp Asphalt Gutters along outer edges (meet the 3D raised footpath curbs cleanly!)
    x.fillStyle = "#0f141c"; x.fillRect(0, 0, 14, 512); x.fillRect(498, 0, 14, 512);
    // Crisp Storm Drain Grate every tile
    x.fillStyle = "#334155"; x.fillRect(4, 220, 10, 32); x.fillRect(498, 220, 10, 32);

    // Bright High-Contrast Solid White Shoulder Lines
    x.fillStyle = "#f8fafc"; x.fillRect(22, 0, 10, 512); x.fillRect(480, 0, 10, 512);

    // Crisp Double Center Dashed/Divider Line baked directly into the road (ZERO extra plane needed!)
    x.fillStyle = isHyper ? "#38bdf8" : "#facc15";
    x.fillRect(249, 44, 14, 210);
    x.fillRect(249, 300, 14, 170);

    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b);
    [map, bump].forEach(t => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = maxAniso;
    });
    return { map, bump };
  }

  // ---------------- 7. DEDICATED SEAMLESS INTERSECTION JUNCTION TEXTURE ----------------
  function createIntersectionMaps(isHyper = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");

    x.fillStyle = isHyper ? "#121826" : "#181d25"; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      const v = 18 + Math.floor(Math.random() * 32);
      x.fillStyle = `rgb(${v},${v+3},${v+7})`; x.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Crisp White Zebra Crosswalks + Stop Bars on ALL 4 SIDES of the intersection (0 Z-fighting!)
    x.fillStyle = "#f8fafc";
    for (let s = 54; s <= 430; s += 46) {
      x.fillRect(s, 14, 26, 62);        // North crosswalk
      x.fillRect(s, 436, 26, 62);       // South crosswalk
      x.fillRect(14, s, 62, 26);        // West crosswalk
      x.fillRect(436, s, 62, 26);       // East crosswalk
    }
    // Crisp White Stop Lines right behind crosswalks
    x.fillStyle = "rgba(248,250,252,0.85)";
    x.fillRect(264, 86, 200, 8);
    x.fillRect(48, 418, 200, 8);
    x.fillRect(86, 48, 8, 200);
    x.fillRect(418, 264, 8, 200);

    // Realistic Cast-Iron Center Manhole Cover + Subtle Junction Box Ring
    x.strokeStyle = isHyper ? "rgba(56,189,248,0.28)" : "rgba(250,204,21,0.18)";
    x.lineWidth = 4; x.strokeRect(116, 116, 280, 280);
    x.fillStyle = "#334155"; x.beginPath(); x.arc(256, 256, 18, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "#475569"; x.lineWidth = 3; x.stroke();

    const map = new THREE.CanvasTexture(c);
    map.anisotropy = maxAniso;
    return map;
  }

  // ---------------- 8. AAA INTERLOCKING GRANITE STONE FOOTPATH / SIDEWALK PAVER TEXTURE ----------------
  function createFootpathMaps(isHyper = false) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 512; b.height = 512;
    const bx = b.getContext("2d");

    // Clean Warm Architectural Granite Concrete Base
    x.fillStyle = isHyper ? "#273549" : "#cbd5e1"; x.fillRect(0, 0, 512, 512);
    bx.fillStyle = "#c8c8c8"; bx.fillRect(0, 0, 512, 512);

    // Interlocking Concrete & Granite Paver Tiles (Subtle warm/cool tone variations!)
    const tileW = 64, tileH = 64;
    for (let r = 0; r < 8; r++) {
      const offX = (r % 2) * 32;
      for (let col = -1; col < 9; col++) {
        const tx = col * tileW + offX, ty = r * tileH;
        const shade = ((r * 7 + col * 13) % 5) * 6;
        if (isHyper) x.fillStyle = `rgb(${44 + shade},${58 + shade},${78 + shade})`;
        else x.fillStyle = `rgb(${194 + shade},${202 + shade},${212 + shade})`;
        x.fillRect(tx + 2, ty + 2, tileW - 4, tileH - 4);
        bx.fillStyle = "#525252";
        bx.strokeStyle = "#404040"; bx.lineWidth = 4;
        bx.strokeRect(tx, ty, tileW, tileH);
      }
    }

    // Fine stone speckle micro-detail
    for (let i = 0; i < 6500; i++) {
      x.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.09)";
      x.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Crisp Curb Edge Trim + Tactile Yellow Safety Strip along the Road Edge!
    x.fillStyle = isHyper ? "#38bdf8" : "#94a3b8";
    x.fillRect(0, 0, 34, 512);
    x.fillStyle = isHyper ? "rgba(56,189,248,0.65)" : "#eab308";
    x.fillRect(42, 0, 22, 512);
    // Subtle Tactile Dots on Safety Strip
    x.fillStyle = isHyper ? "#0c4a6e" : "#a16207";
    for (let ty = 8; ty < 512; ty += 16) {
      x.fillRect(46, ty, 5, 5); x.fillRect(55, ty, 5, 5);
    }

    const map = new THREE.CanvasTexture(c), bump = new THREE.CanvasTexture(b);
    [map, bump].forEach(t => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = maxAniso;
    });
    return { map, bump };
  }

  return {
    setMaxAnisotropy, applyCrispFiltering, enhanceSceneTextures, createSkyDome, createWaterMaterial, createPBRReflectionEnv,
    getGlowTexture, createGlowSprite, getContactShadowTexture,
    createSeamlessBiomeTerrainTexture, createTerrainMicroBump, createTreeBarkMaps, createLeafCanopyMaps, createWindGrassMaterial, createLushGrassTexture,
    createAsphaltMaps, createIntersectionMaps, createFootpathMaps
  };
})();
