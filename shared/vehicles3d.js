
// ============================================================
// ANWAR'S XYROX CITY v9.0 — BESPOKE SCULPTED 3D VEHICLE FLEET
// 14 Unmistakable Custom 3D Archetypes:
// Bugatti Chiron | Lamborghini Wedge | Ferrari SF90 | Porsche 911 GT3
// Formula 1 Racer | Tesla Cybertruck | Mustang Muscle | Rolls-Royce Phantom
// G-Wagon Brabus | Monster Truck | Superbike | Cruiser Chopper | Scooter
// Executive Heli | Stealth Chopper | VIP Private Jet | F-22 Fighter | 787 Airliner | Superyacht
// ============================================================

window.XyroxVehicles3D = (function() {

  function makeWheelSet(grp, positions, radius, width, wheelMat, rimMat, spokeColor = 0xe2e8f0) {
    // Ultra-detailed wheel: Tire with visible rotation tread ribs + 6-spoke star alloy rim + stationary red Brembo brake caliper & silver rotor!
    const wGeo = new THREE.CylinderGeometry(radius, radius, width, 20); wGeo.rotateZ(Math.PI / 2);
    const innerGeo = new THREE.CylinderGeometry(radius * 0.66, radius * 0.66, width + 0.02, 16); innerGeo.rotateZ(Math.PI / 2);
    const discGeo = new THREE.CylinderGeometry(radius * 0.54, radius * 0.54, width * 0.35, 16); discGeo.rotateZ(Math.PI / 2);
    const capGeo = new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width + 0.07, 10); capGeo.rotateZ(Math.PI / 2);
    const treadGeo = new THREE.BoxGeometry(width * 0.88, radius * 2.025, radius * 0.13);
    const spokeGeo = new THREE.BoxGeometry(width + 0.05, radius * 1.24, Math.max(0.06, radius * 0.14));

    const darkInnerMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45, metalness: 0.7 });
    const discMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.92 });
    const treadMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.88 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.25, metalness: 0.6 });
    const rimS = new THREE.MeshStandardMaterial({ color: spokeColor, metalness: 0.96, roughness: 0.08, envMapIntensity: 1.9 });

    const wheels = [], frontWheels = [];
    positions.forEach(pos => {
      const pivot = new THREE.Group(); pivot.position.set(pos[0], pos[1], pos[2]);
      const spinGroup = new THREE.Group();

      const tire = new THREE.Mesh(wGeo, wheelMat); tire.castShadow = true;
      const innerBarrel = new THREE.Mesh(innerGeo, darkInnerMat);
      const centerCap = new THREE.Mesh(capGeo, rimS);
      spinGroup.add(tire, innerBarrel, centerCap);

      // 3 crisp cross-spokes (= 6-spoke star alloy wheel) -> rotation is unmistakably clear!
      for (let s = 0; s < 3; s++) {
        const spk = new THREE.Mesh(spokeGeo, rimS);
        spk.rotation.x = (s / 3) * Math.PI;
        spinGroup.add(spk);
      }
      // 4 subtle tire tread lugs so the rubber tire visibly rolls!
      for (let t = 0; t < 4; t++) {
        const tr = new THREE.Mesh(treadGeo, treadMat);
        tr.rotation.x = (t / 4) * Math.PI;
        spinGroup.add(tr);
      }

      // Stationary Brake Rotor Disc + Red Brembo Caliper inside the wheel!
      const rotor = new THREE.Mesh(discGeo, discMat);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(width * 0.48, radius * 0.46, radius * 0.34), caliperMat);
      cal.position.set(0, radius * 0.12, -radius * 0.34);

      pivot.add(spinGroup, rotor, cal);
      grp.add(pivot);
      wheels.push(spinGroup);
      if (pos[3]) frontWheels.push(pivot);
    });
    return { wheels, frontWheels };
  }

  function makeHeadlightBeam(width = 6.2, length = 20, color = 0xfef08a) {
    const beam = new THREE.Mesh(
      new THREE.PlaneGeometry(width, length),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.22, length * 0.62); beam.visible = false;
    return beam;
  }

  function makeDualFlames(yPos, zPos, xSpread = 0.62, col = 0x38bdf8) {
    const fMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const makeCone = (xPos) => {
      const g = new THREE.Group();
      const outer = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.85, 8), fMat); outer.rotation.x = -Math.PI / 2;
      const core = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.15, 8), coreMat); core.rotation.x = -Math.PI / 2; core.position.z = 0.25;
      g.add(outer, core);
      g.position.set(xPos, yPos, zPos); g.visible = false;
      return g;
    };
    return [makeCone(-xSpread), makeCone(xSpread)];
  }

  function makeWindowStripTexture() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 64;
    const x = c.getContext("2d");
    x.fillStyle = "#f8fafc"; x.fillRect(0, 0, 512, 64);
    x.fillStyle = "#0284c7"; x.fillRect(0, 44, 512, 10);
    x.fillStyle = "#facc15"; x.fillRect(0, 54, 512, 6);
    for (let wx = 26; wx < 486; wx += 18) {
      x.fillStyle = "#0c4a6e";
      x.fillRect(wx, 14, 10, 16);
      x.fillStyle = "#bae6fd";
      x.fillRect(wx + 2, 16, 6, 6);
    }
    return new THREE.CanvasTexture(c);
  }

  // ---------------- MASSIVE COMMERCIAL PASSENGER AIRLINER (BOEING 787 / A380 STYLE) ----------------
  function createCommercialAirliner() {
    const grp = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.42, roughness: 0.16, envMapIntensity: 1.5 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.55, roughness: 0.22 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.15 });
    const darkGlass = new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.95, roughness: 0.05 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.92, roughness: 0.12 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

    // Sculpted wide-body cylindrical fuselage + painted passenger window bands
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.55, 28, 20), whiteMat);
    fuse.rotation.x = Math.PI / 2; fuse.position.y = 4.9; fuse.castShadow = true;
    const winTex = makeWindowStripTexture();
    const winBandL = new THREE.Mesh(new THREE.PlaneGeometry(25, 1.8), new THREE.MeshBasicMaterial({ map: winTex }));
    winBandL.rotation.y = -Math.PI / 2; winBandL.position.set(-2.68, 5.1, 0);
    const winBandR = new THREE.Mesh(new THREE.PlaneGeometry(25, 1.8), new THREE.MeshBasicMaterial({ map: winTex }));
    winBandR.rotation.y = Math.PI / 2; winBandR.position.set(2.68, 5.1, 0);

    // Aerodynamic tapered nose cone + panoramic cockpit wraparound windows
    const nose = new THREE.Mesh(new THREE.SphereGeometry(2.64, 18, 14), whiteMat);
    nose.scale.set(1, 0.94, 2.15); nose.position.set(0, 4.82, 13.8);
    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.95, 2.6), darkGlass);
    cockpit.position.set(0, 5.85, 15.8); cockpit.rotation.x = 0.2;
    const tailCone = new THREE.Mesh(new THREE.ConeGeometry(2.54, 9.0, 18), whiteMat);
    tailCone.rotation.x = -Math.PI / 2; tailCone.position.set(0, 5.0, -18.4);

    // Swept Main Wings + Upturned Sharklet Winglets!
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.5, 5.8), bellyMat);
    wingL.position.set(-9.2, 4.1, 0.2); wingL.rotation.y = 0.28; wingL.rotation.z = 0.06; wingL.castShadow = true;
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.5, 5.8), bellyMat);
    wingR.position.set(9.2, 4.1, 0.2); wingR.rotation.y = -0.28; wingR.rotation.z = -0.06; wingR.castShadow = true;
    const wTipL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 2.2), blueMat); wTipL.position.set(-17.4, 5.4, -2.0); wTipL.rotation.z = 0.25;
    const wTipR = wTipL.clone(); wTipR.position.x = 17.4; wTipR.rotation.z = -0.25;

    // 4 Huge Under-Wing Turbofan Engine Pods (Chrome Intake Rings + Dark Fan Core!)
    const fans = [];
    [-6.2, -11.4, 6.2, 11.4].forEach((ex, i) => {
      const ez = Math.abs(ex) > 9 ? -0.5 : 1.4;
      const ey = Math.abs(ex) > 9 ? 3.2 : 3.0;
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 0.96, 4.2, 14), whiteMat);
      pod.rotation.x = Math.PI / 2; pod.position.set(ex, ey, ez); pod.castShadow = true;
      const intake = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.14, 8, 16), chrome);
      intake.position.set(ex, ey, ez + 2.1);
      const fanCore = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.2, 10), darkGlass);
      fanCore.rotation.x = Math.PI / 2; fanCore.position.set(ex, ey, ez + 1.85);
      const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 8), chrome);
      spinner.rotation.x = Math.PI / 2; spinner.position.set(ex, ey, ez + 2.08);
      const exhaustGlow = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.78, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
      exhaustGlow.position.set(ex, ey, ez - 2.12);
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 2.8), bellyMat);
      pylon.position.set(ex, ey + 0.85, ez + 0.2);
      grp.add(pod, intake, fanCore, spinner, exhaustGlow, pylon);
      fans.push(fanCore);
    });

    // Tall Swept Tail Fin (Gold & Blue Xyrox Airways Livery) + Horizontal Stabilizers
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0); tailShape.lineTo(6.2, 0); tailShape.lineTo(2.4, 8.2); tailShape.lineTo(-1.0, 8.2); tailShape.closePath();
    const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.55, bevelEnabled: false });
    tailGeo.translate(-3.0, 0, -0.275); tailGeo.rotateY(Math.PI / 2);
    const tailFin = new THREE.Mesh(tailGeo, blueMat); tailFin.position.set(0, 6.6, -14.8);
    const tailStripe = new THREE.Mesh(new THREE.BoxGeometry(0.62, 6.2, 1.1), goldMat);
    tailStripe.position.set(0, 10.2, -14.5); tailStripe.rotation.x = -0.38;
    const hStabL = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.35, 2.6), bellyMat); hStabL.position.set(-3.8, 5.4, -16.8); hStabL.rotation.y = 0.25;
    const hStabR = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.35, 2.6), bellyMat); hStabR.position.set(3.8, 5.4, -16.8); hStabR.rotation.y = -0.25;

    // Tricycle Landing Gear + Wingtip Navigation Strobes (Red Left / Green Right / White Tail!)
    const gStrutN = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.4, 8), chrome); gStrutN.position.set(0, 1.4, 12.2);
    const gWheelN = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.7, 12), tireMat); gWheelN.rotation.z = Math.PI / 2; gWheelN.position.set(0, 0.55, 12.2);
    [-3.2, 3.2].forEach(gx => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8), chrome); st.position.set(gx, 1.6, -0.5);
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.1, 12), tireMat); wh.rotation.z = Math.PI / 2; wh.position.set(gx, 0.7, -0.5);
      grp.add(st, wh);
    });
    // Executive Blue & Gold Fuselage Livery Accent Stripes + Under-Wing Landing Floodlights!
    const livL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 26), blueMat); livL.position.set(-2.64, 4.15, 0);
    const livR = livL.clone(); livR.position.x = 2.64;
    const livG = new THREE.Mesh(new THREE.BoxGeometry(5.32, 0.16, 25), goldMat); livG.position.set(0, 3.82, 0);
    const lndL = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lndL.position.set(-3.8, 3.85, 3.1);
    const lndR = lndL.clone(); lndR.position.x = 3.8;
    const navL = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2222 })); navL.position.set(-17.6, 6.6, -2.0);
    const navR = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22ff55 })); navR.position.set(17.6, 6.6, -2.0);
    const strobeTop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3333 })); strobeTop.position.set(0, 7.65, 2.0);

    grp.add(fuse, winBandL, winBandR, livL, livR, livG, lndL, lndR, nose, cockpit, tailCone, wingL, wingR, wTipL, wTipR, tailFin, tailStripe, hStabL, hStabR, gStrutN, gWheelN, navL, navR, strobeTop);
    grp.userData = { fans, strobeTop };
    return grp;
  }

  // ---------------- ALL 24 SCULPTED 3D PLAYER & TRAFFIC VEHICLES ----------------
  function create3DVehicle(spec, isPolice = false) {
    const grp = new THREE.Group();
    const bodyGroup = new THREE.Group();
    grp.add(bodyGroup);

    const bodyColor = isPolice ? 0x0f172a : (spec.color || 0xef4444);
    const bodyMat = (window._xyroxUseClearcoat && typeof THREE.MeshPhysicalMaterial !== "undefined")
      ? new THREE.MeshPhysicalMaterial({ color: bodyColor, roughness: 0.13, metalness: 0.74, clearcoat: 1.0, clearcoatRoughness: 0.04, reflectivity: 1.0, envMapIntensity: 2.35 })
      : new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.12, metalness: 0.76, envMapIntensity: 2.10 });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3, metalness: 0.65 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x082f49, roughness: 0.03, metalness: 0.96, envMapIntensity: 1.9 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.82 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.08, envMapIntensity: 1.8 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.92, roughness: 0.14 });
    const hlBasic = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const tlBasic = new THREE.MeshBasicMaterial({ color: 0xff1e1e });

    // ==================== 1. HELICOPTERS (LUXURY EXECUTIVE vs STEALTH TACTICAL) ====================
    if (spec.heli) {
      const isStealth = (spec.heliStyle === "stealth");
      const hMat = isStealth ? new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.65 }) : bodyMat;
      const accent = isStealth ? new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.6 }) : goldMat;

      if (isStealth) {
        // Faceted Stealth Tactical Attack Chopper (Apache / Comanche silhouette)
        const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.85, 6.2), hMat); hull.position.set(0, 2.35, 0); hull.castShadow = true;
        const noseCone = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.8, 4), hMat); noseCone.rotation.x = Math.PI / 2; noseCone.rotation.y = Math.PI / 4; noseCone.position.set(0, 2.2, 4.4);
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.15, 3.6), glassMat); canopy.position.set(0, 3.1, 1.3); canopy.rotation.x = 0.12;
        const stubWings = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.32, 1.6), hMat); stubWings.position.set(0, 2.2, 0.3);
        // Twin Rocket Pods under stub wings!
        [-2.8, 2.8].forEach(rx => {
          const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.9, 10), carbonMat); pod.rotation.x = Math.PI / 2; pod.position.set(rx, 1.85, 0.4);
          const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 10), accent); tip.rotation.x = Math.PI / 2; tip.position.set(rx, 1.85, 1.38);
          bodyGroup.add(pod, tip);
        });
        const turret = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 10), carbonMat); turret.position.set(0, 1.45, 4.6);
        const tailBoom = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 6.6), hMat); tailBoom.position.set(0, 2.65, -5.8);
        const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.5, 1.6), hMat); tailFin.position.set(0, 3.6, -8.8); tailFin.rotation.x = -0.25;
        bodyGroup.add(hull, noseCone, canopy, stubWings, turret, tailBoom, tailFin);
      } else {
        // Ultra-Sleek Luxury Executive Helicopter (Airbus H160 / Bell 525 style!)
        const fuse = new THREE.Mesh(new THREE.SphereGeometry(1.75, 18, 14), hMat);
        fuse.scale.set(0.92, 0.82, 2.1); fuse.position.set(0, 2.25, 0.4); fuse.castShadow = true;
        const cabinGlass = new THREE.Mesh(new THREE.SphereGeometry(1.62, 16, 12), glassMat);
        cabinGlass.scale.set(0.90, 0.68, 1.45); cabinGlass.position.set(0, 2.55, 1.55);
        const goldBelt = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.18, 4.6), goldMat); goldBelt.position.set(0, 2.05, 0.2);
        // Twin Top Turbine Engine Cowlings
        [-0.65, 0.65].forEach(tx => {
          const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 2.6, 10), carbonMat); eng.rotation.x = Math.PI / 2; eng.position.set(tx, 3.45, -0.3);
          bodyGroup.add(eng);
        });
        const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.72, 6.2, 10), hMat);
        tailBoom.rotation.x = Math.PI / 2; tailBoom.position.set(0, 2.6, -5.2);
        // Fenestron Shrouded Tail Rotor Ring!
        const shroud = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.22, 8, 16), hMat);
        shroud.rotation.y = Math.PI / 2; shroud.position.set(0, 3.15, -8.4);
        const tailTopFin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.6, 1.2), goldMat); tailTopFin.position.set(0, 4.4, -8.7); tailTopFin.rotation.x = -0.3;
        const hTail = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.7), hMat); hTail.position.set(0, 2.7, -6.5);
        bodyGroup.add(fuse, cabinGlass, goldBelt, tailBoom, shroud, tailTopFin, hTail);
      }

      // Chrome Landing Skids + Cross Struts + Navigation Lights + 4-Blade Main Rotor
      [-1.45, 1.45].forEach(sx => {
        const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 5.2, 8), chromeMat); skid.rotation.x = Math.PI / 2; skid.position.set(sx, 0.22, 0.4);
        const st1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), chromeMat); st1.position.set(sx * 0.85, 0.95, 1.6); st1.rotation.z = sx > 0 ? 0.25 : -0.25;
        const st2 = st1.clone(); st2.position.z = -0.9;
        bodyGroup.add(skid, st1, st2);
      });
      const navL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff2222 })); navL.position.set(-1.7, 2.1, 0.5);
      const navR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: 0x22ff55 })); navR.position.set(1.7, 2.1, 0.5);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.9, 8), chromeMat); mast.position.set(0, 3.85, 0);
      const rotorGrp = new THREE.Group(); rotorGrp.position.set(0, 4.3, 0);
      rotorGrp.add(
        new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 0.36), carbonMat),
        new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 10.8), carbonMat),
        new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 0.03, 24), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.14 }))
      );
      const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 0.22), goldMat); tailRotor.position.set(0.18, 3.15, -8.4);
      bodyGroup.add(navL, navR, mast, rotorGrp, tailRotor);
      grp.userData = { bodyGroup, bodyMat, rotor: rotorGrp, tailRotor };
      return grp;
    }

    // ==================== 2. PRIVATE JETS & SUPERSONIC FIGHTER JET ====================
    if (spec.jet) {
      if (spec.jetStyle === "fighter") {
        // F-22 SUPERSONIC STEALTH FIGHTER JET!
        const fMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.28, metalness: 0.78, envMapIntensity: 1.4 });
        const fuse = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.05, 11.2), fMat); fuse.position.y = 1.9; fuse.castShadow = true;
        const nose = new THREE.Mesh(new THREE.ConeGeometry(1.45, 4.8, 4), fMat); nose.rotation.x = Math.PI / 2; nose.rotation.y = Math.PI / 4; nose.position.set(0, 1.9, 8.0);
        const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.06, transparent: true, opacity: 0.85 }));
        canopy.scale.set(0.85, 0.72, 2.2); canopy.position.set(0, 2.55, 3.6);
        // Swept Delta Wings!
        const wShape = new THREE.Shape();
        wShape.moveTo(0, 2.2); wShape.lineTo(7.4, -3.2); wShape.lineTo(7.4, -4.6); wShape.lineTo(0, -4.2); wShape.lineTo(-7.4, -4.6); wShape.lineTo(-7.4, -3.2); wShape.closePath();
        const wGeo = new THREE.ExtrudeGeometry(wShape, { depth: 0.24, bevelEnabled: false }); wGeo.rotateX(Math.PI / 2);
        const deltaW = new THREE.Mesh(wGeo, fMat); deltaW.position.set(0, 1.95, 0.5); deltaW.castShadow = true;
        // Twin Canted Stealth Vertical Tail Fins
        const finL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.6, 2.4), fMat); finL.position.set(-1.6, 3.1, -4.6); finL.rotation.z = 0.32;
        const finR = finL.clone(); finR.position.x = 1.6; finR.rotation.z = -0.32;
        // Twin Afterburner Nozzles & Blue/Orange Supersonic Flames
        const fls = makeDualFlames(1.9, -7.2, 0.72, 0x38bdf8);
        [-0.72, 0.72].forEach(nx => {
          const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 1.2, 10), carbonMat); noz.rotation.x = Math.PI / 2; noz.position.set(nx, 1.9, -5.8);
          bodyGroup.add(noz);
        });
        bodyGroup.add(fuse, nose, canopy, deltaW, finL, finR, fls[0], fls[1]);
        grp.userData = { bodyGroup, bodyMat: fMat, flames: fls };
        return grp;
      }

      // GULFSTREAM VIP PRIVATE BUSINESS JET!
      const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.08, 12.6, 16), bodyMat); fuse.rotation.x = Math.PI / 2; fuse.position.y = 2.1; fuse.castShadow = true;
      const nose = new THREE.Mesh(new THREE.SphereGeometry(1.18, 14, 12), bodyMat); nose.scale.set(1, 0.9, 2.3); nose.position.set(0, 2.05, 6.4);
      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.65, 2.1), glassMat); cockpit.position.set(0, 2.65, 5.2); cockpit.rotation.x = 0.25;
      const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 11.4), goldMat); goldStripe.position.set(0, 2.0, 0);
      // Swept Business Wings + Upturned Winglets
      const wL = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.24, 2.6), bodyMat); wL.position.set(-4.0, 1.7, -0.4); wL.rotation.y = 0.34;
      const wR = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.24, 2.6), bodyMat); wR.position.set(4.0, 1.7, -0.4); wR.rotation.y = -0.34;
      const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 1.0), goldMat); tipL.position.set(-7.4, 2.2, -1.6); tipL.rotation.z = 0.25;
      const tipR = tipL.clone(); tipR.position.x = 7.4; tipR.rotation.z = -0.25;
      // Twin Rear Fuselage-Mounted Turbofan Engines + High T-Tail!
      [-1.55, 1.55].forEach(ex => {
        const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 2.4, 12), chromeMat); eng.rotation.x = Math.PI / 2; eng.position.set(ex, 2.35, -4.0);
        bodyGroup.add(eng);
      });
      const tailV = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 2.4), goldMat); tailV.position.set(0, 3.6, -5.6); tailV.rotation.x = -0.26;
      const tailH = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.2, 1.3), bodyMat); tailH.position.set(0, 5.1, -6.2);
      const fls = makeDualFlames(2.35, -6.1, 1.55, 0x38bdf8);
      bodyGroup.add(fuse, nose, cockpit, goldStripe, wL, wR, tipL, tipR, tailV, tailH, fls[0], fls[1]);
      grp.userData = { bodyGroup, bodyMat, flames: fls };
      return grp;
    }

    // ==================== 3. TWO-WHEELERS (SUPERBIKE vs CRUISER CHOPPER vs SCOOTER) ====================
    if (spec.bike) {
      const bStyle = spec.bikeStyle || "superbike";
      const beam = makeHeadlightBeam(4.2, 15, 0xfef08a);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.0, 7), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      flame.rotation.x = -Math.PI / 2; flame.position.set(0.42, 0.78, -1.85); flame.visible = false;

      if (bStyle === "cruiser") {
        // HARLEY CHOPPER / ROYAL CLASSIC CRUISER (Long Raked Chrome Forks, Round Headlamp, Teardrop Tank, Dual Chrome Pipes!)
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 1.75), carbonMat); frame.position.set(0, 0.78, -0.1);
        const engineV = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.65, 10), chromeMat); engineV.position.set(0, 0.85, 0.05); engineV.rotation.x = 0.35;
        const tank = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), bodyMat); tank.scale.set(0.88, 0.72, 1.45); tank.position.set(0, 1.24, 0.28); tank.castShadow = true;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.2, 0.95), carbonMat); seat.position.set(0, 1.02, -0.58);
        const rearFend = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 6, 12, Math.PI), bodyMat); rearFend.rotation.y = Math.PI / 2; rearFend.position.set(0, 0.58, -1.25);
        // Long Raked Chrome Front Forks + Wide Ape/Cruiser Bars + Classic Round Chrome Lamp!
        [-0.22, 0.22].forEach(fx => {
          const fk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.45, 8), chromeMat); fk.position.set(fx, 1.05, 1.15); fk.rotation.x = -0.48;
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.85, 8), chromeMat); pipe.rotation.x = Math.PI / 2; pipe.position.set(fx * 1.8, 0.52, -0.65);
          bodyGroup.add(fk, pipe);
        });
        const handle = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.12), chromeMat); handle.position.set(0, 1.64, 0.72);
        const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.28, 12), chromeMat); lampHousing.rotation.x = Math.PI / 2; lampHousing.position.set(0, 1.38, 1.28);
        const lampGlow = new THREE.Mesh(new THREE.CircleGeometry(0.19, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lampGlow.position.set(0, 1.38, 1.43);
        bodyGroup.add(frame, engineV, tank, seat, rearFend, handle, lampHousing, lampGlow, beam, flame);
      } else if (bStyle === "scooter") {
        // MODERN ELECTRIC CITY SCOOTER (Step-Through Flat Deck + Upright Front Shield + Top Box!)
        const deck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 1.4), carbonMat); deck.position.set(0, 0.45, 0.0);
        const apron = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.15, 0.34), bodyMat); apron.position.set(0, 1.02, 0.78); apron.rotation.x = -0.18; apron.castShadow = true;
        const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.68, 1.15), bodyMat); rearBody.position.set(0, 0.88, -0.68); rearBody.castShadow = true;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 1.0), carbonMat); seat.position.set(0, 1.28, -0.62);
        const topBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.48), bodyMat); topBox.position.set(0, 1.45, -1.32);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.16), carbonMat); handle.position.set(0, 1.62, 0.68);
        const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 12), new THREE.MeshBasicMaterial({ color: 0xe0f2fe })); hl.rotation.x = Math.PI / 2; hl.position.set(0, 1.62, 0.82);
        bodyGroup.add(deck, apron, rearBody, seat, topBox, handle, hl, beam, flame);
      } else {
        // MOTOGP SUPERBIKE (Ducati Panigale / Ninja H2R / BMW S1000RR — Aero Fairing + Winglets + Split LED Eyes!)
        const tank = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 1.38), bodyMat); tank.position.set(0, 1.18, 0.18); tank.castShadow = true;
        const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.84, 1.02), bodyMat); fairing.position.set(0, 1.16, 0.92); fairing.rotation.x = 0.34;
        // MotoGP Aero Downforce Winglets!
        const winglets = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.08, 0.34), carbonMat); winglets.position.set(0, 1.14, 1.06);
        const bubbleScreen = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.46, 0.1), glassMat); bubbleScreen.position.set(0, 1.66, 1.08); bubbleScreen.rotation.x = -0.62;
        const bellyPan = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 1.45), carbonMat); bellyPan.position.set(0, 0.56, 0.25);
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 1.05), carbonMat); seat.position.set(0, 1.24, -0.52);
        const sharpTail = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.96), bodyMat); sharpTail.position.set(0, 1.38, -1.2); sharpTail.rotation.x = -0.32;
        const forkL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.18, 6), goldMat); forkL.position.set(-0.24, 0.95, 1.08); forkL.rotation.x = -0.32;
        const forkR = forkL.clone(); forkR.position.x = 0.24;
        const handle = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.09, 0.12), carbonMat); handle.position.set(0, 1.50, 0.82);
        const exPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1.15, 8), chromeMat); exPipe.rotation.x = Math.PI / 2 - 0.24; exPipe.position.set(0.42, 0.72, -0.82);
        // Angry Split LED Eyes!
        const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.1), hlBasic); eyeL.position.set(-0.22, 1.24, 1.44); eyeL.rotation.z = -0.22;
        const eyeR = eyeL.clone(); eyeR.position.x = 0.22; eyeR.rotation.z = 0.22;
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.1), tlBasic); tl.position.set(0, 1.44, -1.66);
        bodyGroup.add(tank, fairing, winglets, bubbleScreen, bellyPan, seat, sharpTail, forkL, forkR, handle, exPipe, eyeL, eyeR, tl, beam, flame);
        if (spec.neon) {
          const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.0), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
          glow.rotation.x = -Math.PI / 2; glow.position.y = 0.15; bodyGroup.add(glow);
        }
      }

      const wRad = bStyle === "scooter" ? 0.36 : 0.52;
      const wZ = bStyle === "cruiser" ? 1.42 : bStyle === "scooter" ? 0.95 : 1.22;
      const { wheels, frontWheels } = makeWheelSet(grp, [[0, wRad, wZ, true], [0, wRad, -wZ * 0.95, false]], wRad, bStyle === "cruiser" ? 0.38 : 0.32, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: [flame], isBike: true };
      return grp;
    }

    // ==================== 4. LUXURY SUPERYACHT ====================
    if (spec.shape === "yacht") {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.4, 9.2), bodyMat); hull.position.y = 0.9; hull.castShadow = true;
      const bow = new THREE.Mesh(new THREE.ConeGeometry(2.65, 3.8, 4), bodyMat); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.position.set(0, 0.95, 6.4);
      const teakDeck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 7.6), new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.6 })); teakDeck.position.set(0, 1.65, 0.6);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.4, 4.6), bodyMat); cabin.position.set(0, 2.35, -0.8);
      const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.72, 3.8), glassMat); bridgeGlass.position.set(0, 2.45, -0.4);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.16, 8, 14, Math.PI), chromeMat); arch.position.set(0, 3.0, -1.8);
      bodyGroup.add(hull, bow, teakDeck, cabin, bridgeGlass, arch);
      grp.userData = { bodyGroup, bodyMat };
      return grp;
    }


    // ==================== 4B. SCULPTED 3D CITY TRANSIT BUS (8-SEAT METRO EXPRESS!) ====================
    if (spec.bus || spec.shape === "bus") {
      const busL = 10.6, busW = 3.05, busH = 2.95;
      const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(busW, 1.15, busL), bodyMat); lowerHull.position.y = 1.15; lowerHull.castShadow = true;
      const upperHull = new THREE.Mesh(new THREE.BoxGeometry(busW - 0.06, 1.75, busL - 0.12), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.35 }));
      upperHull.position.y = 2.58; upperHull.castShadow = true;
      // Continuous panoramic passenger glass windows along both sides + huge driver windshield!
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(busW + 0.04, 1.12, busL - 1.2), glassMat); sideGlass.position.set(0, 2.52, -0.15);
      const frontWind = new THREE.Mesh(new THREE.BoxGeometry(busW - 0.24, 1.55, 0.14), glassMat); frontWind.position.set(0, 2.38, busL / 2 - 0.02);
      // Glowing LED Destination Route Display above windshield!
      const ledC = document.createElement("canvas"); ledC.width = 256; ledC.height = 48;
      const lx = ledC.getContext("2d"); lx.fillStyle = "#09090b"; lx.fillRect(0, 0, 256, 48);
      lx.fillStyle = spec.neon ? "#38bdf8" : "#facc15"; lx.font = "900 22px monospace"; lx.textAlign = "center"; lx.textBaseline = "middle";
      lx.fillText(spec.neon ? "HYPER METRO 01" : "XYROX CITY BUS", 128, 24);
      const ledSign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.44), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(ledC) }));
      ledSign.position.set(0, 3.22, busL / 2 + 0.02);
      // Roof AC Units + Dual Entry Doors (Right side) + Chrome Bumpers
      [-2.2, 1.8].forEach(az => {
        const ac = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.38, 2.1), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 }));
        ac.position.set(0, 3.64, az); bodyGroup.add(ac);
      });
      const doorF = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 1.25), carbonMat); doorF.position.set(busW / 2 + 0.02, 1.75, 3.3);
      const doorM = doorF.clone(); doorM.position.z = -0.8;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(busW + 0.06, 0.22, busL + 0.02), spec.neon ? new THREE.MeshBasicMaterial({ color: 0x38bdf8 }) : goldMat);
      stripe.position.set(0, 1.75, 0);
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.24, 0.14), hlBasic); hlL.position.set(-1.05, 1.05, busL / 2 + 0.04);
      const hlR = hlL.clone(); hlR.position.x = 1.05;
      const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.14), tlBasic); tlL.position.set(-1.12, 1.35, -busL / 2 - 0.04);
      const tlR = tlL.clone(); tlR.position.x = 1.12;
      const beam = makeHeadlightBeam(7.4, 24, 0xfef08a);
      const fls = makeDualFlames(0.6, -busL / 2 - 0.8, 0.85, 0x38bdf8);
      bodyGroup.add(lowerHull, upperHull, sideGlass, frontWind, ledSign, doorF, doorM, stripe, hlL, hlR, tlL, tlR, beam, fls[0], fls[1]);
      if (spec.neon) {
        const under = new THREE.Mesh(new THREE.PlaneGeometry(3.4, busL), new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
        under.rotation.x = -Math.PI / 2; under.position.y = 0.16; bodyGroup.add(under);
      }
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.56, 0.64, 3.35, true], [1.56, 0.64, 3.35, true], [-1.56, 0.64, -3.15, false], [1.56, 0.64, -3.15, false]], 0.64, 0.48, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls, isBus: true };
      return grp;
    }


    // ==================== 4C. SCULPTED 3D CITY YELLOW TAXI CAB (GLOWING ROOF SIGN & CHECKERED STRIPE!) ====================
    if (spec.taxi || spec.shape === "taxi") {
      const taxiMat = (window._xyroxUseClearcoat && typeof THREE.MeshPhysicalMaterial !== "undefined") ? new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.15, metalness: 0.55, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.85 }) : new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.14, metalness: 0.65, envMapIntensity: 1.6 });
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.88, 5.75), taxiMat); chassis.position.y = 0.86; chassis.castShadow = true;
      const hood = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.24, 2.05), taxiMat); hood.position.set(0, 1.32, 1.72);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.86, 2.65), taxiMat); cabin.position.set(0, 1.72, -0.22); cabin.castShadow = true;
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.64, 2.84), glassMat); windshield.position.set(0, 1.72, -0.22);

      // Authentic Black-and-White Checkered Taxi Side Stripes!
      const chkC = document.createElement("canvas"); chkC.width = 256; chkC.height = 32;
      const cx = chkC.getContext("2d");
      for (let i = 0; i < 16; i++) {
        cx.fillStyle = i % 2 === 0 ? "#09090b" : "#ffffff"; cx.fillRect(i * 16, 0, 16, 16);
        cx.fillStyle = i % 2 === 1 ? "#09090b" : "#ffffff"; cx.fillRect(i * 16, 16, 16, 16);
      }
      const chkMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(chkC) });
      const stL = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.26), chkMat); stL.rotation.y = -Math.PI / 2; stL.position.set(-1.385, 0.96, 0);
      const stR = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.26), chkMat); stR.rotation.y = Math.PI / 2; stR.position.set(1.385, 0.96, 0);

      // Glowing Rooftop TAXI Lightbox Sign!
      const signC = document.createElement("canvas"); signC.width = 128; signC.height = 48;
      const sx = signC.getContext("2d"); sx.fillStyle = "#fef08a"; sx.fillRect(0, 0, 128, 48);
      sx.strokeStyle = "#09090b"; sx.lineWidth = 6; sx.strokeRect(3, 3, 122, 42);
      sx.fillStyle = "#09090b"; sx.font = "900 30px sans-serif"; sx.textAlign = "center"; sx.textBaseline = "middle";
      sx.fillText("TAXI", 64, 25);
      const signMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(signC) });
      const roofPod = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.36, 0.44), [carbonMat, carbonMat, carbonMat, carbonMat, signMat, signMat]);
      roofPod.position.set(0, 2.32, 0.1);

      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.42, 0.16), chromeMat); grille.position.set(0, 0.88, 2.9);
      const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.14), hlBasic); hl1.position.set(-0.92, 0.98, 2.9);
      const hl2 = hl1.clone(); hl2.position.x = 0.92;
      const tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.14), tlBasic); tl1.position.set(-0.9, 0.98, -2.9);
      const tl2 = tl1.clone(); tl2.position.x = 0.9;
      const beam = makeHeadlightBeam(6.4, 21, 0xfef08a);
      const fls = makeDualFlames(0.54, -3.7, 0.72, 0x38bdf8);
      bodyGroup.add(chassis, hood, cabin, windshield, stL, stR, roofPod, grille, hl1, hl2, tl1, tl2, beam, fls[0], fls[1]);
      if (spec.neon) {
        const under = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 6.0), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
        under.rotation.x = -Math.PI / 2; under.position.y = 0.16; bodyGroup.add(under);
      }
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.42, 0.54, 1.74, true], [1.42, 0.54, 1.74, true], [-1.42, 0.54, -1.74, false], [1.42, 0.54, -1.74, false]], 0.54, 0.46, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat: taxiMat, wheels, frontWheels, beam, flames: fls, isTaxi: true, roofPod };
      return grp;
    }

    // ==================== 5. FORMULA 1 HYPER RACER (TRUE OPEN-WHEEL F1!) ====================
    if (spec.shape === "f1") {
      const mono = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 4.2), bodyMat); mono.position.set(0, 0.58, -0.2); mono.castShadow = true;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.56, 2.6, 4), bodyMat); nose.rotation.x = Math.PI / 2; nose.rotation.y = Math.PI / 4; nose.position.set(0, 0.52, 3.0);
      // Wide Multi-Plane F1 Front Wing!
      const fWing = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.12, 0.75), carbonMat); fWing.position.set(0, 0.28, 3.75);
      const fEndL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.85), bodyMat); fEndL.position.set(-1.58, 0.42, 3.75);
      const fEndR = fEndL.clone(); fEndR.position.x = 1.58;
      // Sculpted Aero Sidepods + Tall Airbox + Cockpit Halo!
      const podL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.56, 2.5), bodyMat); podL.position.set(-0.92, 0.58, -0.5);
      const podR = podL.clone(); podR.position.x = 0.92;
      const airbox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 2.1), bodyMat); airbox.position.set(0, 1.08, -1.1);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 12, Math.PI), carbonMat); halo.rotation.x = Math.PI / 2; halo.position.set(0, 1.04, 0.45);
      // Towering DRS Rear Wing!
      const rWing = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.14, 0.75), bodyMat); rWing.position.set(0, 1.48, -2.85);
      const rEndL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.15, 0.9), carbonMat); rEndL.position.set(-1.32, 0.98, -2.85);
      const rEndR = rEndL.clone(); rEndR.position.x = 1.32;
      const beam = makeHeadlightBeam(5.2, 18, 0xe0f2fe);
      const fls = makeDualFlames(0.56, -3.5, 0.18, 0xf97316);
      bodyGroup.add(mono, nose, fWing, fEndL, fEndR, podL, podR, airbox, halo, rWing, rEndL, rEndR, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.52, 0.56, 2.1, true], [1.52, 0.56, 2.1, true], [-1.58, 0.62, -1.95, false], [1.58, 0.62, -1.95, false]], 0.58, 0.66, wheelMat, goldMat, 0xfacc15);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 6. TESLA CYBERTRUCK (ANGULAR STAINLESS-STEEL WEDGE!) ====================
    if (spec.shape === "cybertruck") {
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 0.92, roughness: 0.16, envMapIntensity: 1.8 });
      // True Triangular Side-Profile Cybertruck Prism!
      const cShape = new THREE.Shape();
      cShape.moveTo(-3.1, 0.55);  // Rear bumper
      cShape.lineTo(3.0, 0.55);   // Front bumper
      cShape.lineTo(3.0, 1.25);   // Front LED lightbar edge
      cShape.lineTo(0.4, 2.42);   // Sharp triangular roof apex!
      cShape.lineTo(-3.1, 1.62);  // Sloped rear tonneau tailgate
      cShape.closePath();
      const cGeo = new THREE.ExtrudeGeometry(cShape, { depth: 2.75, bevelEnabled: false });
      cGeo.translate(0, 0, -1.375); cGeo.rotateY(-Math.PI / 2);
      const shell = new THREE.Mesh(cGeo, steelMat); shell.castShadow = true;
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(2.79, 0.52, 2.5), glassMat); sideGlass.position.set(0, 1.84, 0.2);
      const frontBar = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.14, 0.14), hlBasic); frontBar.position.set(0, 1.22, 3.04);
      const rearBar = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.14, 0.14), tlBasic); rearBar.position.set(0, 1.56, -3.12);
      const lowerClad = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.34, 6.1), carbonMat); lowerClad.position.set(0, 0.52, -0.05);
      const beam = makeHeadlightBeam(6.8, 22, 0xe0f2fe);
      const fls = makeDualFlames(0.55, -3.7, 0.8, 0x38bdf8);
      bodyGroup.add(shell, sideGlass, frontBar, rearBar, lowerClad, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.46, 0.64, 1.95, true], [1.46, 0.64, 1.95, true], [-1.46, 0.64, -1.95, false], [1.46, 0.64, -1.95, false]], 0.64, 0.52, wheelMat, carbonMat, 0x1e293b);
      grp.userData = { bodyGroup, bodyMat: steelMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 7. BUGATTI CHIRON (HORSESHOE GRILLE + C-LINE CHROME ARCH!) ====================
    if (spec.shape === "bugatti") {
      const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.68, 5.9), bodyMat); lowerBody.position.y = 0.72; lowerBody.castShadow = true;
      const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.58, 2.6), carbonMat); rearDeck.position.set(0, 1.15, -1.45); rearDeck.castShadow = true;
      const aeroNose = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.36, 1.95), bodyMat); aeroNose.position.set(0, 1.12, 1.85); aeroNose.rotation.x = 0.14;
      const frontSplitter = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.14, 0.65), carbonMat); frontSplitter.position.set(0, 0.38, 2.75);
      const horseshoeRim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.08, 8, 16, Math.PI * 1.3), chromeMat); horseshoeRim.position.set(0, 0.72, 2.96); horseshoeRim.rotation.z = -0.45;
      const grilleIn = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.52, 0.12), wheelMat); grilleIn.position.set(0, 0.68, 2.93);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.68, 2.38), glassMat); canopy.position.set(0, 1.54, 0.05);
      const roofSpine = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 3.25), chromeMat); roofSpine.position.set(0, 1.88, -0.5);
      const cArcL = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 8, 16, Math.PI), chromeMat); cArcL.rotation.y = Math.PI / 2; cArcL.rotation.z = Math.PI / 2; cArcL.position.set(-1.45, 1.12, -0.1);
      const cArcR = cArcL.clone(); cArcR.position.x = 1.45;
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 0.12), hlBasic); hlL.position.set(-0.96, 0.94, 2.96);
      const hlR = hlL.clone(); hlR.position.x = 0.96;
      const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.12, 0.14), tlBasic); tailBar.position.set(0, 1.06, -2.97);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.12, 0.64), carbonMat); wing.position.set(0, 1.62, -2.64); wing.rotation.x = 0.14;
      const wStrutL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.25), carbonMat); wStrutL.position.set(-0.7, 1.4, -2.56);
      const wStrutR = wStrutL.clone(); wStrutR.position.x = 0.7;
      const beam = makeHeadlightBeam(6.4, 21, 0xe0f2fe);
      const fls = makeDualFlames(0.56, -3.75, 0.56, 0x38bdf8);
      bodyGroup.add(lowerBody, rearDeck, aeroNose, frontSplitter, horseshoeRim, grilleIn, canopy, roofSpine, cArcL, cArcR, hlL, hlR, tailBar, wing, wStrutL, wStrutR, beam, fls[0], fls[1]);
      if (spec.neon) {
        const under = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 6.2), new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.42, side: THREE.DoubleSide }));
        under.rotation.x = -Math.PI / 2; under.position.y = 0.16; bodyGroup.add(under);
      }
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.45, 0.56, 1.84, true], [1.45, 0.56, 1.84, true], [-1.48, 0.58, -1.78, false], [1.48, 0.58, -1.78, false]], 0.56, 0.52, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 8. LAMBORGHINI AVENTADOR (RAZOR-SHARP ANGULAR WEDGE!) ====================
    if (spec.shape === "lambo") {
      const lShape = new THREE.Shape();
      lShape.moveTo(-2.9, 0.42); lShape.lineTo(2.95, 0.42); lShape.lineTo(2.95, 0.78);
      lShape.lineTo(1.2, 1.24); lShape.lineTo(0.1, 1.62); lShape.lineTo(-1.8, 1.42); lShape.lineTo(-2.9, 1.15); lShape.closePath();
      const lGeo = new THREE.ExtrudeGeometry(lShape, { depth: 2.86, bevelEnabled: false });
      lGeo.translate(0, 0, -1.43); lGeo.rotateY(-Math.PI / 2);
      const wedge = new THREE.Mesh(lGeo, bodyMat); wedge.castShadow = true;
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.48, 2.25), glassMat); canopy.position.set(0, 1.44, 0.08);
      // Angular Side Intakes + Engine Louvers + Huge Carbon GT Wing!
      const ventL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 1.35), carbonMat); ventL.position.set(-1.46, 0.92, -0.8);
      const ventR = ventL.clone(); ventR.position.x = 1.46;
      const louver = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.55), carbonMat); louver.position.set(0, 1.42, -1.5);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.12, 0.62), carbonMat); wing.position.set(0, 1.72, -2.65);
      const wsL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.25), carbonMat); wsL.position.set(-0.85, 1.42, -2.6);
      const wsR = wsL.clone(); wsR.position.x = 0.85;
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.16), hlBasic); hlL.position.set(-0.98, 0.78, 2.94); hlL.rotation.z = -0.18;
      const hlR = hlL.clone(); hlR.position.x = 0.98; hlR.rotation.z = 0.18;
      const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.14, 0.14), tlBasic); tlL.position.set(-0.92, 1.02, -2.92);
      const tlR = tlL.clone(); tlR.position.x = 0.92;
      const beam = makeHeadlightBeam(6.4, 21, 0xe0f2fe);
      const fls = makeDualFlames(0.55, -3.7, 0.35, 0xf97316);
      bodyGroup.add(wedge, canopy, ventL, ventR, louver, wing, wsL, wsR, hlL, hlR, tlL, tlR, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.46, 0.54, 1.82, true], [1.46, 0.54, 1.82, true], [-1.48, 0.56, -1.78, false], [1.48, 0.56, -1.78, false]], 0.54, 0.52, wheelMat, carbonMat, 0xfacc15);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 9. FERRARI SF90 (CURVED SCULPTED FENDERS + QUAD ROUND TAILLIGHTS!) ====================
    if (spec.shape === "ferrari") {
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.64, 5.75), bodyMat); base.position.y = 0.72; base.castShadow = true;
      const fenderFL = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.36, 2.2), bodyMat); fenderFL.position.set(-1.05, 1.08, 1.6);
      const fenderFR = fenderFL.clone(); fenderFR.position.x = 1.05;
      const noseCenter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.24, 1.9), bodyMat); noseCenter.position.set(0, 0.96, 1.85); noseCenter.rotation.x = 0.16;
      const greenhouse = new THREE.Mesh(new THREE.SphereGeometry(1.38, 16, 12), glassMat); greenhouse.scale.set(0.84, 0.54, 1.25); greenhouse.position.set(0, 1.38, -0.05);
      const rearHaunchL = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 2.3), bodyMat); rearHaunchL.position.set(-1.02, 1.14, -1.55);
      const rearHaunchR = rearHaunchL.clone(); rearHaunchR.position.x = 1.02;
      const engGlass = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 1.65), glassMat); engGlass.position.set(0, 1.26, -1.55);
      // Iconic 4 Circular Ferrari Taillights!
      [-1.08, -0.68, 0.68, 1.08].forEach(tx => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12), tlBasic); ring.rotation.x = Math.PI / 2; ring.position.set(tx, 1.04, -2.9);
        bodyGroup.add(ring);
      });
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.16, 0.14), hlBasic); hlL.position.set(-1.04, 1.08, 2.86);
      const hlR = hlL.clone(); hlR.position.x = 1.04;
      const beam = makeHeadlightBeam(6.2, 20, 0xfef08a);
      const fls = makeDualFlames(0.62, -3.65, 0.28, 0xf97316);
      bodyGroup.add(base, fenderFL, fenderFR, noseCenter, greenhouse, rearHaunchL, rearHaunchR, engGlass, hlL, hlR, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.44, 0.54, 1.78, true], [1.44, 0.54, 1.78, true], [-1.46, 0.56, -1.75, false], [1.46, 0.56, -1.75, false]], 0.54, 0.5, wheelMat, goldMat, 0xfacc15);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 10. PORSCHE 911 GT3 RS (ROUND FROG-EYE HEADLIGHTS + SWAN-NECK WING!) ====================
    if (spec.shape === "porsche") {
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.66, 5.45), bodyMat); lower.position.y = 0.72; lower.castShadow = true;
      const fastback = new THREE.Mesh(new THREE.SphereGeometry(1.42, 16, 12), bodyMat); fastback.scale.set(0.82, 0.62, 1.48); fastback.position.set(0, 1.38, -0.35);
      const glassC = new THREE.Mesh(new THREE.SphereGeometry(1.36, 14, 10), glassMat); glassC.scale.set(0.84, 0.56, 1.15); glassC.position.set(0, 1.42, 0.08);
      // Iconic Porsche Round Frog-Eye Headlights!
      [-1.02, 1.02].forEach(hx => {
        const pod = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), bodyMat); pod.scale.set(1, 0.7, 1.4); pod.position.set(hx, 1.06, 2.25);
        const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 12), hlBasic); eye.rotation.x = Math.PI / 2 - 0.35; eye.position.set(hx, 1.08, 2.66);
        bodyGroup.add(pod, eye);
      });
      // Swan-Neck GT3 RS Rear Wing + Continuous Red Tailbar!
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.12, 0.65), carbonMat); wing.position.set(0, 1.92, -2.55);
      const stL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.22), carbonMat); stL.position.set(-0.68, 1.5, -2.42);
      const stR = stL.clone(); stR.position.x = 0.68;
      const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.14, 0.14), tlBasic); tailBar.position.set(0, 1.04, -2.75);
      const beam = makeHeadlightBeam(6.0, 20, 0xe0f2fe);
      const fls = makeDualFlames(0.55, -3.55, 0.26, 0x38bdf8);
      bodyGroup.add(lower, fastback, glassC, wing, stL, stR, tailBar, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.4, 0.54, 1.72, true], [1.4, 0.54, 1.72, true], [-1.42, 0.56, -1.68, false], [1.42, 0.56, -1.68, false]], 0.54, 0.48, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 11. ROLLS-ROYCE PHANTOM (TALL CHROME PANTHEON GRILLE + GOLD ORNAMENT!) ====================
    if (spec.shape === "rolls") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.84, 1.05, 6.4), bodyMat); body.position.y = 0.96; body.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.98, 3.25), bodyMat); cabin.position.set(0, 1.92, -0.58); cabin.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.72, 2.75), glassMat); glass.position.set(0, 1.94, -0.42);
      const coachLine = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.08, 6.2), goldMat); coachLine.position.set(0, 1.24, 0);
      // Iconic Tall Chrome Pantheon Vertical Grille + Spirit of Ecstasy Ornament!
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.06, 0.2), chromeMat); grille.position.set(0, 1.02, 3.24);
      const spirit = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 6), goldMat); spirit.position.set(0, 1.72, 3.16);
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.24, 0.14), hlBasic); hlL.position.set(-1.05, 1.18, 3.22);
      const hlR = hlL.clone(); hlR.position.x = 1.05;
      const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 0.14), tlBasic); tlL.position.set(-1.08, 1.16, -3.22);
      const tlR = tlL.clone(); tlR.position.x = 1.08;
      const beam = makeHeadlightBeam(6.4, 20, 0xfef08a);
      const fls = makeDualFlames(0.54, -3.85, 0.82, 0x38bdf8);
      bodyGroup.add(body, cabin, glass, coachLine, grille, spirit, hlL, hlR, tlL, tlR, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.44, 0.56, 2.02, true], [1.44, 0.56, 2.02, true], [-1.44, 0.56, -2.02, false], [1.44, 0.56, -2.02, false]], 0.56, 0.46, wheelMat, chromeMat, 0xf8fafc);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 12. MERCEDES G-WAGON BRABUS (BOXY LUXURY + REAR SPARE TIRE + ROOF LIGHTBAR!) ====================
    if (spec.shape === "gwagon") {
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.74, 1.08, 5.55), bodyMat); lower.position.y = 1.12; lower.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.24, 3.65), bodyMat); cabin.position.set(0, 2.24, -0.78); cabin.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.92, 3.32), glassMat); glass.position.set(0, 2.24, -0.72);
      const hoodBulge = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 1.55), carbonMat); hoodBulge.position.set(0, 1.72, 1.75);
      // Iconic Rear-Mounted Hard-Shell Spare Tire!
      const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.42, 16), carbonMat); spare.rotation.x = Math.PI / 2; spare.position.set(0, 1.48, -2.96);
      const spareRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 8, 16), chromeMat); spareRing.position.set(0, 1.48, -3.18);
      // Roof LED Lightbar + Circular Headlights!
      const lightBar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.18, 0.25), hlBasic); lightBar.position.set(0, 2.94, 0.98);
      [-0.95, 0.95].forEach(hx => {
        const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12), hlBasic); hl.rotation.x = Math.PI / 2; hl.position.set(hx, 1.22, 2.8);
        bodyGroup.add(hl);
      });
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.62, 0.16), carbonMat); grille.position.set(0, 1.22, 2.8);
      const beam = makeHeadlightBeam(6.6, 22, 0xfef08a);
      const fls = makeDualFlames(0.65, -3.4, 0.95, 0xf97316);
      bodyGroup.add(lower, cabin, glass, hoodBulge, spare, spareRing, lightBar, grille, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.46, 0.62, 1.75, true], [1.46, 0.62, 1.75, true], [-1.46, 0.62, -1.75, false], [1.46, 0.62, -1.75, false]], 0.62, 0.52, wheelMat, chromeMat);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 13. MONSTER TRUCK 4x4 (GIANT WHEELS + ROOF LIGHTS + CHROME STACKS!) ====================
    if (spec.monster || spec.shape === "monster") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.85, 1.15, 5.85), bodyMat); body.position.y = 1.95; body.castShadow = true;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.05, 2.45), bodyMat); cab.position.set(0, 2.95, 0.35); cab.castShadow = true;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.59, 0.72, 2.15), glassMat); glass.position.set(0, 2.95, 0.42);
      const chassisFrame = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 4.6), carbonMat); chassisFrame.position.y = 1.12;
      const rollBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.2), chromeMat); rollBar.position.set(0, 3.65, -0.7);
      [-0.75, -0.25, 0.25, 0.75].forEach(lx => {
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 8), hlBasic); lamp.rotation.x = Math.PI / 2; lamp.position.set(lx, 3.82, -0.7);
        bodyGroup.add(lamp);
      });
      [-1.18, 1.18].forEach(sx => {
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.1, 8), chromeMat); stack.position.set(sx, 3.1, -1.2);
        bodyGroup.add(stack);
      });
      const beam = makeHeadlightBeam(7.2, 24, 0xfef08a);
      const fls = makeDualFlames(1.5, -3.5, 0.9, 0xf97316);
      bodyGroup.add(body, cab, glass, chassisFrame, rollBar, beam, fls[0], fls[1]);
      const { wheels, frontWheels } = makeWheelSet(grp, [[-1.78, 1.02, 1.88, true], [1.78, 1.02, 1.88, true], [-1.78, 1.02, -1.88, false], [1.78, 1.02, -1.88, false]], 1.02, 0.88, wheelMat, goldMat, 0xfacc15);
      grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, flames: fls };
      return grp;
    }

    // ==================== 14. MUSCLE CAR / POLICE INTERCEPTOR / SPORT SEDAN ====================
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.86, 5.75), bodyMat); chassis.position.y = 0.86; chassis.castShadow = true;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.24, 2.1), bodyMat); hood.position.set(0, 1.32, 1.75);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.82, 2.55), isPolice ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }) : bodyMat);
    cabin.position.set(0, 1.70, -0.22); cabin.castShadow = true;
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.62, 2.75), glassMat); windshield.position.set(0, 1.70, -0.22);
    // Supercharger Blower Scoop & Racing Stripes on Mustang GT Muscle!
    if (spec.shape === "muscle" && !isPolice) {
      const blower = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.34, 0.95), chromeMat); blower.position.set(0, 1.54, 1.75);
      const stL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 5.7), chromeMat); stL.position.set(-0.34, 1.33, 0);
      const stR = stL.clone(); stR.position.x = 0.34;
      bodyGroup.add(blower, stL, stR);
    }
    const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.22, 0.14), hlBasic); hl1.position.set(-0.92, 0.96, 2.9);
    const hl2 = hl1.clone(); hl2.position.x = 0.92;
    const tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.14), tlBasic); tl1.position.set(-0.9, 0.96, -2.9);
    const tl2 = tl1.clone(); tl2.position.x = 0.9;
    const beam = makeHeadlightBeam(6.2, 19, 0xfef08a);
    const fls = makeDualFlames(0.54, -3.7, 0.72, 0x38bdf8);
    bodyGroup.add(chassis, hood, cabin, windshield, hl1, hl2, tl1, tl2, beam, fls[0], fls[1]);

    let sirens = null;
    if (isPolice) {
      const rB = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.38), new THREE.MeshBasicMaterial({ color: 0xff0000 })); rB.position.set(-0.44, 2.32, -0.2);
      const bB = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.38), new THREE.MeshBasicMaterial({ color: 0x2563eb })); bB.position.set(0.44, 2.32, -0.2);
      const bullBar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.56, 0.22), carbonMat); bullBar.position.set(0, 0.88, 3.04);
      bodyGroup.add(rB, bB, bullBar); sirens = [rB, bB];
    }

    const { wheels, frontWheels } = makeWheelSet(grp, [[-1.42, 0.54, 1.74, true], [1.42, 0.54, 1.74, true], [-1.42, 0.54, -1.74, false], [1.42, 0.54, -1.74, false]], 0.54, 0.46, wheelMat, chromeMat);
    grp.userData = { bodyGroup, bodyMat, wheels, frontWheels, beam, sirens, flames: fls };
    return grp;
  }

  function attachVehicleGlows(vehGrp, spec) {
    if (!window.XyroxShaders || !window.XyroxShaders.createGlowSprite) return vehGrp;
    // Grounded Dark Ambient-Occlusion Contact Shadow under every ground vehicle -> AAA Realism!
    if (!spec.heli && !spec.jet && spec.shape !== "yacht" && window.XyroxShaders.getContactShadowTexture) {
      const isBikeS = !!spec.bike, isBusS = !!(spec.bus || spec.shape === "bus");
      const sw = isBikeS ? 1.85 : isBusS ? 4.4 : 3.9;
      const sl = isBikeS ? 3.9 : isBusS ? 12.2 : 7.4;
      const shMat = new THREE.MeshBasicMaterial({
        map: window.XyroxShaders.getContactShadowTexture(),
        transparent: true, opacity: 0.82, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
      });
      const shPlane = new THREE.Mesh(new THREE.PlaneGeometry(sw, sl), shMat);
      shPlane.rotation.x = -Math.PI / 2; shPlane.position.y = 0.24;
      vehGrp.add(shPlane);
    }
    const ud = vehGrp.userData || {};
    const bg = ud.bodyGroup;
    if (!bg || spec.heli || spec.jet || spec.shape === "yacht") return vehGrp;
    const isBike = !!spec.bike, isBus = !!(spec.bus || spec.shape === "bus");
    const hlZ = isBike ? 1.48 : isBus ? 5.36 : 2.98;
    const tlZ = isBike ? -1.72 : isBus ? -5.36 : -2.98;
    const hlY = isBike ? 1.28 : isBus ? 1.08 : 0.96;
    const spread = isBike ? 0.0 : isBus ? 1.08 : 0.96;

    const headGlows = [];
    const brakeGlows = [];
    if (isBike) {
      const hg = window.XyroxShaders.createGlowSprite(0xe0f2fe, 2.2, 0.55); hg.position.set(0, hlY, hlZ); bg.add(hg); headGlows.push(hg);
      const tg = window.XyroxShaders.createGlowSprite(0xff2222, 1.6, 0.45); tg.position.set(0, hlY + 0.14, tlZ); bg.add(tg); brakeGlows.push(tg);
    } else {
      [-spread, spread].forEach(sx => {
        const hg = window.XyroxShaders.createGlowSprite(0xe0f2fe, 2.5, 0.50); hg.position.set(sx, hlY, hlZ); bg.add(hg); headGlows.push(hg);
        const tg = window.XyroxShaders.createGlowSprite(0xff2020, 2.1, 0.42); tg.position.set(sx, hlY + 0.06, tlZ); bg.add(tg); brakeGlows.push(tg);
      });
    }
    if (!isBike && !isBus) {
      const exMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.96, roughness: 0.1 });
      const exGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.36, 10); exGeo.rotateX(Math.PI / 2);
      [-0.68, 0.68].forEach(ex => {
        const pipe = new THREE.Mesh(exGeo, exMat); pipe.position.set(ex, 0.44, tlZ - 0.04); bg.add(pipe);
      });

      // === v30.0 GTA REAL DETACHABLE 3D BODY PANELS (Bumper, Bonnet, Doors & Rear Dicky!) ===
      const pMat = ud.bodyMat || new THREE.MeshStandardMaterial({ color: spec.color || 0x38bdf8, roughness: 0.25, metalness: 0.55 });
      const trimDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.4 });
      const chromeTrim = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.88 });
      const isHigh = !!(spec.monster || spec.shape === "gwagon" || spec.shape === "rolls" || spec.shape === "cybertruck");
      const baseH = spec.monster ? 2.15 : isHigh ? 1.02 : 0.88;
      const sideX = spec.monster ? 1.56 : 1.38;

      // Dark scarred engine bay hidden right beneath the detachable bonnet!
      const engBay = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.34, 1.32), trimDark);
      engBay.position.set(0, baseH + 0.14, 1.72);
      engBay.visible = false;
      bg.add(engBay);

      const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.28, 0.26), trimDark);
      bumperF.position.set(0, baseH - 0.34, hlZ + 0.04);
      const bonnet = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.12, 1.72), pMat);
      bonnet.position.set(0, baseH + 0.42, 1.74);
      // Front-hinged 3D Doors (pivot at z = +0.86 so doorL swings outward +Y and doorR swings outward -Y!)
      const doorL = new THREE.Group();
      const dLP = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 1.62), pMat); dLP.position.set(0, 0, -0.81);
      const dLH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.24), chromeTrim); dLH.position.set(-0.04, 0.14, -1.06);
      doorL.add(dLP, dLH); doorL.position.set(-sideX, baseH + 0.04, 0.86);
      const doorR = new THREE.Group();
      const dRP = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 1.62), pMat); dRP.position.set(0, 0, -0.81);
      const dRH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.24), chromeTrim); dRH.position.set(0.04, 0.14, -1.06);
      doorR.add(dRP, dRH); doorR.position.set(sideX, baseH + 0.04, 0.86);
      const dicky = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.14, 1.18), pMat);
      dicky.position.set(0, baseH + 0.42, tlZ + 0.72);

      // v35.0 Sleek Aero Wing Side Mirrors + Crisp LED DRL Bar & Rear Tail Lightbar on EVERY Car!
      [-1, 1].forEach(side => {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.24), pMat);
        mir.position.set(side * (sideX + 0.14), baseH + 0.56, 0.88);
        bg.add(mir);
      });
      const drlBar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.06, 0.08), new THREE.MeshBasicMaterial({ color: spec.neon ? 0x38bdf8 : 0xe0f2fe }));
      drlBar.position.set(0, hlY - 0.12, hlZ + 0.02);
      const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      tailBar.position.set(0, hlY + 0.04, tlZ - 0.02);
      bg.add(drlBar, tailBar, bumperF, bonnet, doorL, doorR, dicky);
      ud.exposedEngineBay = engBay;
      ud.doorL = doorL;
      ud.doorR = doorR;
      ud.detachableParts = [
        { id: "bumperF", label: "Front Bumper", mesh: bumperF, detached: false, threshold: 76 },
        { id: "bonnet",  label: "Hood / Bonnet", mesh: bonnet, detached: false, threshold: 64, revealEngine: true },
        { id: "doorL",   label: "Left Door", mesh: doorL, detached: false, threshold: 54 },
        { id: "doorR",   label: "Right Door", mesh: doorR, detached: false, threshold: 46 },
        { id: "dicky",   label: "Rear Dicky / Trunk", mesh: dicky, detached: false, threshold: 38 }
      ];
    }
    ud.headGlows = headGlows;
    ud.brakeGlows = brakeGlows;
    return vehGrp;
  }

  function create3DVehicleEnhanced(spec, isPolice = false) {
    return attachVehicleGlows(create3DVehicle(spec, isPolice), spec);
  }

  return { create3DVehicle: create3DVehicleEnhanced, createCommercialAirliner };
})();
