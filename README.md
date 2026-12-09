# Anwar's Xyrox City & Space Center — v29.0 GTA Car Damage/Fire/Explosion, Citizen Fight-Back, BUSTED & Tactical Gun Scope

## Major v29.0 GTA Realism Upgrades
1. **GTA-Style High-Energy Car Crashes & Progressive Visual Vehicle Damage (`shared/engine3d.js`):**
   - Zero damage bar or text above cars — purely visual GTA progression!
   - Stronger crash knockback & flinging when smashing into traffic/street cars!
   - Progressive engine wear: **Light Grey Smoke** -> **Heavy Black Smoke** -> **Raging 3D Engine Fire** (~3.5s warning to bail out!) -> **Massive GTA Fireball Explosion** (even if you bail out, the burning wreck explodes behind you!).
2. **Player 100 HP + GTA Citizens Fight Back (No HP Bar Above Citizens!):**
   - Citizens have hidden 100 HP (no floating bar above heads).
   - Punching or attacking a citizen makes them **turn hostile, chase you, and punch you back**, draining your 100 HP with screen flash & recoil! Injured citizens visibly hunch/limp before collapsing cleanly on the ground.
3. **BUSTED Death Screen + -$100 Medical Fee + City Hospital Respawn:**
   - Reaching `0 HP` plays a **`"Busted!"`** voice cue, shows **`BUSTED`**, deducts **$100**, and revives you fresh with 100 HP right outside **City Hospital**!
4. **Fixed Gun Holding Position & Dedicated Tactical `SCOPE` Button (`shared/world3d.js`, `shared/engine3d.js`, `index.html`, `anwar.html`):**
   - Fixed 3rd-person weapon alignment so Pistol, AK-47, RPG-7 & all 16 Bio-Guns point **100% straight forward horizontally** with proper two-handed combat stances, mounted optical scopes, and 3D barrel muzzle flash!
   - Dedicated **`SCOPE`** button appears **ONLY when holding a gun** (hidden with Fists/in cars/indoors) — tap once to zoom smoothly into a **Tactical Scope Reticle View** with precision aim sensitivity, recoil kick, and accurate 3D pitch shooting right at the crosshair without cycling the main camera!

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v29.0_GTACombat_CarDamageExplode_Busted_Scope.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v29.0 GTA Car Smoke/Fire/Explode + Citizen Fight-Back + BUSTED + Gun Hold Fix & Tactical Scope"
git push -u origin main --force
```
