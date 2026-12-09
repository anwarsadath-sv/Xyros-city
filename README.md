# Anwar's Xyrox City & Space Center — v41.0 Free 360° Sky Camera, Cinematic Ride Views & Complete Mysterious World Bug Fixes

## Major v41.0 Camera, Flight & Ride Bug Fixes
1. **100% Fixed Vertical Camera Look-Up / Look-Down Bug (`shared/engine3d.js`):**
   - Previously `minPitch` was locked at `-0.22` and `lookAt.y` stayed glued to ground height (`0.34m`), making it physically impossible to look up at the Sky-Whale, Upside-Down Forest, Floating House, Ferris Wheel, or 22m Giants!
   - Upgraded to **True Spherical 3D Orbit + Sky-Look Elevation (`-1.22` to `+1.10` rad)**: swipe UP/DOWN/LEFT/RIGHT freely in both **3rd-Person** and **1st-Person** to gaze straight up (+70°) at every floating wonder and down cleanly!
   - Fixed **Panorama View (`camMode === 2`)** in Mysterious World (now a crisp `13.5m` Wide Wonderland Orbit instead of zooming 100m into fog!).
2. **Dedicated Cinematic Ride Cameras for EVERY Ride & Mount (`shared/engine3d.js`):**
   - **Fairy Ferris Wheel:** Pulls out smoothly (`8.4m`) outside the glowing gondola with free 360° sky orbit + fixed exact seat height (`-1.28`)!
   - **Giant Magic Swing:** Wide `7.4m` swing-arc framing + fixed player body tilt alignment so you stay glued cleanly to the seat & ropes!
   - **Rainbow Crystal Water-Slide:** Thrilling auto-chasing curve camera (`4.6m`) that smoothly tracks every spiral turn into the Dew Pond!
   - **Flower-Petal Sky Cannon & Dandelion Parachute:** Clean wide aerial tracking cameras (`7.2m` / `4.9m`), heroic flying pose & safe world boundary clamping!
   - **Magic Flying Carpet & Flying Bee:** Wider `4.6m` aerial camera, **heroic Aladdin surfer stance** on the Magic Carpet, **68m flight altitude ceiling** (fly right up alongside the 36m Sky-Whale & Upside-Down Forest!), faster smooth climb/descend + intuitive camera-pitch flight assist + `FLY UP` / `FLY DOWN` touch buttons with `pointercancel` safety!
3. **Nimble Fairy-Bounce Jump & Quick `WONDERS` / `CAM VIEW` Buttons (`index.html`, `anwar.html`, `shared/engine3d.js`):**
   - Fixed sluggish `ant_man` jump inside Mysterious World (now easily hops onto `1.8m` Bouncy Mushrooms, Pocket Watch, Chessboard & Ferris Deck!).
   - Added **`WONDERS`** (instant list & warp to all 15 rides & landmarks!) and **`CAM VIEW`** right on the Mysterious World bar!

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v41.0_FreeSkyCamera_CinematicRideViews_BugFixes.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v41.0 Fix 360 Sky Camera + Cinematic Ride Views + 68m Flight + Swing/Ferris/Jump/Touch Fixes + Wonders Guide"
git push -u origin main --force
```
