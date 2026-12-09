
// ============================================================
// ANWAR'S XYROX CITY v23.2 — SOLID 3D COLLISION, EXACT GROUND
// SURFACES (ROADS, FOOTPATHS, PLAZAS), RAMPS & MULTI-FLOOR STAIRS
// ============================================================

window.XyroxPhysics = (function() {

  function resolveCircleAABB(px, pz, r, minX, maxX, minZ, maxZ) {
    const cx = Math.max(minX, Math.min(px, maxX));
    const cz = Math.max(minZ, Math.min(pz, maxZ));
    const dx = px - cx, dz = pz - cz;
    const distSq = dx * dx + dz * dz;
    if (distSq >= r * r) return null;

    if (distSq > 0.00001) {
      const dist = Math.sqrt(distSq);
      const nx = dx / dist, nz = dz / dist;
      const pen = r - dist;
      return { x: px + nx * pen, z: pz + nz * pen, nx, nz };
    }
    const dLeft = Math.abs(px - minX), dRight = Math.abs(maxX - px);
    const dTop = Math.abs(pz - minZ), dBot = Math.abs(maxZ - pz);
    const m = Math.min(dLeft, dRight, dTop, dBot);
    if (m === dLeft)  return { x: minX - r, z: pz, nx: -1, nz: 0 };
    if (m === dRight) return { x: maxX + r, z: pz, nx: 1, nz: 0 };
    if (m === dTop)   return { x: px, z: minZ - r, nx: 0, nz: -1 };
    return { x: px, z: maxZ + r, nx: 0, nz: 1 };
  }

  function resolveCircleCircle(px, pz, r1, ox, oz, r2) {
    const dx = px - ox, dz = pz - oz;
    const minD = r1 + r2;
    const distSq = dx * dx + dz * dz;
    if (distSq >= minD * minD) return null;
    const dist = Math.sqrt(distSq) || 0.001;
    const nx = dx / dist, nz = dz / dist;
    const pen = minD - dist;
    return { x: px + nx * pen, z: pz + nz * pen, nx, nz };
  }

  // Exact Walkable Ground Surface Height (Roads y=0.165, Raised Footpaths y=0.42, Plazas/Campuses/Parks/Zoo/Turf!)
  function getSurfaceY(x, z, surfaces, roadLines) {
    let sy = 0;

    if (roadLines && roadLines.length && Math.abs(x) <= 546 && Math.abs(z) <= 546) {
      let onRoad = false;
      let onFoot = false;
      for (let i = 0; i < roadLines.length; i++) {
        const rl = roadLines[i];
        const dx = Math.abs(x - rl);
        const dz = Math.abs(z - rl);
        if (dx <= 8.05 || dz <= 8.05) { onRoad = true; break; }
        if (dx <= 11.85 || dz <= 11.85) { onFoot = true; }
      }
      if (onRoad) {
        if (0.17 > sy) sy = 0.17;
      } else if (onFoot) {
        if (0.42 > sy) sy = 0.42;
      }
    }

    if (surfaces && surfaces.length) {
      for (let i = 0; i < surfaces.length; i++) {
        const s = surfaces[i];
        if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ) {
          if (s.y > sy) sy = s.y;
        }
      }
    }
    return sy;
  }

  function evaluateRamps(px, py, pz, radius, ramps) {
    let supportY = 0;
    let onRamp = null;
    let rampPitch = 0;
    let hit = false, hitNx = 0, hitNz = 0;
    let nxPos = px, nzPos = pz;

    for (let i = 0; i < ramps.length; i++) {
      const rm = ramps[i];
      const halfW = rm.w / 2, halfD = rm.d / 2;
      const minX = rm.x - halfW, maxX = rm.x + halfW;
      const minZ = rm.z - halfD, maxZ = rm.z + halfD;

      if (nxPos + radius > minX && nxPos - radius < maxX && nzPos + radius > minZ && nzPos - radius < maxZ) {
        const clampedZ = Math.max(minZ, Math.min(maxZ, nzPos));
        const t = Math.max(0, Math.min(1, (maxZ - clampedZ) / rm.d));
        const surfY = t * rm.h;

        if (py >= surfY - 1.35 && nxPos >= minX - 0.3 && nxPos <= maxX + 0.3) {
          if (surfY > supportY) { supportY = surfY; onRamp = rm; rampPitch = Math.atan2(rm.h, rm.d); }
        } else {
          const res = resolveCircleAABB(nxPos, nzPos, radius, minX, maxX, minZ, maxZ);
          if (res) { nxPos = res.x; nzPos = res.z; hit = true; hitNx = res.nx; hitNz = res.nz; }
        }
      }
    }
    return { x: nxPos, z: nzPos, supportY, onRamp, rampPitch, hit, nx: hitNx, nz: hitNz };
  }


  // Exact Mathematical Solver for Driveable Scenic Spiral Ghat Mountains!
  function evaluateSpiralMountains(px, py, pz, radius, spiralMountains) {
    let x = px, z = pz, supportY = 0, onMountainRoad = false, roadPitch = 0;
    let hit = false, hitNx = 0, hitNz = 0;
    if (!spiralMountains || !spiralMountains.length) {
      return { x, z, supportY, onMountainRoad, roadPitch, hit, nx: hitNx, nz: hitNz };
    }

    for (let i = 0; i < spiralMountains.length; i++) {
      const m = spiralMountains[i];
      const dx = x - m.cx, dz = z - m.cz;
      const dist = Math.hypot(dx, dz);
      const maxOuter = m.rStart + m.halfW + 4.5;
      if (dist > maxOuter + radius) continue;

      if (py >= m.summitY - 3.2 && dist <= m.rSummit + 2.2) {
        if (m.summitY > supportY) supportY = m.summitY;
        onMountainRoad = true;
        const ang = Math.atan2(dx, dz);
        let topDiff = ang - m.topExitAng;
        while (topDiff > Math.PI) topDiff -= Math.PI * 2;
        while (topDiff < -Math.PI) topDiff += Math.PI * 2;
        const maxSummitR = m.rSummit - radius - 0.5;
        if (dist > maxSummitR && Math.abs(topDiff) > 0.42) {
          const nx = -dx / (dist || 0.001), nz = -dz / (dist || 0.001);
          x = m.cx + (dx / (dist || 0.001)) * maxSummitR;
          z = m.cz + (dz / (dist || 0.001)) * maxSummitR;
          hit = true; hitNx = nx; hitNz = nz;
        }
        continue;
      }

      if (py < 3.6 && z >= m.cz + m.rStart - m.halfW - 1.0 && z <= m.cz + m.rStart + m.halfW + 2.5 && x >= m.cx - 22 && x <= m.cx + 4) {
        const rampT = Math.max(0, Math.min(1, (x - (m.cx - 18)) / 18));
        const rampY = 0.17 + rampT * (m.baseRoadY - 0.17);
        if (rampY > supportY) supportY = rampY;
        onMountainRoad = true;
        continue;
      }

      const rawAng = Math.atan2(dx, dz);
      const normAng = (rawAng < 0) ? (rawAng + Math.PI * 2) : rawAng;
      let bestT = -1, bestYDiff = 9999, bestRoadY = 0, bestRoadR = 0;

      for (let turn = 0; turn <= Math.ceil(m.turns); turn++) {
        const theta = normAng + turn * Math.PI * 2;
        const t = theta / m.totalAng;
        if (t < -0.02 || t > 1.03) continue;
        const tc = Math.max(0, Math.min(1, t));
        const rRoad = m.rStart + (m.rEnd - m.rStart) * tc;
        const yRoad = m.baseRoadY + (m.summitY - m.baseRoadY) * tc;
        const radialErr = Math.abs(dist - rRoad);
        const yDiff = Math.abs(py - yRoad);
        if (radialErr <= m.halfW + 3.4 && yDiff < 4.2 && yDiff < bestYDiff) {
          bestYDiff = yDiff; bestT = tc; bestRoadY = yRoad; bestRoadR = rRoad;
        }
      }

      if (bestT >= 0) {
        if (bestRoadY > supportY) supportY = bestRoadY;
        onMountainRoad = true;
        roadPitch = Math.atan2(m.summitY - m.baseRoadY, m.totalAng * bestRoadR);
        const rInner = bestRoadR - m.halfW + radius + 0.35;
        const rOuter = bestRoadR + m.halfW - radius - 0.35;
        const safeDist = dist || 0.001;
        if (dist < rInner) {
          const nx = dx / safeDist, nz = dz / safeDist;
          x = m.cx + nx * rInner; z = m.cz + nz * rInner;
          hit = true; hitNx = nx; hitNz = nz;
        } else if (dist > rOuter && bestT > 0.035 && bestT < 0.985) {
          const nx = -dx / safeDist, nz = -dz / safeDist;
          x = m.cx + (dx / safeDist) * rOuter; z = m.cz + (dz / safeDist) * rOuter;
          hit = true; hitNx = nx; hitNz = nz;
        }
      } else {
        const tH = Math.max(0, Math.min(1, py / Math.max(1, m.summitY)));
        const solidR = (m.rStart + m.halfW + 0.6) * (1 - tH * 0.62) + radius;
        if (dist < solidR) {
          const safeDist = dist || 0.001;
          const nx = dx / safeDist, nz = dz / safeDist;
          x = m.cx + nx * solidR; z = m.cz + nz * solidR;
          hit = true; hitNx = nx; hitNz = nz;
        }
      }
    }
    return { x, z, supportY, onMountainRoad, roadPitch, hit, nx: hitNx, nz: hitNz };
  }

  function solveExterior(px, py, pz, radius, aabbs, circles, ramps, surfaces, roadLines, spiralMountains) {
    let x = px, z = pz, onRamp = null, rampPitch = 0, onMountainRoad = false;
    let hit = false, hitNx = 0, hitNz = 0;
    let groundY = getSurfaceY(x, z, surfaces, roadLines);

    if (spiralMountains && spiralMountains.length) {
      const mr = evaluateSpiralMountains(x, py, z, radius, spiralMountains);
      x = mr.x; z = mr.z;
      if (mr.supportY > groundY) groundY = mr.supportY;
      if (mr.onMountainRoad) { onMountainRoad = true; rampPitch = mr.roadPitch; }
      if (mr.hit) { hit = true; hitNx = mr.nx; hitNz = mr.nz; }
    }

    if (ramps && ramps.length) {
      const rr = evaluateRamps(x, py, z, radius, ramps);
      x = rr.x; z = rr.z;
      if (rr.supportY > groundY) { groundY = rr.supportY; onRamp = rr.onRamp; rampPitch = rr.rampPitch; }
      if (rr.hit) { hit = true; hitNx = rr.nx; hitNz = rr.nz; }
    }

    // 4-iteration solid collision solver (zero wall/fence/corner clipping for both Ant-Size & Full-Size!)
    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < aabbs.length; i++) {
        const b = aabbs[i];
        // Only allow standing ON TOP of tall walkable rooftops if player is truly at/above rooftop level!
        if (b.topY && b.walkableTop !== false && b.topY >= 2.2 && py >= b.topY - 0.38) {
          if (x > b.minX - 0.25 && x < b.maxX + 0.25 && z > b.minZ - 0.25 && z < b.maxZ + 0.25) {
            if (b.topY > groundY) groundY = b.topY;
          }
          continue;
        }
        const res = resolveCircleAABB(x, z, radius, b.minX, b.maxX, b.minZ, b.maxZ);
        if (res) { x = res.x; z = res.z; hit = true; hitNx = res.nx; hitNz = res.nz; }
      }
      for (let i = 0; i < circles.length; i++) {
        const c = circles[i];
        if (c.topY && py >= c.topY - 0.25) continue;
        const res = resolveCircleCircle(x, z, radius, c.x, c.z, c.r);
        if (res) { x = res.x; z = res.z; hit = true; hitNx = res.nx; hitNz = res.nz; }
      }
    }

    // Re-sample ground surface after collision push-out so feet always sit cleanly on top!
    const postSurf = getSurfaceY(x, z, surfaces, roadLines);
    if (postSurf > groundY) groundY = postSurf;

    return { x, z, groundY, onRamp, onMountainRoad, rampPitch, hit, nx: hitNx, nz: hitNz };
  }

  // Multi-Floor Interior Solver: Supports Ground Floor (y=0), Walkable 3D Stairs, Upper Floor Rooms, and Solid Furniture/Walls!
  function solveInterior(px, py, pz, radius, halfW, halfD, aabbs, stairs, upperFloors) {
    let x = Math.max(-halfW + radius, Math.min(halfW - radius, px));
    let z = Math.max(-halfD + radius, Math.min(halfD - radius, pz));
    let floorY = 0;

    if (stairs && stairs.length) {
      for (let i = 0; i < stairs.length; i++) {
        const st = stairs[i];
        if (x >= st.minX - 0.2 && x <= st.maxX + 0.2 && z >= Math.min(st.zLow, st.zHigh) - 0.4 && z <= Math.max(st.zLow, st.zHigh) + 0.4) {
          const span = st.zHigh - st.zLow;
          const t = Math.max(0, Math.min(1, (z - st.zLow) / span));
          const stairY = st.yLow + t * (st.yHigh - st.yLow);
          if (py >= stairY - 1.65 && py <= stairY + 2.2) {
            if (stairY > floorY) floorY = stairY;
          }
        }
      }
    }

    if (upperFloors && upperFloors.length) {
      for (let i = 0; i < upperFloors.length; i++) {
        const uf = upperFloors[i];
        if (x >= uf.minX - 0.15 && x <= uf.maxX + 0.15 && z >= uf.minZ - 0.15 && z <= uf.maxZ + 0.15) {
          if (py >= uf.y - 1.35) {
            if (uf.y > floorY) floorY = uf.y;
          }
        }
      }
    }

    // 4-iteration solid interior wall & furniture collision!
    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < aabbs.length; i++) {
        const b = aabbs[i];
        const bMinY = (b.minY !== undefined) ? b.minY : 0;
        const bMaxY = (b.maxY !== undefined) ? b.maxY : 5.2;
        if (py + 2.4 < bMinY || py > bMaxY - 0.25) continue;
        const res = resolveCircleAABB(x, z, radius, b.minX, b.maxX, b.minZ, b.maxZ);
        if (res) { x = res.x; z = res.z; }
      }
      x = Math.max(-halfW + radius, Math.min(halfW - radius, x));
      z = Math.max(-halfD + radius, Math.min(halfD - radius, z));
    }

    return { x, z, floorY };
  }

  return { resolveCircleAABB, resolveCircleCircle, getSurfaceY, evaluateRamps, solveExterior, solveInterior };
})();
