# Anwar's Xyrox City & Space Center — v25.0 Master Admin, Zero-Flicker Ultra 3D & GitHub Pages Final Edition

## Everything Included in v25.0 (GitHub Pages Ready!)
1. **Upgraded v25.0 Master Admin Command Center (`admin.html`, default password: `anwar2026`):**
   - **Live Multiplayer Room Bridge:** Connect the Admin Panel directly to ANY live PeerJS Room Code across phones/GitHub Pages!
   - **HQ Labs 16 Chemicals Remote Control:** Transform any player into Cow, Eagle, Lion, Monkey, Tiger, Elephant, Wolf, Rat, Ant-Size, Kid, Crawling Baby, Rock, Banana Tree, Coconut Tree, Banana, or Poop, cure them back to Human, or gift All 16 Chemicals + Bio-Gun Ammo!
   - **Instant Landmark & Moon Teleport:** Warp any player to Downtown, Space Center, HQ Labs, Wildlife Zoo, Football Turf, Airport, Hyper City, or THE MOON!
   - **Live Wardrobe & Space Suit Control:** Change any player's Gender, Hoodie/Dress, Hair, Watch, or 3D Space Suit live!
   - **Complete World, Physics & Fleet Controls:** Weather (Clear/Rain/Snow/Storm), Time Slider + Auto Day/Night toggle, Speed & Gravity Multipliers, Full 22+ Vehicle Spawner, Road-Safe Enterable 3D House Spawner, Lobby Reset, Baby Cleanup & Floating 3D Admin Alerts!
2. **Zero-Flicker, Crisp Texture Filtering & Smooth 60 FPS Polish:**
   - **Universal Trilinear + Max Anisotropic Texture Filtering (`shared/shaders.js`):** All 46+ procedural textures across roads, footpaths, buildings, signs, interiors, animals, and Moon render razor-sharp with zero moiré shimmer!
   - **Texel-Snapped Directional Shadows (`shared/engine3d.js`):** Shadow frustum snaps to a 2.0m grid — zero shadow crawling/flickering!
   - **Coupled Anti-Z-Fighting Camera Near/Far + `polygonOffset`:** Zero flickering on intersections, runways, park walkways, zoo enclosures, football turf, pools, garages & Moon craters (both normal & Ant-Size!).
   - **Zero-GC Launch Smoke & EVA Tether + WebGL Context Recovery** for rock-solid smoothness on mobile & desktop.
3. **Full Feature Suite Built-In:**
   - Zero-Lag 16Hz Pro Multiplayer (6 STUN ICE, Auto-Reconnect, Live Ping `ms`, 1-Tap `?room=` Invite Links).
   - Classic v20 Characters + Full 3D Wardrobe Studio (Hoodies, Dresses, Hairs, Shoes, Watches).
   - Space Center Building-to-Spaceship Glass Skybridge, Pakka Rocket Launch, Moon Transit/Landing, Moon Liftoff/Earth Transit & Pure Moon World.
   - HQ Labs 16 Chemicals + Vehicle Shrink Bio-Gun + Baby Pick-Up/Carry + Immobile Rock/Trees/Banana/Poop + Exact Person Cure + Solid Surface Physics.

## Deploy to GitHub Pages (Termux)
```bash
cd ~/storage/downloads
mkdir -p xyrox_v25
unzip -o Anwars_Xyrox_City_v25.0_MasterAdmin_ZeroFlicker_GitHubReady.zip -d xyrox_v25
cd xyrox_v25

git init
git add .
git commit -m "Anwar's Xyrox City v25.0 Final Release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main --force
```
Enable **Settings -> Pages -> Branch: `main` / `/ (root)`** on GitHub!

## Local Termux Preview
```bash
cd ~/storage/downloads/xyrox_v25
python start.py
```
- **Public Citizen:** `http://localhost:8085/index.html`
- **Anwar VIP:** `http://localhost:8085/anwar.html`
- **Master Admin (`anwar2026`):** `http://localhost:8085/admin.html`
