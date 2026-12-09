# Anwar's Xyrox City & Space Center — v33.0 GTA 2-Sided Carjacking Animation & Real Vehicle Takeover

## Major v33.0 Upgrades & Bug Fixes
1. **ZERO Duplicate Cars When Stealing Traffic (`shared/engine3d.js`):**
   - Fixed the bug where stealing a citizen's traffic car (or City Bus) spawned a duplicate car while the citizen drove away in the original!
   - You now take **that exact vehicle** cleanly (same model, paint color, position & heading) while the hijacked traffic car is removed from the road until safely respawned far away.
2. **Real 2-Sided GTA Carjacking Animation with Front-Hinged 3D Doors (`shared/vehicles3d.js`, `shared/engine3d.js`):**
   - **Approaching from the Driver Side:**
     - Player walks up to the driver's door, swings the **3D front-hinged driver door** open, grabs the seated citizen driver with both arms, **yanks & throws them down onto the road** (dust & impact SFX!), climbs into the driver seat, slams the door shut, and takes full driving control! The thrown citizen stays in the world, briefly stunned, then gets up and runs away in panic!
   - **Approaching from the Passenger (Other) Side:**
     - Player opens the **3D passenger door** and climbs into the passenger seat -> terrified citizen driver **opens the opposite door, jumps out onto the road, and sprints away in panic** -> player visibly **hops/slides across from the passenger seat into the driver's seat**, doors slam shut, and you drive off!

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v33.0_GTACarjacking_2SidedAnim.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v33.0 GTA 2-Sided Carjacking Animation + Front-Hinged 3D Doors + Zero Duplicate Car Fix"
git push -u origin main --force
```
