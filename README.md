# Anwar's Xyrox City & Space Center — v26.1 Multiplayer Bio-Gun Fix & Co-Op Passenger Ride View Edition

## What's Fixed & Upgraded in v26.1
1. **100% Working Multiplayer HQ Labs Bio-Guns (`shared/engine3d.js`, `shared/multiplayer.js`):**
   - Direct hit detection & gentle homing on `G.remotePlayers` so shooting ANY of the 16 HQ Labs chemical guns (Poop, Rat, Cow, Ant-Size, Kid, Crawling Baby, Rock, Banana Tree, Coconut Tree, Banana, etc.) or Human Antidote hits your friend cleanly, splashes glowing mist on both screens, and transforms them immediately!
2. **Co-Op Multi-Seat Passenger Rides (2-Seat Bike, 4-Seat Car, 8-Seat Bus) + Smooth Driver Perspective:**
   - Dedicated seats for **2-Seat Bikes**, **4-Seat Cars**, and **8-Seat Buses** (all 7 passenger rows along left & right windows!).
   - Zero-jitter 60 FPS seat locking + **Passenger Ride HUD Bar (`VIEW` / `SEAT` / `EXIT RIDE`)** with **Driver Chase View**, **Windshield Seat View (1st Person)**, and **Cinematic Aerial View**!

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v26.1_MPBioGun_CoOpPassengerRide.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v26.1 Fix MP Bio-Gun Hits + Co-Op Passenger Ride Views"
git push -u origin main --force
```
