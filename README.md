# Anwar's Xyrox City & Space Center — v31.0 Dedicated Indoor Ride Mode, Headshot Shatter, Gun Power on Cars & Realistic Car Skid

## Major v31.0 Fixes & Upgrades
1. **Dedicated `INDOOR` Dr. Driving Mode Button & Upgraded 3D Cockpit (`index.html`, `anwar.html`, `shared/world3d.js`, `shared/engine3d.js`):**
   - No need to cycle `VIEW`! Every car now has a dedicated **`INDOOR`** button right on the top row of Car Controls — 1 tap enters Dr. Driving Cockpit Mode, 1 tap exits!
   - Rich 3D Dashboard upgrades: **3D Center Radio / Stereo Unit** with glowing FM screen, rotary knobs & **5 live animated 3D Equalizer Bars** (controlled by the new **`RADIO`** dashboard switch!), **live sweeping 3D Speedometer & RPM needles**, **3D AC Vents**, moving **3D Gear Shifter (`P | R | N | D`)**, **3D Windshield Wipers**, **blinking dashboard turn indicators**, and toggleable **Live 3D Rear-View Mirror**!
2. **Realistic Grounded Car-to-Car Push, Skid, Pause & Drive-Off (`shared/engine3d.js`):**
   - Traffic cars and street cars NO LONGER fly across the map when hit!
   - Hitting a car pushes & skids it realistically ~4–10m in the exact impact direction (e.g., onto the footpath) with tire smoke & natural spin-out, pauses briefly (~2s like a shocked driver), then smoothly steers back onto the road and drives away!
3. **100% Fixed Gun Hit Registration + Dramatic Headshot Shatter & Twitch-Kill (`shared/engine3d.js`):**
   - Fixed the bug where fresh citizens (`koTimer === undefined`) were skipped by bullets!
   - Added **3-Step Swept Raycast Hit Detection** (zero tunneling!), smart 3rd-person aim-assist, exact Scope crosshair ray, and separate **Head vs Body Hitboxes**:
     - **HEADSHOT!** Instantly pops/shatters the target's head with a dramatic crimson & spark burst, `"HEADSHOT!"` notification, and rapid convulsion/twitch collapse onto the ground!
4. **Per-Gun Shooting Power on ALL Cars -> Smoke -> Fire -> Explosion (`shared/engine3d.js`):**
   - Shoot any Traffic Car, Street Car, Parked Car, or City Bus to damage & blow it up with realistic per-weapon power:
     - **Pistol:** `12` dmg/shot (~8–9 shots to explode)
     - **AK-47:** `22` dmg/shot (~5 shots to light fire & explode)
     - **RPG-7:** `140` dmg (instant 1-shot massive fireball!)

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v31.0_IndoorDrive_RealisticSkid_Headshot_CarShoot.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v31.0 Dedicated INDOOR Dr. Driving Mode + 3D Radio + Realistic Car Skid + Headshot Shatter & Per-Gun Car Explosions"
git push -u origin main --force
```
