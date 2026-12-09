# Anwar's Xyrox City & Space Center — v34.0 Ultra Graphics, Shaders, Shadows, Wind Grass, PBR Trees & Buildings

## Major v34.0 Visual, Lighting & Shader Enhancements
1. **Volumetric Atmospheric Sky, Silver-Lining Clouds & Sparkling Water (`shared/shaders.js`, `shared/engine3d.js`):**
   - Upgraded sky dome to **4-octave FBM Cumulus Clouds** with golden sun **silver-lining rim scattering** and a **Milky Way starlight band** on clear nights.
   - Replaced blocky clouds with soft multi-puff **3D Cumulus Cloud clusters**.
   - Enhanced Ocean & Pool water shaders with crisp sunlit wave glitter sparkles.
2. **Dynamic Time-of-Day Soft Shadows & Ultra Clarity (`shared/engine3d.js`):**
   - Upgraded to **`PCFSoftShadowMap`** (`1024×1024` on mobile, `2048×2048` on desktop), `8x/16x` anisotropic texture filtering, and crisp DPR scaling.
   - Texel-snapped directional sun light now **follows the real time-of-day sun arc**, casting dramatic long golden morning/sunset shadows without shadow flickering!
3. **2048px Multi-Biome Terrain + GPU-Instanced Wind-Swaying 3D Grass (`shared/shaders.js`, `shared/streamer.js`):**
   - Doubled seamless terrain resolution to **2048×2048** with manicured lawn mow-stripes, sunlit meadow patches, wet beach shoreline, and a tiling **micro-grass bump map** for up-close tactile clarity.
   - Added **GPU-instanced 3D 4-blade grass tufts** with a custom **GLSL Wind-Sway Shader** (1 draw call per chunk!) that sways naturally in the breeze and blends seamlessly with horizon fog & day/night lighting.
4. **Sculpted PBR Trees & Curved Arching Coconut Palms (`shared/streamer.js`, `shared/world3d.js`):**
   - Replaced flat Lambert cones and boxy palm planks with **PBR furrowed bark textures + bump**, **sun-dappled multi-layered broadleaf crowns**, **8-frond sculpted arching curved palm trees with 3D coconut clusters**, and full real-time tree shadows!
5. **PBR Roughness-Mapped Buildings & Glowing Night Emissive Windows (`shared/world3d.js`, `shared/streamer.js`, `shared/engine3d.js`):**
   - Added dedicated **PBR Roughness Maps** to architectural facades and glass curtain walls (matte stone walls vs. mirror-reflective glass windows).
   - Lit building windows and distant 256×512 skyline LODs now genuinely glow at night using **`emissiveMap`**!

## Update Live GitHub Pages (Termux)
```bash
cd ~/storage/downloads
unzip -o Anwars_Xyrox_City_v34.0_UltraGraphics_Shaders_Grass_Trees_Buildings.zip -d xyrox_v25
cd xyrox_v25
git add -A
git commit -m "v34.0 Ultra Graphics: Shaders, Soft Shadows, 3D Wind Grass, PBR Trees & Buildings"
git push -u origin main --force
```
