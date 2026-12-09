// ============================================================
// ANWAR'S XYROX CITY & SPACE CENTER v20.0
// COMPLETE MULTIPLAYER CO-OP ORCHESTRATOR
// - Real-Time Room Squad HUD, Copy Code & 1-Tap Summon All
// - Group Airport Tickets (N Players) & Synced All-Together Flight
// - Group Space Mission Tickets (N Astronauts) & Synced Rocket Launch
// - Synced Stage Split, Shared Spaceship Cabin, Co-Op EVA Tether Spacewalk
// - Synced Moon Landing, Co-Op Moon Return, Synced Elevators, Bus & Football!
// ============================================================

window.XyroxMP = (function() {

  let ctx = null;
  let _lastSquadHtml = "";
  let _lastLobbyHtml = "";

  function init(engineCtx) {
    ctx = engineCtx;
    window.XyroxSync.onMPEvent(handleMPEvent);
  }

  function getSquad() {
    if (!ctx) return [];
    return window.XyroxSync.getActiveRoomPlayers(ctx.G.player.name);
  }

  function isMultiplayerActive() {
    return getSquad().length >= 2 || !!window.XyroxSync.roomCode;
  }

  function getCrewSnapshot() {
    const squad = getSquad();
    return squad.map(p => ({
      name: p.name,
      isVIP: !!p.isVIP,
      gender: p.gender || "male",
      outfitColor: p.outfitColor || "#38bdf8",
      custom: p.custom || null,
      glasses: p.glasses || "classic",
      animalForm: p.animalForm || "",
      spaceSuit: !!p.spaceSuit
    }));
  }

  function getMySpaceInteriorTag() {
    if (!ctx) return "";
    const G = ctx.G;
    if (G.space && G.space.active && G.space.phase === "orbit") {
      return G.space.viewMode === "eva" ? "__SPACE_EVA__" : "__SPACE_CABIN__";
    }
    return (G.inInterior && G.currentBuilding) ? G.currentBuilding.id : "";
  }

  // ---------------- 1. ZERO-THRASH LIVE SQUAD HUD (DIFF-CACHED + PING + INVITE LINK!) ----------------
  function updateSquadHud() {
    if (!ctx) return;
    const G = ctx.G;
    const hud = document.getElementById("mpSquadHud");
    if (!hud) return;

    const squad = getSquad();
    const rc = window.XyroxSync.roomCode;
    const show = G.started && !G.flight.active && (squad.length >= 2 || !!rc);
    if (!show) {
      if (hud.style.display !== "none") { hud.style.display = "none"; _lastSquadHtml = ""; }
      return;
    }

    if (hud.style.display !== "flex") hud.style.display = "flex";
    const q = window.XyroxSync.getConnectionQuality ? window.XyroxSync.getConnectionQuality() : { label: "LIVE", color: "#4ade80", ms: 0 };
    const roomTxt = rc ? `ROOM: ${rc}` : `LOCAL MP (${squad.length})`;
    const roleTag = rc ? (window.XyroxSync.isHost ? "HOST" : "JOINED") : "LOCAL";
    const pingPill = q.ms > 0 ? `<span class="sq-ping" style="color:${q.color};">${q.ms}ms</span>` : `<span class="sq-ping" style="color:${q.color};">${roleTag}</span>`;

    const listHtml = squad.map(p => {
      const isMe = (p.name === G.player.name);
      let loc = (p.region || "xyrox").toUpperCase();
      if (p.inInteriorId === "__SPACE_CABIN__") loc = "SPACESHIP";
      else if (p.inInteriorId === "__SPACE_EVA__") loc = "EVA WALK";
      else if (p.inInteriorId) loc = p.inInteriorId.split("_").join(" ").slice(0, 12).toUpperCase();
      else if (p.inCarName) loc = p.tinyCar ? "ANT CAR" : "IN CAR";
      else if (p.animalForm) loc = p.animalForm.replace("_", " ").toUpperCase().slice(0, 10);
      const safeN = String(p.name || "").split("'").join("");
      const oc = isMe ? "" : ("spawnNearFriend('" + safeN + "')");
      return `<div class="sq-member ${isMe ? 'me' : ''}" onclick="${oc}" title="${isMe ? 'You' : 'Tap to warp to ' + safeN}">
        <span class="sq-dot"></span>
        <span class="sq-name">${p.name}</span>
        <span class="sq-loc">${loc}</span>
      </div>`;
    }).join("");

    const nextHtml = `
      <div class="sq-head">
        <span class="sq-room" onclick="XyroxMP.copyRoomCode()" title="Tap to copy Room Code">${roomTxt}</span>
        ${pingPill}
        <span class="sq-cnt">${squad.length}</span>
      </div>
      <div class="sq-list">${listHtml}</div>
      <div class="sq-actions">
        <button class="sq-btn gold" onclick="XyroxMP.summonSquadToMe()" title="Bring all friends right next to you">SUMMON</button>
        <button class="sq-btn cyan" onclick="XyroxMP.openQuickChat()" title="Send floating 3D chat message">CHAT</button>
        ${rc ? `<button class="sq-btn" onclick="XyroxMP.copyInviteLink()" title="Copy 1-Tap GitHub Invite Link">INVITE</button>` : `<button class="sq-btn" onclick="XyroxMP.sendWaveEmote()" title="Wave & Dance">WAVE</button>`}
      </div>`;

    if (nextHtml !== _lastSquadHtml) {
      _lastSquadHtml = nextHtml;
      hud.innerHTML = nextHtml;
    }
  }

  function updateLobbyBanner() {
    if (!ctx) return;
    const G = ctx.G;
    const banner = document.getElementById("mpLobbyBanner");
    if (!banner) return;

    const st = window.XyroxSync.getState();
    const sess = st.mpSessions || {};
    const squad = getSquad();
    const me = G.player.name;

    if (G.flight.active || (G.space.active && G.space.phase !== "idle") || squad.length < 2) {
      banner.style.display = "none";
      return;
    }

    let mode = null, lobby = null, title = "", sub = "";
    if (sess.flight && sess.flight.active && sess.flight.boarded && sess.flight.boarded.length > 0) {
      mode = "flight"; lobby = sess.flight;
      title = `AIRPORT GATE A1 — GROUP FLIGHT TO ${(lobby.destRegion || "hyper").toUpperCase()}`;
      sub = `Boarded: ${lobby.boarded.length} / ${squad.length} Friends (Starts automatically when all ${squad.length} board!)`;
    } else if (sess.space && sess.space.active && sess.space.boarded && sess.space.boarded.length > 0) {
      mode = "space"; lobby = sess.space;
      title = `XYROX-1 MOON ROCKET — CREW BOARDING`;
      sub = `Astronauts Ready: ${lobby.boarded.length} / ${squad.length} (Launches together when all ${squad.length} board!)`;
    } else if (sess.moonReturn && sess.moonReturn.active && sess.moonReturn.boarded && sess.moonReturn.boarded.length > 0) {
      mode = "moonReturn"; lobby = sess.moonReturn;
      title = `MOON RETURN SPACESHIP — EARTH LAUNCH`;
      sub = `Crew Aboard: ${lobby.boarded.length} / ${squad.length} (Returns to Space Center when all ${squad.length} board!)`;
    }

    if (!mode || !lobby) { if (banner.style.display !== "none") { banner.style.display = "none"; _lastLobbyHtml = ""; } return; }

    const amBoarded = lobby.boarded.includes(me);
    const chips = squad.map(p => {
      const ok = lobby.boarded.includes(p.name);
      return `<span class="lb-chip ${ok ? 'ok' : 'wait'}">${ok ? '&#10003;' : '&#8987;'} ${p.name}</span>`;
    }).join("");

    if (banner.style.display !== "flex") banner.style.display = "flex";
    const nextLbHtml = `
      <div class="lb-title">${title}</div>
      <div class="lb-sub">${sub}</div>
      <div class="lb-chips">${chips}</div>
      <div class="lb-btns">
        <button class="sp-btn cyan" onclick="XyroxMP.summonSquadToMe()">SUMMON FRIENDS HERE</button>
        ${!amBoarded ? `<button class="sp-btn green" onclick="XyroxMP.quickJoinLobby('${mode}')">JOIN &amp; BOARD NOW</button>` : `<button class="sp-btn" style="background:#334155;color:#fff;" onclick="XyroxMP.leaveLobby('${mode}')">LEAVE QUEUE</button>`}
        <button class="sp-btn gold" onclick="XyroxMP.forceLaunchLobby('${mode}')">LAUNCH NOW (${lobby.boarded.length}/${squad.length})</button>
      </div>`;
    if (nextLbHtml !== _lastLobbyHtml) {
      _lastLobbyHtml = nextLbHtml;
      banner.innerHTML = nextLbHtml;
    }
  }

  function copyRoomCode() {
    const rc = window.XyroxSync.roomCode;
    if (!rc) { ctx && ctx.toast("Host a PeerJS Room in MULTI to get a shareable online code!"); return; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(rc);
    } catch (e) {}
    ctx && ctx.toast(`Room Code Copied: ${rc} — Share with your friends!`);
  }

  function copyInviteLink() {
    const link = window.XyroxSync.getShareableInviteLink ? window.XyroxSync.getShareableInviteLink() : "";
    if (!link) { ctx && ctx.toast("Host a Room in MULTI first to get a 1-Tap Invite Link!"); return; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).catch(() => {});
      } else {
        const ta = document.createElement("textarea"); ta.value = link; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
    } catch (e) {}
    ctx && ctx.toast("Invite Link Copied! Send it to friends — they auto-join your Room!");
  }

  function shareInviteNative() {
    const rc = window.XyroxSync.roomCode;
    const link = window.XyroxSync.getShareableInviteLink ? window.XyroxSync.getShareableInviteLink() : "";
    if (!rc || !link) { ctx && ctx.toast("Tap HOST ROOM first to generate your Invite Link!"); return; }
    if (navigator.share) {
      navigator.share({
        title: "Join my Anwar's Xyrox City 3D Room!",
        text: "Join my Xyrox City 3D Multiplayer Room (" + rc + ")! Tap this link to spawn right next to me:",
        url: link
      }).catch(() => copyInviteLink());
    } else {
      copyInviteLink();
    }
  }

  function triggerPartyFireworks() {
    if (!ctx) return;
    if (typeof window.launchFireworks === "function") window.launchFireworks();
    window.XyroxSync.sendMPEvent("MP_FIREWORKS", { from: ctx.G.player.name, x: ctx.G.player.x, z: ctx.G.player.z });
  }

  function summonSquadToMe() {
    if (!ctx) return;
    const G = ctx.G;
    const payload = {
      hostName: G.player.name,
      region: G.regionId,
      inInteriorId: getMySpaceInteriorTag(),
      x: Number(G.player.x.toFixed(2)),
      y: Number(G.player.y.toFixed(2)),
      z: Number(G.player.z.toFixed(2))
    };
    window.XyroxSync.sendMPEvent("SUMMON_SQUAD", payload);
    ctx.playSFX("scan_ok");
    ctx.toast("Summoned all friends in your room right next to you!");
  }

  function openQuickChat() {
    if (!ctx) return;
    const presets = ["Follow me!", "Come to Airport!", "Come to Space Center!", "Ready to Launch!", "Hop in my car!", "Wait for me!"];
    const pBtns = presets.map(t => `<button class="btn-secondary" style="font-size:10.5px;padding:5px 9px;" onclick="XyroxMP.sendQuickChatMsg('${t}')">${t}</button>`).join("");
    ctx.openModal("SQUAD QUICK CHAT", `
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${pBtns}</div>
      <div style="display:flex;gap:6px;">
        <input id="mpQuickChatInp" placeholder="Type message to squad..." style="flex:1;padding:8px;border-radius:8px;background:#0b1120;color:#fff;border:1px solid #334155;">
        <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="const v=document.getElementById('mpQuickChatInp').value;if(v.trim())XyroxMP.sendQuickChatMsg(v);">SEND</button>
      </div>`);
  }

  function sendQuickChatMsg(msg) {
    if (!ctx || !msg || !msg.trim()) return;
    window.XyroxSync.sendChat(ctx.G.player.name, msg.trim());
    ctx.showLocalChatBubble(msg.trim());
    ctx.closeModal();
    ctx.toast(`You: "${msg.trim()}"`);
  }

  function sendWaveEmote() {
    if (!ctx) return;
    ctx.triggerDance();
    window.XyroxSync.sendChat(ctx.G.player.name, "Hey Squad! Follow me!");
    ctx.showLocalChatBubble("Hey Squad!");
    window.XyroxSync.sendMPEvent("EMOTE_WAVE", { sender: ctx.G.player.name });
  }

  // ---------------- 2. MULTIPLAYER GROUP AIRPORT TICKETS & SYNCHRONIZED FLIGHT ----------------
  function openAirportCheckIn() {
    if (!ctx) return;
    const G = ctx.G;
    const reg = ctx.getRegion();
    const squad = getSquad();
    const N = squad.length;
    const singlePrice = G.player.isVIP ? 0 : reg.ticketPrice;
    const groupPrice = G.player.isVIP ? 0 : reg.ticketPrice * N;
    const st = window.XyroxSync.getState();
    const holders = (st.mpSessions && st.mpSessions.flight && st.mpSessions.flight.ticketHolders) || [];
    const hasMyTicket = G.airportState.hasTicket || holders.includes(G.player.name);

    if (N <= 1) {
      ctx.openModal(`CHECK-IN COUNTER — FLIGHT TO ${reg.destName}`, `
        <div class="item-card">
          <div><h4>Boarding Pass: ${reg.name} &rarr; ${reg.destName}</h4><p>International Commercial Airliner &bull; Gate A1</p></div>
          <button class="btn-primary" style="width:auto;padding:8px 14px;" onclick="buyFlightTicket(${singlePrice})">${G.player.isVIP ? 'VIP FREE PASS' : 'BUY $' + singlePrice}</button>
        </div>`);
      return;
    }

    const squadNames = squad.map(p => p.name).join(", ");
    ctx.openModal(`MULTIPLAYER CHECK-IN (${N} FRIENDS) -> ${reg.destName}`, `
      <div class="item-card" style="border-color:#38bdf8;background:rgba(8,47,73,0.48);">
        <div>
          <h4 style="color:#38bdf8;">BUY ${N} MULTIPLAYER GROUP TICKETS (ALL FRIENDS FLY TOGETHER!)</h4>
          <p>Issues Boarding Passes for ALL <b>${N} Room Players</b>: ${squadNames}</p>
          <p style="color:#fef08a;margin-top:3px;font-weight:700;">After buying, all ${N} friends board Gate A1 together to launch the plane!</p>
        </div>
        <button class="btn-primary cyan" style="width:auto;padding:9px 14px;flex-shrink:0;" onclick="XyroxMP.buyGroupFlightTickets(${groupPrice})">${groupPrice === 0 ? `ISSUE ${N} FREE` : `BUY ${N} ($${groupPrice.toLocaleString()})`}</button>
      </div>
      <div class="item-card">
        <div><h4>Single Individual Ticket (${hasMyTicket ? 'ALREADY HAVE TICKET' : 'Just for You'})</h4><p>${reg.name} &rarr; ${reg.destName}</p></div>
        <button class="btn-secondary" onclick="buyFlightTicket(${singlePrice})">${singlePrice === 0 ? 'FREE' : '$' + singlePrice}</button>
      </div>
      <button class="btn-secondary" style="width:100%;margin-top:4px;" onclick="closeModal();XyroxMP.summonSquadToMe();">SUMMON ALL ${N} FRIENDS TO AIRPORT COUNTER</button>`);
  }

  function buyGroupFlightTickets(totalPrice) {
    if (!ctx) return;
    const G = ctx.G;
    const reg = ctx.getRegion();
    const squad = getSquad();
    if (totalPrice > 0 && G.player.money < totalPrice && !G.player.isVIP) {
      return ctx.toast(`Need $${totalPrice.toLocaleString()} for ${squad.length} group tickets!`);
    }
    if (totalPrice > 0 && !G.player.isVIP) G.player.money -= totalPrice;

    const names = squad.map(p => p.name);
    G.airportState.hasTicket = true;
    window.XyroxSync.updateState(st => {
      st.mpSessions.flight = {
        active: true,
        region: G.regionId,
        destRegion: reg.destRegion,
        ticketHolders: names,
        boarded: [],
        host: G.player.name,
        ts: Date.now()
      };
    });
    window.XyroxSync.sendMPEvent("FLIGHT_GROUP_TICKETS", {
      buyer: G.player.name,
      count: names.length,
      destName: reg.destName,
      destRegion: reg.destRegion,
      ticketHolders: names
    });
    ctx.playSFX("cash");
    ctx.updateHUD();
    ctx.closeModal();
    ctx.toast(`ISSUED ${names.length} GROUP FLIGHT TICKETS! All ${names.length} friends clear Security & meet at Gate A1!`);
  }

  function handleAirportGateBoard() {
    if (!ctx) return;
    const G = ctx.G;
    const st = window.XyroxSync.getState();
    const fl = st.mpSessions.flight || {};
    const hasTkt = G.airportState.hasTicket || (fl.ticketHolders || []).includes(G.player.name);
    if (!hasTkt) return ctx.toast("Buy Flight Ticket(s) at Check-In Desk #1 first!");
    if (!G.airportState.securityCleared) return ctx.toast("Walk through the Security Scanner Checkpoint #2 first!");

    const squad = getSquad();
    const dest = ctx.getRegion().destRegion;
    if (squad.length <= 1) {
      ctx.startFlightCutscene(dest, getCrewSnapshot());
      return;
    }

    // Multiplayer Group Boarding Queue: Wait until ALL N squad members board Gate A1!
    let boardedList = [];
    window.XyroxSync.updateState(s => {
      const f = s.mpSessions.flight;
      f.active = true;
      f.region = G.regionId;
      f.destRegion = dest;
      f.boarded = Array.isArray(f.boarded) ? f.boarded : [];
      if (!f.boarded.includes(G.player.name)) f.boarded.push(G.player.name);
      f.ts = Date.now();
      boardedList = f.boarded.slice();
    });

    ctx.playSFX("scan_ok");
    updateLobbyBanner();

    const allReady = squad.every(p => boardedList.includes(p.name));
    if (allReady) {
      launchGroupFlightNow(dest);
    } else {
      window.XyroxSync.sendMPEvent("FLIGHT_BOARD_PING", {
        player: G.player.name,
        boarded: boardedList.length,
        total: squad.length,
        destName: ctx.getRegion().destName
      });
      ctx.toast(`BOARDED GATE A1 (${boardedList.length}/${squad.length})! Waiting for remaining friends to board...`);
    }
  }

  function launchGroupFlightNow(destRegion) {
    const crew = getCrewSnapshot();
    window.XyroxSync.updateState(s => {
      s.mpSessions.flight.active = false;
      s.mpSessions.flight.boarded = [];
      s.mpSessions.flight.ticketHolders = [];
      s.mpSessions.flight.ts = Date.now();
    });
    window.XyroxSync.sendMPEvent("FLIGHT_LAUNCH_ALL", { destRegion, crew });
    updateLobbyBanner();
    ctx.startFlightCutscene(destRegion, crew);
  }

  // ---------------- 3. MULTIPLAYER GROUP SPACE CENTER TICKETS & SYNCHRONIZED ROCKET / MOON ----------------
  function openSpaceCheckIn() {
    if (!ctx) return;
    const G = ctx.G;
    const squad = getSquad();
    const N = squad.length;

    if (N <= 1) {
      ctx.openModal("XYROX SPACE CENTER — PRE-FLIGHT CHECK-IN", `
        <div class="item-card" style="border-color:#38bdf8;background:rgba(8,47,73,0.45);">
          <div>
            <h4 style="color:#38bdf8;">MISSION CONTROL: XYROX-1 LUNAR MISSION</h4>
            <p>Pass biometric health &amp; security clearance before boarding the giant XYROX-1 Moon Rocket!</p>
          </div>
          <button class="btn-primary cyan" style="width:auto;padding:8px 14px;" onclick="completeSpaceCheckIn()">RUN CHECK-IN</button>
        </div>
        <div class="item-card">
          <div><h4>Moon Mission Itinerary</h4><p>1. Wear Space Suit &rarr; 2. Walk Gantry &amp; Launch &rarr; 3. Split Booster &amp; EVA Tether Spacewalk &rarr; 4. Land on Moon &rarr; 5. Return to Earth!</p></div>
        </div>`);
      return;
    }

    const passCost = G.player.isVIP ? 0 : 1000 * N;
    const namesStr = squad.map(p => p.name).join(", ");
    ctx.openModal(`XYROX SPACE CENTER — MULTIPLAYER CREW (${N} ASTRONAUTS)`, `
      <div class="item-card" style="border-color:#38bdf8;background:rgba(8,47,73,0.48);">
        <div>
          <h4 style="color:#38bdf8;">GROUP SPACE MISSION PASS (${N} ASTRONAUTS)</h4>
          <p>Clears ALL <b>${N} Friends</b> (${namesStr}) for the XYROX-1 Rocket Launch, Shared Spaceship Cabin, EVA Spacewalk &amp; Moon Landing!</p>
          <p style="color:#fef08a;margin-top:4px;font-weight:700;">All ${N} friends equip Space Suits &amp; board the Rocket together to trigger launch!</p>
        </div>
        <button class="btn-primary cyan" style="width:auto;padding:9px 14px;flex-shrink:0;" onclick="XyroxMP.buyGroupSpacePasses(${passCost})">${passCost === 0 ? `CLEAR ALL ${N}` : `BUY ${N} ($${passCost.toLocaleString()})`}</button>
      </div>
      <button class="btn-secondary" style="width:100%;margin-top:6px;" onclick="closeModal();XyroxMP.summonSquadToMe();">SUMMON ALL ${N} FRIENDS INTO SPACE CENTER</button>`);
  }

  function buyGroupSpacePasses(cost) {
    if (!ctx) return;
    const G = ctx.G;
    const squad = getSquad();
    if (cost > 0 && G.player.money < cost && !G.player.isVIP) {
      return ctx.toast(`Need $${cost.toLocaleString()} for ${squad.length} Space Mission Passes!`);
    }
    if (cost > 0 && !G.player.isVIP) G.player.money -= cost;

    const names = squad.map(p => p.name);
    G.spacePrep.checkedIn = true;
    window.XyroxSync.updateState(st => {
      st.mpSessions.space = {
        active: true,
        ticketHolders: names,
        boarded: [],
        host: G.player.name,
        phase: "boarding",
        ts: Date.now()
      };
    });
    window.XyroxSync.sendMPEvent("SPACE_GROUP_TICKETS", { buyer: G.player.name, count: names.length, ticketHolders: names });
    ctx.playSFX("scan_ok");
    ctx.updateHUD();
    ctx.closeModal();
    ctx.toast(`GROUP SPACE PASS CLEARED FOR ${names.length} ASTRONAUTS! Put on 3D Space Suits & board XYROX-1 Rocket together!`);
  }

  function handleSpaceRocketBoard() {
    if (!ctx) return;
    const G = ctx.G;
    const st = window.XyroxSync.getState();
    const spSess = st.mpSessions.space || {};
    const hasPass = G.spacePrep.checkedIn || (spSess.ticketHolders || []).includes(G.player.name);

    if (!G.player.spaceSuit || !hasPass) {
      const squad = getSquad();
      const extraTxt = squad.length >= 2 ? ` (Multiplayer Crew: ${squad.length} Astronauts)` : "";
      ctx.openModal("BOARD XYROX-1 MOON ROCKET" + extraTxt, `
        <div class="item-card" style="border-color:#f97316;background:rgba(124,45,18,0.4);">
          <div>
            <h4 style="color:#fef08a;">ASTRONAUT LAUNCH CHECKLIST</h4>
            <p>Space Mission Pass: <b>${hasPass ? 'CLEARED' : 'PENDING'}</b> &bull; 3D Space Suit: <b>${G.player.spaceSuit ? 'WORN' : 'NOT WORN'}</b></p>
          </div>
        </div>
        <button class="btn-primary" style="margin-bottom:8px;" onclick="XyroxMP.quickEquipAndBoardRocket();">EQUIP SPACE SUIT &amp; BOARD ROCKET!</button>
        <button class="btn-secondary" style="width:100%;" onclick="closeModal();">WALK TO BAY 1 &amp; 2 FIRST</button>`);
      return;
    }
    confirmSpaceRocketBoard();
  }

  function quickEquipAndBoardRocket() {
    if (!ctx) return;
    ctx.closeModal();
    ctx.G.spacePrep.checkedIn = true;
    if (typeof window.toggleAstronautSpaceSuit === "function") window.toggleAstronautSpaceSuit(true);
    confirmSpaceRocketBoard();
  }

  function confirmSpaceRocketBoard() {
    if (!ctx) return;
    const G = ctx.G;
    const squad = getSquad();
    if (squad.length <= 1) {
      ctx.startSpaceLaunchSequence(getCrewSnapshot());
      return;
    }

    let boardedList = [];
    window.XyroxSync.updateState(s => {
      const sp = s.mpSessions.space;
      sp.active = true;
      sp.boarded = Array.isArray(sp.boarded) ? sp.boarded : [];
      if (!sp.boarded.includes(G.player.name)) sp.boarded.push(G.player.name);
      sp.ts = Date.now();
      boardedList = sp.boarded.slice();
    });

    ctx.playSFX("scan_ok");
    updateLobbyBanner();

    const allReady = squad.every(p => boardedList.includes(p.name));
    if (allReady) {
      launchGroupSpaceNow();
    } else {
      window.XyroxSync.sendMPEvent("SPACE_BOARD_PING", {
        player: G.player.name,
        boarded: boardedList.length,
        total: squad.length
      });
      ctx.toast(`ASTRONAUT BOARDED (${boardedList.length}/${squad.length})! Rocket launches automatically when all ${squad.length} friends board!`);
    }
  }

  function launchGroupSpaceNow() {
    const crew = getCrewSnapshot();
    window.XyroxSync.updateState(s => {
      s.mpSessions.space.active = false;
      s.mpSessions.space.boarded = [];
      s.mpSessions.space.ticketHolders = [];
      s.mpSessions.space.phase = "launched";
      s.mpSessions.space.ts = Date.now();
    });
    window.XyroxSync.sendMPEvent("SPACE_LAUNCH_ALL", { crew });
    updateLobbyBanner();
    ctx.startSpaceLaunchSequence(crew);
  }

  // ---------------- 4. MULTIPLAYER SYNCHRONIZED MOON RETURN TO EARTH ----------------
  function handleMoonReturnBoard() {
    if (!ctx) return;
    const G = ctx.G;
    const squad = getSquad();
    if (squad.length <= 1) {
      ctx.launchReturnToEarth(true);
      return;
    }

    let boardedList = [];
    window.XyroxSync.updateState(s => {
      const mr = s.mpSessions.moonReturn;
      mr.active = true;
      mr.boarded = Array.isArray(mr.boarded) ? mr.boarded : [];
      if (!mr.boarded.includes(G.player.name)) mr.boarded.push(G.player.name);
      mr.ts = Date.now();
      boardedList = mr.boarded.slice();
    });

    ctx.playSFX("scan_ok");
    updateLobbyBanner();

    const allReady = squad.every(p => boardedList.includes(p.name));
    if (allReady) {
      launchGroupMoonReturnNow();
    } else {
      window.XyroxSync.sendMPEvent("MOON_RETURN_PING", {
        player: G.player.name,
        boarded: boardedList.length,
        total: squad.length
      });
      ctx.toast(`ABOARD MOON SHIP (${boardedList.length}/${squad.length})! Returning to Earth Space Center once all ${squad.length} friends board!`);
    }
  }

  function launchGroupMoonReturnNow() {
    window.XyroxSync.updateState(s => {
      s.mpSessions.moonReturn.active = false;
      s.mpSessions.moonReturn.boarded = [];
      s.mpSessions.moonReturn.ts = Date.now();
    });
    window.XyroxSync.sendMPEvent("SPACE_RETURN_EARTH", {});
    updateLobbyBanner();
    ctx.launchReturnToEarth(true);
  }

  // ---------------- LOBBY QUICK ACTIONS (JOIN / LEAVE / FORCE LAUNCH) ----------------
  function quickJoinLobby(mode) {
    if (!ctx) return;
    const G = ctx.G;
    if (mode === "flight") {
      G.airportState.hasTicket = true;
      G.airportState.securityCleared = true;
      handleAirportGateBoard();
    } else if (mode === "space") {
      G.spacePrep.checkedIn = true;
      if (!G.player.spaceSuit) window.toggleAstronautSpaceSuit(true);
      confirmSpaceRocketBoard();
    } else if (mode === "moonReturn") {
      handleMoonReturnBoard();
    }
  }

  function leaveLobby(mode) {
    if (!ctx) return;
    const me = ctx.G.player.name;
    window.XyroxSync.updateState(s => {
      const l = s.mpSessions[mode];
      if (!l) return;
      l.boarded = (l.boarded || []).filter(n => n !== me);
      if (l.boarded.length === 0) l.active = false;
      l.ts = Date.now();
    });
    updateLobbyBanner();
    ctx.toast("Left boarding queue.");
  }

  function forceLaunchLobby(mode) {
    if (!ctx) return;
    const st = window.XyroxSync.getState();
    if (mode === "flight") launchGroupFlightNow((st.mpSessions.flight && st.mpSessions.flight.destRegion) || ctx.getRegion().destRegion);
    else if (mode === "space") launchGroupSpaceNow();
    else if (mode === "moonReturn") launchGroupMoonReturnNow();
  }

  // ---------------- 5. SYNCHRONIZED IN-FLIGHT SPACE ACTIONS, ELEVATORS, BUS & FOOTBALL ----------------
  function broadcastSpaceStageSplit() { window.XyroxSync.sendMPEvent("SPACE_STAGE_SPLIT", {}); }
  function broadcastSpaceFlyMoon() { window.XyroxSync.sendMPEvent("SPACE_FLY_MOON", {}); }
  function broadcastElevatorRide(buildingId, floorIdx) { window.XyroxSync.sendMPEvent("ELEVATOR_SYNC", { buildingId, floorIdx }); }
  function broadcastBusRide(regionId, stopId) { window.XyroxSync.sendMPEvent("BUS_SYNC", { regionId, stopId }); }
  function broadcastBioMorphHit(targetName, form, byName) {
    window.XyroxSync.sendMPEvent("BIO_MORPH_HIT", { targetName, form: form || "", by: byName || (ctx && ctx.G.player.name) || "Friend" });
  }
  function broadcastBioSplash(region, x, y, z, color) {
    window.XyroxSync.sendMPEvent("BIO_SPLASH_FX", { region, x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), z: Number(z.toFixed(2)), color });
  }
  function broadcastCoSleepMood(active, buildingId, sleepNow = false) {
    window.XyroxSync.sendMPEvent("CO_SLEEP_MOOD", {
      from: (ctx && ctx.G.player.name) || "Partner",
      active: !!active,
      buildingId: buildingId || "",
      sleepNow: !!sleepNow
    });
  }
  function broadcastBabyCarry(targetName, carrierName) {
    window.XyroxSync.sendMPEvent("BABY_CARRY_SET", { targetName, carrierName: carrierName || "" });
  }
  function broadcastVehicleShrink(region, kind, id, scale) {
    window.XyroxSync.sendMPEvent("VEHICLE_SHRINK_SYNC", { region, kind, id, scale });
  }
  function broadcastTurfBall(ball, score) {
    if (!isMultiplayerActive()) return;
    window.XyroxSync.sendMPEvent("TURF_BALL_SYNC", {
      region: ctx.G.regionId,
      x: Number(ball.x.toFixed(2)), y: Number(ball.y.toFixed(2)), z: Number(ball.z.toFixed(2)),
      vx: Number(ball.vx.toFixed(3)), vy: Number(ball.vy.toFixed(3)), vz: Number(ball.vz.toFixed(3)),
      home: score.home, away: score.away
    });
  }

  // ---------------- 6. INCOMING MULTIPLAYER EVENT HANDLER ----------------
  function handleMPEvent(ev) {
    if (!ctx || !ev || !ev.kind) return;
    const G = ctx.G;
    const p = ev.payload || {};

    if (ev.kind === "HOST_WELCOME") {
      if (p.hostName && p.hostName !== G.player.name) {
        ctx.toast(`Connected to ${p.hostName}'s Room (${p.roomCode})! Auto-spawning next to ${p.hostName}...`);
        setTimeout(() => { if (typeof window.spawnNearFriend === "function") window.spawnNearFriend(p.hostName); }, 650);
      }
    } else if (ev.kind === "FRIEND_JOINED") {
      if (p.playerName && p.playerName !== G.player.name) {
        ctx.playSFX("scan_ok");
        ctx.toast(`${p.playerName} joined your Multiplayer Room! Look around or tap SUMMON ALL!`);
        updateSquadHud();
        if (ctx.refreshMPModalIfOpen) ctx.refreshMPModalIfOpen();
      }
    } else if (ev.kind === "MP_FIREWORKS") {
      if (p.from !== G.player.name && typeof window.launchFireworks === "function") {
        window.launchFireworks();
        ctx.toast(`${p.from} launched a Squad Fireworks Party!`);
      }
    } else if (ev.kind === "SUMMON_SQUAD") {
      if (p.hostName === G.player.name) return;
      ctx.warpToSummonTarget(p);
      ctx.toast(`${p.hostName} summoned the squad together!`);
    } else if (ev.kind === "CHAT_BUBBLE") {
      if (p.sender && p.sender !== G.player.name) {
        window.XyroxSync.saveLocalStateOnly(st => {
          st.chat = st.chat || [];
          st.chat.push({ sender: p.sender, text: p.text, time: new Date().toLocaleTimeString() });
          if (st.chat.length > 45) st.chat.shift();
        });
        ctx.showRemoteChatBubble(p.sender, p.text);
        ctx.toast(`${p.sender}: "${p.text}"`);
      }
    } else if (ev.kind === "PLAYER_LEAVE") {
      if (p.name && p.name !== G.player.name) {
        if (ctx.removeRemotePlayer) ctx.removeRemotePlayer(p.name);
        ctx.toast(`${p.name} left the Multiplayer Room.`);
        updateSquadHud();
      }
    } else if (ev.kind === "BIO_MORPH_HIT") {
      if (p.targetName === G.player.name && ctx.applyIncomingMorphHit) {
        ctx.applyIncomingMorphHit(p.form || "", p.by || "Friend");
      }
    } else if (ev.kind === "BIO_SPLASH_FX") {
      if (p.region === G.regionId && !G.inInterior && ctx.spawnRemoteBioSplash) {
        ctx.spawnRemoteBioSplash(p.x, p.y, p.z, p.color);
      }
    } else if (ev.kind === "CO_SLEEP_MOOD") {
      if (p.from !== G.player.name && G.inInterior && G.currentBuilding && G.currentBuilding.id === p.buildingId && ctx.handleRemoteCoSleepMood) {
        ctx.handleRemoteCoSleepMood(p);
      }
    } else if (ev.kind === "BABY_CARRY_SET") {
      if (p.targetName === G.player.name && ctx.applyIncomingBabyCarry) {
        ctx.applyIncomingBabyCarry(p.carrierName || "");
      }
    } else if (ev.kind === "VEHICLE_SHRINK_SYNC") {
      if (ctx.applyRemoteVehicleShrink) ctx.applyRemoteVehicleShrink(p);
    } else if (ev.kind === "ADMIN_COMMAND") {
      if (ctx.applyAdminCommand && (!p.targetName || p.targetName === "__ALL__" || p.targetName === G.player.name)) {
        ctx.applyAdminCommand(p);
      }
    } else if (ev.kind === "EMOTE_WAVE") {
      if (p.sender && p.sender !== G.player.name) ctx.showRemoteChatBubble(p.sender, "Hey Squad!");
    } else if (ev.kind === "FLIGHT_GROUP_TICKETS") {
      if ((p.ticketHolders || []).includes(G.player.name)) {
        G.airportState.hasTicket = true;
        ctx.playSFX("cash");
        ctx.toast(`${p.buyer} bought ${p.count} Group Flight Tickets to ${p.destName}! Clear Security & meet at Gate A1!`);
      }
      updateLobbyBanner();
    } else if (ev.kind === "FLIGHT_BOARD_PING") {
      ctx.toast(`${p.player} boarded Airport Gate A1 (${p.boarded}/${p.total}) for ${p.destName}!`);
      updateLobbyBanner();
    } else if (ev.kind === "FLIGHT_LAUNCH_ALL") {
      if (!G.flight.active) {
        ctx.toast(`ALL FRIENDS BOARDED! Taking off together to ${p.destRegion.toUpperCase()}!`);
        ctx.startFlightCutscene(p.destRegion, p.crew || getCrewSnapshot());
      }
    } else if (ev.kind === "SPACE_GROUP_TICKETS") {
      if ((p.ticketHolders || []).includes(G.player.name)) {
        G.spacePrep.checkedIn = true;
        ctx.playSFX("scan_ok");
        ctx.toast(`${p.buyer} cleared Space Mission Passes for all ${p.count} Astronauts! Equip 3D Space Suit & board XYROX-1!`);
      }
      updateLobbyBanner();
    } else if (ev.kind === "SPACE_BOARD_PING") {
      ctx.toast(`Astronaut ${p.player} boarded XYROX-1 Rocket (${p.boarded}/${p.total})!`);
      updateLobbyBanner();
    } else if (ev.kind === "SPACE_LAUNCH_ALL") {
      if (!G.space.active) {
        if (!G.player.spaceSuit) window.toggleAstronautSpaceSuit(true);
        ctx.toast("ALL ASTRONAUTS ABOARD! LAUNCHING XYROX-1 ROCKET TOGETHER!");
        ctx.startSpaceLaunchSequence(p.crew || getCrewSnapshot());
      }
    } else if (ev.kind === "SPACE_STAGE_SPLIT") {
      if (G.space.active && G.space.phase === "orbit" && !G.space.stageSplit) {
        ctx.triggerSpaceStageSplit(true);
      }
    } else if (ev.kind === "SPACE_FLY_MOON") {
      if (G.space.active && G.space.phase === "orbit") {
        ctx.triggerFlyToMoon(true);
      }
    } else if (ev.kind === "SPACE_RETURN_EARTH") {
      if (G.regionId === "moon" && !G.space.active) {
        ctx.toast("ALL CREW ABOARD! RETURNING TO EARTH SPACE CENTER TOGETHER!");
        ctx.launchReturnToEarth(true);
      }
    } else if (ev.kind === "ELEVATOR_SYNC") {
      if (G.inInterior && G.currentBuilding && G.currentBuilding.id === p.buildingId && !G.animSeq) {
        const el = G.interiorObj && G.interiorObj.elevator;
        if (el && Math.hypot(G.player.x - el.x, G.player.z - el.entryZ) < 12) {
          ctx.rideElevatorToFloor(p.floorIdx, true);
        }
      }
    } else if (ev.kind === "BUS_SYNC") {
      if (!G.inInterior && G.regionId === p.regionId && G.nearBusStop && !G.animSeq) {
        ctx.takeBusToStop(p.stopId, 0, true);
      }
    } else if (ev.kind === "TURF_BALL_SYNC") {
      if (!G.inInterior && G.regionId === p.region && G.soccerBall) {
        G.soccerBall.x = p.x; G.soccerBall.y = p.y; G.soccerBall.z = p.z;
        G.soccerBall.vx = p.vx; G.soccerBall.vy = p.vy; G.soccerBall.vz = p.vz;
        G.turfScore.home = p.home; G.turfScore.away = p.away;
      }
    }
  }

  return {
    init, getSquad, isMultiplayerActive, getCrewSnapshot, getMySpaceInteriorTag,
    updateSquadHud, updateLobbyBanner, copyRoomCode, copyInviteLink, shareInviteNative, triggerPartyFireworks, summonSquadToMe,
    openQuickChat, sendQuickChatMsg, sendWaveEmote,
    openAirportCheckIn, buyGroupFlightTickets, handleAirportGateBoard,
    openSpaceCheckIn, buyGroupSpacePasses, handleSpaceRocketBoard, quickEquipAndBoardRocket, confirmSpaceRocketBoard,
    handleMoonReturnBoard, quickJoinLobby, leaveLobby, forceLaunchLobby,
    broadcastSpaceStageSplit, broadcastSpaceFlyMoon, broadcastElevatorRide, broadcastBusRide, broadcastTurfBall,
    broadcastBioMorphHit, broadcastBioSplash, broadcastCoSleepMood, broadcastBabyCarry, broadcastVehicleShrink
  };
})();
