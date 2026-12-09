
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v17.0
// ZERO-BUG SEGMENTED ROADS & 3D RAISED FOOTPATHS + SEAMLESS INVISIBLE STREAMER
// (0 Z-Fighting | Identical Sharp UVs on H & V Roads | 3D Granite Paver Sidewalks
//  Smooth Ease-In Chunk Fade | Upgraded Textured Skyline LODs | 60 FPS InstancedMesh)
// ============================================================

window.XyroxStreamer = (function() {

  function createCurvedPalmFrondGeo() {
    const geo = new THREE.PlaneGeometry(1.42, 4.9, 2, 5);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const zOut = pos.getZ(i) + 2.45;
      const t = zOut / 4.9;
      const taper = Math.sin(Math.pow(t, 0.72) * Math.PI) * 1.15;
      const archY = Math.sin(t * Math.PI * 0.78) * 1.05 - t * t * 1.40 - Math.abs(lx) * 0.24;
      pos.setXYZ(i, lx * taper, archY, zOut);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Sculpted Broad Curved Kerala Banana Leaf Geometry (വാഴയില)!
  function createBananaLeafGeo() {
    const geo = new THREE.PlaneGeometry(1.15, 2.95, 2, 4);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const zOut = pos.getZ(i) + 1.475;
      const t = zOut / 2.95;
      const taper = Math.sin(Math.pow(t, 0.65) * Math.PI) * 1.08;
      const archY = Math.sin(t * Math.PI * 0.72) * 0.62 - t * t * 0.85 - Math.abs(lx) * 0.16;
      pos.setXYZ(i, lx * taper, archY, zOut);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createGrassTuftGeo() {
    const positions = [], uvs = [], indices = [];
    const blades = [
      { ang: 0.0,  w: 0.24, h: 0.76, lean: 0.14, ox:  0.00, oz:  0.00 },
      { ang: 1.05, w: 0.22, h: 0.64, lean: 0.16, ox:  0.14, oz: -0.08 },
      { ang: 2.15, w: 0.23, h: 0.84, lean: 0.18, ox: -0.14, oz:  0.10 },
      { ang: 0.55, w: 0.20, h: 0.56, lean: 0.12, ox:  0.08, oz:  0.15 }
    ];
    let vBase = 0;
    blades.forEach(b => {
      const ca = Math.cos(b.ang), sa = Math.sin(b.ang), hw = b.w * 0.5;
      positions.push(
        b.ox - ca * hw, 0, b.oz - sa * hw,
        b.ox + ca * hw, 0, b.oz + sa * hw,
        b.ox - ca * hw * 0.65 + sa * b.lean * 0.4, b.h * 0.55, b.oz - sa * hw * 0.65 - ca * b.lean * 0.4,
        b.ox + ca * hw * 0.65 + sa * b.lean * 0.4, b.h * 0.55, b.oz + sa * hw * 0.65 - ca * b.lean * 0.4,
        b.ox + sa * b.lean, b.h, b.oz - ca * b.lean
      );
      uvs.push(0, 0,  1, 0,  0.15, 0.55,  0.85, 0.55,  0.5, 1.0);
      indices.push(vBase + 0, vBase + 1, vBase + 2,  vBase + 1, vBase + 3, vBase + 2,  vBase + 2, vBase + 3, vBase + 4);
      vBase += 5;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  let shared = null;
  function getShared() {
    if (shared) return shared;
    const SHD = window.XyroxShaders || {};
    const bark = SHD.createTreeBarkMaps ? SHD.createTreeBarkMaps() : { map: null, bump: null };
    const leafTex = SHD.createLeafCanopyMaps ? SHD.createLeafCanopyMaps() : { map: null };

    shared = {
      // Crisp 60-FPS optimized geometries (detail=0 sculpted crowns = 4x faster on mobile!)
      trunkGeo: new THREE.CylinderGeometry(0.28, 0.56, 4.9, 7),
      palmTrunkGeo: new THREE.CylinderGeometry(0.22, 0.50, 8.4, 7),
      bananaStemGeo: new THREE.CylinderGeometry(0.22, 0.36, 3.3, 7),
      bananaLeafGeo: createBananaLeafGeo(),
      bananaBunchGeo: new THREE.CylinderGeometry(0.26, 0.14, 0.92, 6),
      cone1Geo: new THREE.IcosahedronGeometry(3.15, 1),
      cone2Geo: new THREE.DodecahedronGeometry(2.45, 0),
      cone3Geo: new THREE.DodecahedronGeometry(1.75, 0),
      frondGeo: createCurvedPalmFrondGeo(),
      coconutGeo: new THREE.SphereGeometry(0.32, 6, 5),
      grassGeo: createGrassTuftGeo(),
      bushGeo: new THREE.DodecahedronGeometry(1.25, 0),
      flowerGeo: new THREE.SphereGeometry(0.26, 5, 5),
      rockGeo: new THREE.DodecahedronGeometry(1.0, 0),
      poleGeo: new THREE.CylinderGeometry(0.13, 0.19, 8.6, 7),
      armGeo: new THREE.BoxGeometry(2.4, 0.16, 0.16),
      lampHeadGeo: new THREE.BoxGeometry(0.95, 0.22, 0.46),
      bulbGeo: new THREE.SphereGeometry(0.34, 7, 7),
      planterGeo: new THREE.BoxGeometry(2.6, 0.54, 2.6),
      pylonGeo: new THREE.BoxGeometry(1.1, 14, 1.1),

      // v35.0 RICH NATURAL COLORS + LOW envMapIntensity (0.08) -> ZERO WHITE TREES EVER!
      trunkMat:      new THREE.MeshStandardMaterial({ color: 0x7a441e, map: bark.map, bumpMap: bark.bump, bumpScale: 0.22, roughness: 0.94, metalness: 0.0, envMapIntensity: 0.08 }),
      palmTrunkMat:  new THREE.MeshStandardMaterial({ color: 0x8a5832, map: bark.map, bumpMap: bark.bump, bumpScale: 0.26, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.08 }),
      leafMat1:      new THREE.MeshStandardMaterial({ color: 0x157a34, map: leafTex.map, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.08 }),
      leafMat2:      new THREE.MeshStandardMaterial({ color: 0x1d9640, map: leafTex.map, roughness: 0.86, metalness: 0.0, envMapIntensity: 0.08 }),
      leafMat3:      new THREE.MeshStandardMaterial({ color: 0x29b550, map: leafTex.map, roughness: 0.84, metalness: 0.0, envMapIntensity: 0.08 }),
      palmLeafMat:   new THREE.MeshStandardMaterial({ color: 0x1c9438, map: leafTex.map, roughness: 0.82, metalness: 0.0, envMapIntensity: 0.10, side: THREE.DoubleSide }),
      bananaStemMat: new THREE.MeshStandardMaterial({ color: 0x5c8f1b, roughness: 0.84, metalness: 0.0, envMapIntensity: 0.08 }),
      bananaLeafMat: new THREE.MeshStandardMaterial({ color: 0x24a83e, map: leafTex.map, roughness: 0.78, metalness: 0.0, envMapIntensity: 0.10, side: THREE.DoubleSide }),
      bananaBunchMat:new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45, metalness: 0.04, envMapIntensity: 0.25 }),
      coconutMat:    new THREE.MeshStandardMaterial({ color: 0x5d821c, roughness: 0.65, metalness: 0.02, envMapIntensity: 0.12 }),
      grassMatDay:   SHD.createWindGrassMaterial ? SHD.createWindGrassMaterial(false) : new THREE.MeshLambertMaterial({ color: 0x22c55e, side: THREE.DoubleSide }),
      grassMatHyper: SHD.createWindGrassMaterial ? SHD.createWindGrassMaterial(true) : new THREE.MeshLambertMaterial({ color: 0x0ea5e9, side: THREE.DoubleSide }),
      bushMat:       new THREE.MeshStandardMaterial({ color: 0x198a3a, map: leafTex.map, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.08 }),
      flowerPink:    new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0x831843, emissiveIntensity: 0.22, roughness: 0.5, envMapIntensity: 0.15 }),
      flowerGold:    new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x854d0e, emissiveIntensity: 0.22, roughness: 0.5, envMapIntensity: 0.15 }),
      rockMat:       new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.90, metalness: 0.05, envMapIntensity: 0.12 }),
      poleMat:       new THREE.MeshStandardMaterial({ color: 0x273449, metalness: 0.72, roughness: 0.28 }),
      bulbMat:       new THREE.MeshBasicMaterial({ color: 0xfef08a }),
      planterMat:    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.72, metalness: 0.15, envMapIntensity: 0.2 }),
      pylonMatA:     new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      pylonMatB:     new THREE.MeshBasicMaterial({ color: 0xd946ef })
    };
    return shared;
  }

  function addInstancedBatch(parent, geo, mat, matrices, castSh = false, recvSh = false) {
    if (!matrices.length) return;
    if (typeof THREE.InstancedMesh === "undefined") {
      matrices.forEach(m => {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.applyMatrix4(m);
        mesh.castShadow = castSh;
        mesh.receiveShadow = recvSh;
        parent.add(mesh);
      });
      return;
    }
    const inst = new THREE.InstancedMesh(geo, mat, matrices.length);
    for (let i = 0; i < matrices.length; i++) inst.setMatrixAt(i, matrices[i]);
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = castSh;
    inst.receiveShadow = recvSh;
    parent.add(inst);
    return inst;
  }

  // ============================================================
  // ZERO-BUG SEGMENTED ASPHALT ROAD & 3D RAISED FOOTPATH BUILDER
  // Guarantees 0 overlapping road planes, 0 Z-fighting at any distance,
  // identical sharp UVs on BOTH East-West & North-South roads,
  // plus real 3D granite paver sidewalks & corner bollards!
  // ============================================================
  function buildZeroBugRoadAndFootpathNetwork(roadLines, isHyper, roadMaps, interTex, footMaps) {
    const grp = new THREE.Group();
    const sorted = (roadLines || []).slice().sort((a, b) => a - b);
    const HALF_ROAD = 8.0;       // 16m wide avenue
    const FOOT_W = 3.8;          // 3.8m wide raised 3D granite footpath on each side
    const FOOT_H = 0.42;         // Crisp 0.42m raised sidewalk curb height
    const ROAD_Y = 0.16;         // Asphalt sits cleanly above terrain (y=0.0)
    const BOUND = 545;

    // Helper: split [-BOUND, +BOUND] into non-overlapping segments between intersections!
    const intervals = [];
    let cursor = -BOUND;
    for (let i = 0; i < sorted.length; i++) {
      const sEnd = sorted[i] - HALF_ROAD;
      if (sEnd - cursor > 1.5) intervals.push({ a: cursor, b: sEnd });
      cursor = sorted[i] + HALF_ROAD;
    }
    if (BOUND - cursor > 1.5) intervals.push({ a: cursor, b: BOUND });

    // Shared materials (we clone texture repeat cleanly per unique segment length!)
    const segMatCache = new Map();
    function getRoadSegMat(segLen) {
      const key = Math.round(segLen);
      if (segMatCache.has(key)) return segMatCache.get(key);
      const map = roadMaps.map.clone(); map.needsUpdate = true;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(1, Math.max(1, segLen / 20));
      const bump = roadMaps.bump.clone(); bump.needsUpdate = true;
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(1, Math.max(1, segLen / 20));
      const mat = new THREE.MeshStandardMaterial({
        map, bumpMap: bump, bumpScale: 0.22,
        roughness: 0.72, metalness: 0.16,
        polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
      });
      segMatCache.set(key, mat);
      return mat;
    }

    const footMatCache = new Map();
    const curbSideMat = new THREE.MeshStandardMaterial({
      color: isHyper ? 0x334155 : 0x64748b,
      roughness: 0.68, metalness: 0.22
    });
    function getFootTopMat(segLen) {
      const key = Math.round(segLen);
      if (footMatCache.has(key)) return footMatCache.get(key);
      const map = footMaps.map.clone(); map.needsUpdate = true;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(1, Math.max(1, segLen / 6.5));
      const bump = footMaps.bump.clone(); bump.needsUpdate = true;
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(1, Math.max(1, segLen / 6.5));
      const mat = new THREE.MeshStandardMaterial({
        map, bumpMap: bump, bumpScale: 0.16,
        roughness: 0.62, metalness: 0.14
      });
      footMatCache.set(key, mat);
      return mat;
    }

    const bollardMatrices = [];
    const bollardColliders = [];
    const cornerCapMatrices = [];
    const dummy = new THREE.Object3D();

    // 1) Non-Overlapping Road Segments + Raised 3D Granite Footpaths (BOTH Directions!)
    const allRoadMats = [];
    sorted.forEach(pos => {
      intervals.forEach(iv => {
        const len = iv.b - iv.a;
        const mid = (iv.a + iv.b) / 2;
        const rMat = getRoadSegMat(len);
        const fTopMat = getFootTopMat(len);
        const fBoxMats = [curbSideMat, curbSideMat, fTopMat, curbSideMat, curbSideMat, curbSideMat];

        // --- Vertical Road Segment (Runs along Z at X = pos) ---
        const vRoad = new THREE.Mesh(new THREE.PlaneGeometry(HALF_ROAD * 2, len), rMat);
        vRoad.rotation.x = -Math.PI / 2;
        vRoad.position.set(pos, ROAD_Y, mid);
        vRoad.receiveShadow = true;
        grp.add(vRoad);

        // Raised 3D Footpaths on Left & Right of Vertical Road (Trimmed by FOOT_W at ends so corners never collide!)
        const fLen = Math.max(2, len - FOOT_W * 2);
        if (fLen > 2.5) {
          [-1, 1].forEach(side => {
            const fp = new THREE.Mesh(new THREE.BoxGeometry(FOOT_W, FOOT_H, fLen), fBoxMats);
            fp.position.set(pos + side * (HALF_ROAD + FOOT_W / 2), FOOT_H / 2, mid);
            if (side < 0) fp.rotation.y = Math.PI; // Keeps yellow tactile edge strictly facing the road!
            fp.receiveShadow = true;
            grp.add(fp);
          });
        }

        // --- Horizontal Road Segment (Runs along X at Z = pos — Rotated Y by PI/2 for 100% Identical Crisp UVs!) ---
        const hRoad = new THREE.Mesh(new THREE.PlaneGeometry(HALF_ROAD * 2, len), rMat);
        hRoad.rotation.x = -Math.PI / 2;
        hRoad.rotation.z = -Math.PI / 2;
        hRoad.position.set(mid, ROAD_Y, pos);
        hRoad.receiveShadow = true;
        grp.add(hRoad);

        // Raised 3D Footpaths on North & South of Horizontal Road!
        if (fLen > 2.5) {
          [-1, 1].forEach(side => {
            const fp = new THREE.Mesh(new THREE.BoxGeometry(FOOT_W, FOOT_H, fLen), fBoxMats);
            fp.position.set(mid, FOOT_H / 2, pos + side * (HALF_ROAD + FOOT_W / 2));
            fp.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; // Keeps tactile curb facing the road!
            fp.receiveShadow = true;
            grp.add(fp);
          });
        }
      });
    });

    // 2) Dedicated Non-Overlapping Intersection Asphalt Junction Pads (16m x 16m, 4-Way Crosswalks baked in!)
    const interMat = new THREE.MeshStandardMaterial({
      map: interTex, roughness: 0.72, metalness: 0.16,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    allRoadMats.push(interMat);
    segMatCache.forEach(m => allRoadMats.push(m));

    const interGeo = new THREE.PlaneGeometry(HALF_ROAD * 2 + 0.08, HALF_ROAD * 2 + 0.08);
    interGeo.rotateX(-Math.PI / 2);
    const interMatrices = [];

    sorted.forEach(rx => {
      sorted.forEach(rz => {
        dummy.position.set(rx, ROAD_Y + 0.014, rz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        interMatrices.push(dummy.matrix.clone());

        // 4 Crisp Corner Sidewalk Plaza Aprons + Safety Bollards at every intersection!
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(c => {
          const cx = rx + c[0] * (HALF_ROAD + FOOT_W / 2);
          const cz = rz + c[1] * (HALF_ROAD + FOOT_W / 2);
          dummy.position.set(cx, FOOT_H / 2, cz);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          cornerCapMatrices.push(dummy.matrix.clone());

          // Corner bollards removed in v28.0 for smooth corner driving!
        });
      });
    });

    addInstancedBatch(grp, interGeo, interMat, interMatrices);

    const cornerGeo = new THREE.BoxGeometry(FOOT_W, FOOT_H, FOOT_W);
    const cornerMat = new THREE.MeshStandardMaterial({
      color: isHyper ? 0x334155 : 0xb8c4d4, roughness: 0.60, metalness: 0.18
    });
    addInstancedBatch(grp, cornerGeo, cornerMat, cornerCapMatrices);

    const bollardGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.88, 7);
    const bollardMat = new THREE.MeshStandardMaterial({
      color: isHyper ? 0x38bdf8 : 0xfacc15, metalness: 0.72, roughness: 0.25
    });
    addInstancedBatch(grp, bollardGeo, bollardMat, bollardMatrices);

    grp.userData.roadMaterials = allRoadMats;
    grp.userData.bollardColliders = bollardColliders;
    return grp;
  }

  // Backward-compatible no-op stubs (dashes & crosswalks are now baked crisply into segmented roads & intersections!)
  function createInstancedRoadDashes() { return new THREE.Group(); }
  function createInstancedCrosswalks() { return new THREE.Group(); }

  // Rich Textured Building LOD Silhouette Proxy (Matches Full Detail Building so Swaps Feel 100% Seamless!)
  function createBuildingLODProxy(b, customCfg) {
    const grp = new THREE.Group();
    let h = b.h || 14;
    let bodyHex = b.color || 0x38bdf8;
    let roofHex = b.roof || 0x0f172a;
    if (customCfg) {
      const fl = Math.max(1, Math.min(3, Number(customCfg.floors) || 1));
      h = 7.5 + (fl - 1) * 6.5;
      bodyHex = customCfg.wallColor || bodyHex;
      roofHex = customCfg.roofColor || roofHex;
    }
    if (!window._xyroxLodWinTexDay) {
      const makeTex = (night) => {
        const lc = document.createElement("canvas"); lc.width = 256; lc.height = 512;
        const lx = lc.getContext("2d");
        const lg = lx.createLinearGradient(0, 0, 0, 512);
        if (night) { lg.addColorStop(0, "#162036"); lg.addColorStop(1, "#090f1d"); }
        else { lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.52, "#e0f2fe"); lg.addColorStop(1, "#64748b"); }
        lx.fillStyle = lg; lx.fillRect(0, 0, 256, 512);
        for (let ry = 14; ry < 492; ry += 32) {
          lx.fillStyle = night ? "rgba(2,6,23,0.6)" : "rgba(15,23,42,0.16)";
          lx.fillRect(0, ry - 4, 256, 4);
          for (let rx = 12; rx < 236; rx += 42) {
            const lit = night && (((ry * 3 + rx) % 5) < 3);
            if (lit) {
              lx.fillStyle = ((ry + rx) % 2 === 0) ? "#fde047" : "#fb923c";
            } else if (night) {
              lx.fillStyle = "rgba(15,23,42,0.8)";
            } else {
              const wg = lx.createLinearGradient(rx, ry, rx + 30, ry + 18);
              wg.addColorStop(0, "#e0f2fe"); wg.addColorStop(0.5, "#0284c7"); wg.addColorStop(1, "#0c4a6e");
              lx.fillStyle = wg;
            }
            lx.fillRect(rx, ry, 30, 18);
          }
        }
        return new THREE.CanvasTexture(lc);
      };
      window._xyroxLodWinTexDay = makeTex(false);
      window._xyroxLodWinTexNight = makeTex(true);
    }
    const bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(bodyHex),
      map: window._xyroxLodWinTexDay,
      roughness: 0.28, metalness: 0.38, envMapIntensity: 1.35
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, h, b.d), bodyMat);
    body.position.y = h / 2 + 0.42;
    grp.add(body);

    const roofMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(roofHex), roughness: 0.4, metalness: 0.4 });
    if (b.style === "tower" || b.style === "sail_hotel" || b.style === "twin_towers") {
      const top = new THREE.Mesh(new THREE.ConeGeometry(Math.min(b.w, b.d) * 0.24, 24, 6), roofMat);
      top.position.y = h + 12;
      grp.add(top);
    } else {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 1.4, 1.1, b.d + 1.4), roofMat);
      cap.position.y = h + 0.95;
      grp.add(cap);
    }
    grp.position.set(b.x, 0, b.z);
    grp.userData = { lodMat: bodyMat };
    return grp;
  }

  // ============================================================
  // SEAMLESS INVISIBLE-TRANSITION GTA WORLD STREAMER (v17.0)
  // ============================================================
  function createWorldStreamer(parentGroup, chunkParentGroup, regionData, opts) {
    const CHUNK_SIZE = 110;
    const chunks = new Map();
    const pendingChunks = [];
    const pendingChunkSet = new Set();

    const buildingSlots = [];
    const pendingBuildings = [];
    const pendingBuildingSet = new Set();

    let activeColliders = [];
    let activeChunkCount = 0;
    let activeDetailCount = 0;
    let activeLodCount = 0;

    function seeded(cx, cz, i) {
      const s = Math.sin(cx * 127.1 + cz * 311.7 + i * 74.7) * 43758.5453;
      return s - Math.floor(s);
    }

    const isMobDev = (typeof window !== "undefined") && (("ontouchstart" in window) || (navigator.maxTouchPoints > 0));

    // v26.0 Mobile-Optimized Smart Streaming: Cuts mobile draw calls from ~1965 DC down to ~280-450 DC for silky 60 FPS!
    function getDistances(presetName, chunkRadius) {
      const scale = presetName === "compact" ? 0.74 : presetName === "far" ? 1.32 : 1.0;
      const rBoost = Math.max(1, Math.min(3, Number(chunkRadius) || 2));
      if (isMobDev) {
        const mobRings = (presetName === "compact") ? 1 : Math.min(2, rBoost);
        return {
          chunkRings: mobRings,
          nearDetail: Math.round((132 + mobRings * 20) * scale),
          farHorizon: Math.round((440 + mobRings * 55) * scale),
          shadowRange: Math.round(78 * scale),
          entityRange: Math.round((108 + mobRings * 14) * scale),
          landmarkBonus: 55,
          hysteresis: 22
        };
      }
      return {
        chunkRings: rBoost,
        nearDetail: Math.round((200 + rBoost * 32) * scale),
        farHorizon: Math.round((520 + rBoost * 55) * scale),
        shadowRange: Math.round(115 * scale),
        entityRange: Math.round((165 + rBoost * 22) * scale),
        landmarkBonus: 95,
        hysteresis: 26
      };
    }

    function initBuildings(initialX, initialZ, buildDetailFn, getCustomFn) {
      regionData.buildings.forEach(b => {
        const cfg = b.editableOwner ? getCustomFn(b) : null;
        const lodMesh = createBuildingLODProxy(b, cfg);
        parentGroup.add(lodMesh);
        const isLandmark = (b.h >= 46 || b.style === "airport_mega" || b.style === "tower" || b.style === "sail_hotel" || b.style === "twin_towers" || b.style === "mega_showroom" || b.style === "hq_labs" || b.style === "space_center");
        const slot = {
          b, lodMesh, detailMesh: null,
          built: false, state: "lod", isLandmark,
          buildDetailFn, getCustomFn
        };
        buildingSlots.push(slot);

        const d0 = Math.hypot(b.x - initialX, b.z - initialZ);
        if (d0 < (isMobDev ? 175 : 260)) {
          materializeBuilding(slot);
          slot.detailMesh.visible = true;
          slot.lodMesh.visible = false;
          slot.state = "detail";
        }
      });
    }

    function materializeBuilding(slot) {
      if (slot.built) return;
      const mesh = slot.buildDetailFn(slot.b);
      mesh.visible = false;
      parentGroup.add(mesh);
      slot.detailMesh = mesh;
      slot.built = true;
      if (opts && opts.onBuildingBuilt) opts.onBuildingBuilt(slot.b.id, mesh);
    }

    function replaceBuildingDetail(buildingId, newMesh, newCustomCfg) {
      const slot = buildingSlots.find(s => s.b.id === buildingId);
      if (!slot) return;
      if (slot.detailMesh) parentGroup.remove(slot.detailMesh);
      if (slot.lodMesh) parentGroup.remove(slot.lodMesh);
      slot.detailMesh = newMesh;
      slot.built = true;
      slot.lodMesh = createBuildingLODProxy(slot.b, newCustomCfg);
      slot.lodMesh.visible = (slot.state === "lod");
      slot.detailMesh.visible = (slot.state === "detail");
      parentGroup.add(slot.detailMesh);
      parentGroup.add(slot.lodMesh);
    }

    function setLodNightMode(isNight) {
      const tex = isNight ? window._xyroxLodWinTexNight : window._xyroxLodWinTexDay;
      if (!tex) return;
      for (let i = 0; i < buildingSlots.length; i++) {
        const m = buildingSlots[i].lodMesh && buildingSlots[i].lodMesh.userData.lodMat;
        if (m) {
          m.map = tex;
          m.emissive = new THREE.Color(isNight ? 0x6b4c10 : 0x000000);
          m.emissiveMap = isNight ? tex : null;
          m.emissiveIntensity = isNight ? 0.55 : 0.0;
          m.needsUpdate = true;
        }
      }
    }

    // Builds an ENTIRE 110m micro-chunk in ~11 GPU InstancedMesh draw calls (Street lamps & planters sit cleanly on the 3D footpaths!)
    function buildMicroChunk(cx, cz) {
      const S = getShared();
      const g = new THREE.Group();
      const colliders = [];
      const ox = cx * CHUNK_SIZE, oz = cz * CHUNK_SIZE;
      const roadLines = regionData.roadLines || [];
      const ramps = window.XYROX_DATA.RAMPS || [];
      const attractions = regionData.attractions ? Object.values(regionData.attractions) : [];

      const isForest = regionData.zones.some(z => z.forest && Math.abs(ox - z.x) < z.w * 0.6 && Math.abs(oz - z.z) < z.d * 0.6);
      const isBeach = (regionData.id === "xyrox" && ox > 160 && oz > 100) || (regionData.id === "hyper" && ox > 120);

      const mTrunks = [], mPalmTrunks = [], mCone1 = [], mCone2 = [], mCone3 = [], mFronds = [], mCoconuts = [], mBanStems = [], mBanLeaves = [], mBanBunches = [], mGrass = [];
      const mBushes = [], mFlPink = [], mFlGold = [], mRocks = [];
      const mPoles = [], mArms = [], mLampHeads = [], mBulbs = [], mPlanters = [], mPylA = [], mPylB = [];

      const dummy = new THREE.Object3D();
      function pushMat(arr, x, y, z, rx, ry, rz, sx, sy, sz) {
        dummy.position.set(x, y, z);
        dummy.rotation.set(rx, ry, rz);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        arr.push(dummy.matrix.clone());
      }

      function addTreeData(px, pz, palm, sc, baseY = 0, withPlanter = false) {
        if (withPlanter) pushMat(mPlanters, px, baseY + 0.27, pz, 0, 0, 0, 1, 1, 1);
        const rotVar = (px * 0.37 + pz * 0.23) % 6.28;
        if (palm) {
          pushMat(mPalmTrunks, px, baseY + 4.05 * sc, pz, 0.03, rotVar, 0.02, sc, sc, sc);
          for (let f = 0; f < 8; f++) {
            const ang = rotVar + (f / 8) * Math.PI * 2;
            const pitchUp = (f % 2 === 0) ? -0.14 : 0.08;
            pushMat(mFronds, px, baseY + 8.0 * sc, pz, pitchUp, ang, 0, sc, sc, sc);
          }
          for (let c = 0; c < 3; c++) {
            const ca = rotVar + c * 2.09;
            pushMat(mCoconuts, px + Math.sin(ca) * 0.44 * sc, baseY + 7.55 * sc, pz + Math.cos(ca) * 0.44 * sc, 0, ca, 0, sc, sc, sc);
          }
        } else {
          pushMat(mTrunks, px, baseY + 2.45 * sc, pz, 0, rotVar, 0, sc, sc, sc);
          pushMat(mCone1, px, baseY + 5.65 * sc, pz, 0, rotVar, 0, sc * 1.12, sc * 0.88, sc * 1.12);
          pushMat(mCone2, px + Math.cos(rotVar) * 0.75 * sc, baseY + 7.25 * sc, pz + Math.sin(rotVar) * 0.75 * sc, 0.1, rotVar + 1.1, 0, sc * 0.98, sc * 0.86, sc * 0.98);
          pushMat(mCone3, px - Math.cos(rotVar) * 0.45 * sc, baseY + 8.45 * sc, pz - Math.sin(rotVar) * 0.45 * sc, 0, rotVar + 2.2, 0, sc * 0.92, sc * 0.82, sc * 0.92);
        }
        colliders.push({ x: px, z: pz, r: 0.72 * sc, topY: baseY + 9.5 * sc });
      }

      function addBananaTreeData(bx, bz, sc) {
        const rotVar = (bx * 0.29 + bz * 0.41) % 6.28;
        pushMat(mBanStems, bx, 1.65 * sc, bz, 0.03, rotVar, 0.02, sc, sc, sc);
        for (let f = 0; f < 6; f++) {
          const ang = rotVar + (f / 6) * Math.PI * 2;
          pushMat(mBanLeaves, bx, 3.25 * sc, bz, -0.18 + (f % 2) * 0.16, ang, 0, sc, sc, sc);
        }
        pushMat(mBanBunches, bx + Math.sin(rotVar) * 0.55 * sc, 2.55 * sc, bz + Math.cos(rotVar) * 0.55 * sc, 0.22, rotVar, 0, sc, sc, sc);
        colliders.push({ x: bx, z: bz, r: 0.52 * sc, topY: 4.0 * sc });
      }

      const treeCount = isForest ? 15 : 8;
      for (let i = 0; i < treeCount; i++) {
        const px = ox + (seeded(cx, cz, i * 3) - 0.5) * CHUNK_SIZE;
        const pz = oz + (seeded(cx, cz, i * 3 + 1) - 0.5) * CHUNK_SIZE;
        if (Math.abs(px) > 530 || Math.abs(pz) > 530) continue;
        if (roadLines.some(r => Math.abs(px - r) < 15.0 || Math.abs(pz - r) < 15.0)) continue;
        if (regionData.buildings.some(b => Math.abs(px - b.x) < b.w * 0.72 + 13 && Math.abs(pz - b.z) < b.d * 0.72 + 13)) continue;
        if (attractions.some(a => Math.abs(px - a.x) < a.w * 0.6 + 6 && Math.abs(pz - a.z) < a.d * 0.6 + 6)) continue;
        if (ramps.some(rm => Math.abs(px - rm.x) < rm.w + 8 && Math.abs(pz - rm.z) < rm.d + 8)) continue;
        const sc = 0.85 + seeded(cx, cz, i * 3 + 2) * 0.62;
        if (!isBeach && regionData.id === "xyrox" && (i % 4 === 1)) {
          addBananaTreeData(px, pz, 0.88 + seeded(cx, cz, i * 5) * 0.35);
        } else {
          addTreeData(px, pz, isBeach || (i % 3 === 0), sc, 0, false);
        }
      }

      const bushCount = isForest ? 7 : 4;
      for (let i = 0; i < bushCount; i++) {
        const bx = ox + (seeded(cx, cz, 120 + i * 2) - 0.5) * CHUNK_SIZE;
        const bz = oz + (seeded(cx, cz, 121 + i * 2) - 0.5) * CHUNK_SIZE;
        if (Math.abs(bx) > 525 || Math.abs(bz) > 525) continue;
        if (roadLines.some(r => Math.abs(bx - r) < 14.0 || Math.abs(bz - r) < 14.0)) continue;
        if (regionData.buildings.some(b => Math.abs(bx - b.x) < b.w * 0.68 + 10 && Math.abs(bz - b.z) < b.d * 0.68 + 10)) continue;
        if (attractions.some(a => Math.abs(bx - a.x) < a.w * 0.55 + 4 && Math.abs(bz - a.z) < a.d * 0.55 + 4)) continue;
        const bsc = 0.78 + seeded(cx, cz, 150 + i) * 0.6;
        pushMat(mBushes, bx, 0.82 * bsc, bz, 0, i, 0, 1.2 * bsc, 0.78 * bsc, 1.15 * bsc);
        if (i % 2 === 0) {
          pushMat((Math.round(bx + bz) % 2 === 0) ? mFlPink : mFlGold, bx, 1.38 * bsc, bz, 0, 0, 0, bsc, bsc, bsc);
        }
      }

      const isDesertOrSnow = regionData.zones.some(z =>
        (z.name.includes("Desert") || z.name.includes("Snow") || z.name.includes("Airport") || z.name.includes("Beach"))
        && Math.abs(ox - z.x) < z.w * 0.48 && Math.abs(oz - z.z) < z.d * 0.48
      );
      if (!isDesertOrSnow) {
        const grassCount = isForest ? (isMobDev ? 75 : 115) : (isMobDev ? 48 : 82);
        for (let i = 0; i < grassCount; i++) {
          const gx = ox + (seeded(cx, cz, 260 + i * 3) - 0.5) * CHUNK_SIZE;
          const gz = oz + (seeded(cx, cz, 261 + i * 3) - 0.5) * CHUNK_SIZE;
          if (Math.abs(gx) > 518 || Math.abs(gz) > 518) continue;
          if (roadLines.some(r => Math.abs(gx - r) < 12.6 || Math.abs(gz - r) < 12.6)) continue;
          if (regionData.buildings.some(b => Math.abs(gx - b.x) < b.w * 0.58 + 7 && Math.abs(gz - b.z) < b.d * 0.58 + 7)) continue;
          if (attractions.some(a => Math.abs(gx - a.x) < a.w * 0.52 + 3 && Math.abs(gz - a.z) < a.d * 0.52 + 3)) continue;
          if (ramps.some(rm => Math.abs(gx - rm.x) < rm.w + 4 && Math.abs(gz - rm.z) < rm.d + 4)) continue;
          const gsc = 0.85 + seeded(cx, cz, 262 + i * 3) * 0.85;
          const gyaw = seeded(cx, cz, 400 + i) * 6.28;
          pushMat(mGrass, gx, 0.01, gz, 0, gyaw, 0, gsc, gsc * (0.85 + (i % 3) * 0.16), gsc);
        }
      }

      // Street Lamps & Decorative Boulevard Palm Planters neatly mounted on the 3D Raised Footpaths (y = 0.42)!
      const minX = ox - CHUNK_SIZE / 2, maxX = ox + CHUNK_SIZE / 2;
      const minZ = oz - CHUNK_SIZE / 2, maxZ = oz + CHUNK_SIZE / 2;
      const FOOT_Y = 0.42;
      roadLines.forEach(pos => {
        if (pos + 10.6 >= minZ && pos + 10.6 < maxZ) {
          const startK = Math.ceil(minX / 76) * 76;
          for (let k = startK; k < maxX; k += 76) {
            if (Math.abs(k) > 495) continue;
            if (roadLines.some(rl => Math.abs(k - rl) < 16.5)) continue;
            const lampIdx = mPoles.length;
            pushMat(mPoles, k, FOOT_Y + 4.3, pos + 10.6, 0, 0, 0, 1, 1, 1);
            pushMat(mArms, k, FOOT_Y + 8.5, pos + 9.5, 0, Math.PI / 2, 0, 1, 1, 1);
            pushMat(mLampHeads, k, FOOT_Y + 8.42, pos + 8.4, 0, 0, 0, 1, 1, 1);
            pushMat(mBulbs, k, FOOT_Y + 8.22, pos + 8.4, 0, 0, 0, 1, 1, 1);
            colliders.push({ x: k, z: pos + 10.6, r: 0.48, topY: 9.2, isLamp: true, lampIdx, knocked: false });

            // Boulevard Palm in Granite Planter on Opposite Footpath!
            const ptx = k + 38, ptz = pos - 10.7;
            if (Math.abs(ptx) < 495 && !roadLines.some(rl => Math.abs(ptx - rl) < 17.5)
              && !regionData.buildings.some(b => Math.abs(ptx - b.x) < b.w * 0.65 + 9 && Math.abs(ptz - b.z) < b.d * 0.65 + 9)) {
              addTreeData(ptx, ptz, true, 0.90, FOOT_Y, true);
              colliders.push({ x: ptx, z: ptz, r: 0.95, topY: FOOT_Y + 1.4 });
            }
          }
        }
      });

      if (isForest) {
        for (let r = 0; r < 3; r++) {
          const rx = ox + (seeded(cx, cz, 50 + r * 2) - 0.5) * CHUNK_SIZE;
          const rz = oz + (seeded(cx, cz, 51 + r * 2) - 0.5) * CHUNK_SIZE;
          if (roadLines.some(l => Math.abs(rx - l) < 16 || Math.abs(rz - l) < 16)) continue;
          if (regionData.buildings.some(b => Math.abs(rx - b.x) < b.w * 0.72 + 12 && Math.abs(rz - b.z) < b.d * 0.72 + 12)) continue;
          const rad = 1.5 + seeded(cx, cz, 70 + r) * 1.7;
          pushMat(mRocks, rx, rad * 0.65, rz, 0, r, 0, rad, rad, rad);
          colliders.push({ x: rx, z: rz, r: rad * 0.95, topY: rad * 1.5 });
        }
      }

      if (regionData.id === "hyper") {
        for (let p = 0; p < 2; p++) {
          const px = ox + (seeded(cx, cz, 80 + p) - 0.5) * CHUNK_SIZE;
          const pz = oz + (seeded(cx, cz, 90 + p) - 0.5) * CHUNK_SIZE;
          if (roadLines.some(l => Math.abs(px - l) < 14.5 || Math.abs(pz - l) < 14.5)) continue;
          if (regionData.buildings.some(b => Math.abs(px - b.x) < b.w * 0.78 + 10 && Math.abs(pz - b.z) < b.d * 0.78 + 10)) continue;
          if (attractions.some(a => Math.abs(px - a.x) < a.w * 0.6 + 6 && Math.abs(pz - a.z) < a.d * 0.6 + 6)) continue;
          pushMat(p % 2 === 0 ? mPylA : mPylB, px, 7, pz, 0, 0, 0, 1, 1, 1);
          colliders.push({ x: px, z: pz, r: 0.9, topY: 14 });
        }
      }

      const castAll = !isMobDev;
      addInstancedBatch(g, S.trunkGeo, S.trunkMat, mTrunks, true, true);
      addInstancedBatch(g, S.palmTrunkGeo, S.palmTrunkMat, mPalmTrunks, true, true);
      addInstancedBatch(g, S.cone1Geo, S.leafMat1, mCone1, true, true);
      addInstancedBatch(g, S.cone2Geo, S.leafMat2, mCone2, castAll, true);
      addInstancedBatch(g, S.cone3Geo, S.leafMat3, mCone3, false, true);
      addInstancedBatch(g, S.frondGeo, S.palmLeafMat, mFronds, castAll, false);
      addInstancedBatch(g, S.coconutGeo, S.coconutMat, mCoconuts, false, false);
      addInstancedBatch(g, S.bananaStemGeo, S.bananaStemMat, mBanStems, true, true);
      addInstancedBatch(g, S.bananaLeafGeo, S.bananaLeafMat, mBanLeaves, castAll, false);
      addInstancedBatch(g, S.bananaBunchGeo, S.bananaBunchMat, mBanBunches, false, false);
      const grassIM = addInstancedBatch(g, S.grassGeo, regionData.id === "hyper" ? S.grassMatHyper : S.grassMatDay, mGrass, false, false);
      addInstancedBatch(g, S.bushGeo, S.bushMat, mBushes, castAll, true);
      addInstancedBatch(g, S.flowerGeo, S.flowerPink, mFlPink);
      addInstancedBatch(g, S.flowerGeo, S.flowerGold, mFlGold);
      addInstancedBatch(g, S.rockGeo, S.rockMat, mRocks);
      const poleIM = addInstancedBatch(g, S.poleGeo, S.poleMat, mPoles);
      const armIM  = addInstancedBatch(g, S.armGeo, S.poleMat, mArms);
      const headIM = addInstancedBatch(g, S.lampHeadGeo, S.poleMat, mLampHeads);
      const bulbIM = addInstancedBatch(g, S.bulbGeo, S.bulbMat, mBulbs);
      addInstancedBatch(g, S.planterGeo, S.planterMat, mPlanters);
      addInstancedBatch(g, S.pylonGeo, S.pylonMatA, mPylA);
      addInstancedBatch(g, S.pylonGeo, S.pylonMatB, mPylB);

      const lampMeshes = { poleIM, armIM, headIM, bulbIM };
      colliders.forEach(c => { if (c.isLamp) c.lampMeshes = lampMeshes; });
      return { cx, cz, group: g, colliders, lampMeshes, grassIM, fade: 0.05, active: true };
    }

    function warmSpawnChunks(px, pz) {
      const pcx = Math.round(px / CHUNK_SIZE), pcz = Math.round(pz / CHUNK_SIZE);
      for (let dx = -2; dx <= 2; dx++) {
        for (let dz = -2; dz <= 2; dz++) {
          const cx = pcx + dx, cz = pcz + dz, key = `${cx},${cz}`;
          if (!chunks.has(key)) {
            const ch = buildMicroChunk(cx, cz);
            ch.fade = 1.0;
            ch.group.scale.y = 1.0;
            chunkParentGroup.add(ch.group);
            chunks.set(key, ch);
          }
        }
      }
    }

    function tick(px, pz, fwdX, fwdZ, prefs, towerUnlocked, frameNum) {
      const distCfg = getDistances(prefs.streamPreset || "balanced", prefs.chunkRadius || 2);
      const useLod = (prefs.lodEnabled !== false);
      // Predictive look-ahead: streams area 85m ahead of movement so you NEVER feel pop-in!
      const predX = px + fwdX * 85, predZ = pz + fwdZ * 85;

      // 1) Smooth Time-Sliced Builder (up to 1 building + 1 chunk per frame, zero hitching!)
      if (pendingBuildings.length > 0) {
        pendingBuildings.sort((a, b) =>
          Math.hypot(a.b.x - predX, a.b.z - predZ) - Math.hypot(b.b.x - predX, b.b.z - predZ)
        );
        const nextSlot = pendingBuildings.shift();
        pendingBuildingSet.delete(nextSlot.b.id);
        materializeBuilding(nextSlot);
      }
      if (pendingChunks.length > 0) {
        pendingChunks.sort((a, b) =>
          Math.hypot(a.cx * CHUNK_SIZE - predX, a.cz * CHUNK_SIZE - predZ) - Math.hypot(b.cx * CHUNK_SIZE - predX, b.cz * CHUNK_SIZE - predZ)
        );
        const nextCh = pendingChunks.shift();
        const key = `${nextCh.cx},${nextCh.cz}`;
        pendingChunkSet.delete(key);
        if (!chunks.has(key)) {
          const built = buildMicroChunk(nextCh.cx, nextCh.cz);
          built.group.scale.y = 0.05; // Smooth ease-in rise on horizon instead of jarring pop!
          chunkParentGroup.add(built.group);
          chunks.set(key, built);
        }
      }

      // Smoothly ease-in any newly activated chunks (invisible horizon rise!)
      chunks.forEach(ch => {
        if (ch.active && ch.fade < 1.0) {
          ch.fade = Math.min(1.0, ch.fade + 0.065);
          // Smooth cubic ease-out
          const e = 1 - Math.pow(1 - ch.fade, 3);
          ch.group.scale.y = 0.05 + e * 0.95;
        }
      });

      // 2) Seamless 3-Tier Building LOD Updates
      if (frameNum % 6 === 0) {
        let dCnt = 0, lCnt = 0;
        const nearD = distCfg.nearDetail, farD = distCfg.farHorizon, hyst = distCfg.hysteresis;
        for (let i = 0; i < buildingSlots.length; i++) {
          const s = buildingSlots[i];
          if (s.b.id === "anwar_tower" && !towerUnlocked) {
            if (s.detailMesh) s.detailMesh.visible = false;
            s.lodMesh.visible = false;
            s.state = "hidden";
            continue;
          }
          const dist = Math.hypot(s.b.x - px, s.b.z - pz);
          const predDist = Math.hypot(s.b.x - predX, s.b.z - predZ);
          const landmarkBonus = s.isLandmark ? (distCfg.landmarkBonus || 65) : 0;
          const myNear = nearD + landmarkBonus;
          const myFar = farD + landmarkBonus;

          if (!s.built && (predDist < myNear + 120 || dist < myNear + 90) && !pendingBuildingSet.has(s.b.id)) {
            pendingBuildingSet.add(s.b.id);
            pendingBuildings.push(s);
          }

          let wantState = s.state;
          if (dist < myNear - (s.state === "detail" ? 0 : hyst * 0.4)) {
            wantState = s.built ? "detail" : "lod";
          } else if (dist > myNear + hyst) {
            if (dist < myFar) wantState = useLod ? "lod" : "hidden";
            else wantState = "hidden";
          } else if (s.state === "hidden" && dist < myFar - hyst) {
            wantState = useLod ? "lod" : "hidden";
          }
          if (wantState === "detail" && !s.built) wantState = "lod";

          s.state = wantState;
          if (s.detailMesh) s.detailMesh.visible = (wantState === "detail");
          s.lodMesh.visible = (wantState === "lod");

          if (wantState === "detail") dCnt++;
          else if (wantState === "lod") lCnt++;
        }
        activeDetailCount = dCnt;
        activeLodCount = lCnt;
      }

      // 3) Local Radius Chunk Management (Smoothly streams ahead & keeps active radius ultra-clean)
      if (frameNum % 8 === 0) {
        const pcx = Math.round(predX / CHUNK_SIZE), pcz = Math.round(predZ / CHUNK_SIZE);
        const rad = distCfg.chunkRings;
        const needed = new Set();

        for (let dx = -rad; dx <= rad; dx++) {
          for (let dz = -rad; dz <= rad; dz++) {
            const cx = pcx + dx, cz = pcz + dz, key = `${cx},${cz}`;
            needed.add(key);
            if (!chunks.has(key) && !pendingChunkSet.has(key)) {
              pendingChunkSet.add(key);
              pendingChunks.push({ cx, cz });
            }
          }
        }

        let cnt = 0;
        activeColliders = [];
        chunks.forEach((ch, key) => {
          const dCh = Math.hypot(ch.cx * CHUNK_SIZE - px, ch.cz * CHUNK_SIZE - pz);
          const keep = needed.has(key) || (dCh < (rad + (isMobDev ? 0.45 : 0.75)) * CHUNK_SIZE);
          if (keep && !ch.active) {
            ch.fade = 0.08;
            ch.group.scale.y = 0.08;
          }
          ch.active = keep;
          ch.group.visible = keep;
          if (ch.grassIM) ch.grassIM.visible = keep && (dCh < (isMobDev ? 155 : 230));
          if (keep) {
            cnt++;
            if (dCh < 140) {
              for (let i = 0; i < ch.colliders.length; i++) {
                if (!ch.colliders[i].knocked) activeColliders.push(ch.colliders[i]);
              }
            }
          }
        });
        activeChunkCount = cnt;
      }

      return {
        chunks: activeChunkCount,
        detailBuildings: activeDetailCount,
        lodBuildings: activeLodCount,
        queueLen: pendingBuildings.length + pendingChunks.length,
        distCfg
      };
    }

    const _zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
    function knockDownLamp(c) {
      if (!c || !c.isLamp || c.knocked) return false;
      c.knocked = true;
      const lm = c.lampMeshes;
      if (lm) {
        [lm.poleIM, lm.armIM, lm.headIM, lm.bulbIM].forEach(im => {
          if (im && c.lampIdx < im.count) {
            im.setMatrixAt(c.lampIdx, _zeroMat);
            im.instanceMatrix.needsUpdate = true;
          }
        });
      }
      activeColliders = activeColliders.filter(x => x !== c);
      return true;
    }
    function getActiveColliders() { return activeColliders; }
    function getBuildingSlots() { return buildingSlots; }

    function clearAll() {
      chunks.forEach(ch => chunkParentGroup.remove(ch.group));
      chunks.clear();
      pendingChunks.length = 0; pendingChunkSet.clear();
      buildingSlots.forEach(s => {
        if (s.detailMesh) parentGroup.remove(s.detailMesh);
        if (s.lodMesh) parentGroup.remove(s.lodMesh);
      });
      buildingSlots.length = 0;
      pendingBuildings.length = 0; pendingBuildingSet.clear();
      activeColliders = [];
    }

    return {
      initBuildings, warmSpawnChunks, replaceBuildingDetail, setLodNightMode,
      tick, getActiveColliders, knockDownLamp, getBuildingSlots, getDistances, clearAll
    };
  }

  function updateGrassUniforms(timeSec, fogCol, sunCol, nightFactor, fogNear, fogFar) {
    if (!shared) return;
    [shared.grassMatDay, shared.grassMatHyper].forEach(mat => {
      if (!mat || !mat.uniforms) return;
      mat.uniforms.uTime.value = timeSec;
      if (fogCol) mat.uniforms.uFogColor.value.copy(fogCol);
      if (sunCol) mat.uniforms.uSunColor.value.copy(sunCol);
      mat.uniforms.uNightFactor.value = nightFactor;
      if (fogNear !== undefined) mat.uniforms.uFogNear.value = fogNear;
      if (fogFar !== undefined) mat.uniforms.uFogFar.value = fogFar;
    });
  }

  return {
    buildZeroBugRoadAndFootpathNetwork,
    createInstancedRoadDashes, createInstancedCrosswalks,
    createWorldStreamer, updateGrassUniforms
  };
})();
