
// ============================================================
// ANWAR'S XYROX CITY & HYPER CITY v10.0
// MEGA AIRPORT | BUS TRANSIT & STOPS | MEGA SHOWROOMS
// CENTRAL PARK & FERRIS WHEEL | WILDLIFE ZOO | FOOTBALL TURF
// GTA STREET-PARKED STEALABLE CARS | EXPANDED LIVING HYPER CITY
// ============================================================

window.XYROX_DATA = {
  WORLD_LIMIT: 560,

  REGIONS: {
    xyrox: {
      id: "xyrox",
      name: "XYROX CITY",
      subtitle: "Mega Airport, Bus Transit, Zoo, Park, Football Turf & Landmarks",
      destRegion: "hyper",
      destName: "HYPER CITY",
      ticketPrice: 1500,
      landColor: 0x2f8540,
      roadLines: [-220, -110, 0, 110, 220, 330],
      zones: [
        { name: "Xyrox City Downtown", x: 0, z: 0, w: 230, d: 230, color: 0x3b8c4c, hex: "#22c55e", mapPrice: 0 },
        { name: "Luxury Island & Estates", x: 315, z: -65, w: 280, d: 240, color: 0x2d9c72, hex: "#10b981", mapPrice: 1500 },
        { name: "Beach City & 7-Star Resort", x: 315, z: 255, w: 280, d: 250, color: 0xeac95e, hex: "#eab308", mapPrice: 1000 },
        { name: "Xyrox Wildlife Zoo & Jungle", x: -340, z: -315, w: 320, d: 310, color: 0x14532d, hex: "#15803d", mapPrice: 1000, forest: true },
        { name: "Snow Mountain & Harbor", x: 0, z: -345, w: 270, d: 250, color: 0xdbe6f2, hex: "#94a3b8", mapPrice: 1500 },
        { name: "Golden Desert & Dunes", x: 335, z: -345, w: 300, d: 240, color: 0xd99038, hex: "#d97706", mapPrice: 1200 },
        { name: "Central Park & Fun Zone", x: -310, z: 45, w: 230, d: 210, color: 0x22a055, hex: "#16a34a", mapPrice: 0 },
        { name: "Emerald Forest & Village", x: -310, z: 270, w: 290, d: 260, color: 0x4d7c0f, hex: "#65a30d", mapPrice: 0, forest: true },
        { name: "Xyrox International Airport", x: -55, z: 320, w: 220, d: 220, color: 0x334155, hex: "#475569", mapPrice: 0 },
        { name: "Football Turf & Stadium District", x: 250, z: 115, w: 190, d: 180, color: 0x15803d, hex: "#22c55e", mapPrice: 0 },
        { name: "Racing City & Amusement Park", x: 165, z: 340, w: 160, d: 200, color: 0x2a3441, hex: "#475569", mapPrice: 800 },
        { name: "Underground Secret Bunker", x: -395, z: -395, w: 120, d: 120, color: 0x27272a, hex: "#18181b", mapPrice: 2500 }
      ],
      // Open-Air Special Attractions (Strictly inside road-free city blocks!)
      attractions: {
        park: { x: -275, z: 55, w: 72, d: 72, name: "Xyrox Central Park & Ferris Wheel" },
        zoo:  { x: -275, z: -165, w: 74, d: 74, name: "Xyrox Wildlife Zoo & Safari" },
        turf: { x: 275, z: 55, w: 68, d: 44, name: "Xyrox Champions Football Turf" }
      },
      taxiSpots: [
        { name: "Xyrox Int'l Airport Departures", x: -55, z: 232 },
        { name: "Mega Supercar Showroom", x: -55, z: -24 },
        { name: "Xyrox Central Reserve Bank", x: 46, z: 96 },
        { name: "Xyrox Mega Glass Mall", x: -55, z: 102 },
        { name: "HQ Bio-Research Labs", x: -232, z: -55 },
        { name: "Central Park & Ferris Wheel", x: -232, z: 55 },
        { name: "Xyrox Wildlife Zoo Gate", x: -232, z: -165 },
        { name: "Champions Football Turf", x: 232, z: 55 },
        { name: "7-Star Sail Hotel Beach", x: 342, z: 265 },
        { name: "Xyrox City Medical Center", x: 84, z: 186 },
        { name: "Delta Yacht Harbor", x: 55, z: -268 },
        { name: "Xyrox Space Center (ISRO)", x: 344, z: -310 }
      ],
      busStops: [
        { id: "bs_airport", name: "Xyrox Int'l Airport", x: -16, z: 230, rotY: 0 },
        { id: "bs_showroom", name: "Mega Supercar Showroom", x: -12, z: -26, rotY: -Math.PI / 2 },
        { id: "bs_bank", name: "Downtown Bank & Mall", x: 12, z: 68, rotY: Math.PI / 2 },
        { id: "bs_hqlabs", name: "HQ Labs Bio-Research", x: -232, z: -55, rotY: -Math.PI / 2 },
        { id: "bs_park", name: "Central Park & Ferris Wheel", x: -232, z: 55, rotY: -Math.PI / 2 },
        { id: "bs_zoo", name: "Xyrox Wildlife Zoo", x: -232, z: -165, rotY: -Math.PI / 2 },
        { id: "bs_turf", name: "Champions Football Turf", x: 232, z: 55, rotY: Math.PI / 2 },
        { id: "bs_sail", name: "7-Star Sail Hotel Beach", x: 342, z: 265, rotY: Math.PI / 2 },
        { id: "bs_villa", name: "Anwar Royal Estate", x: 232, z: -66, rotY: Math.PI / 2 },
        { id: "bs_taxi", name: "Xyrox Taxi Service HQ", x: 165, z: 102, rotY: Math.PI },
        { id: "bs_space", name: "Xyrox Space Center (ISRO)", x: 344, z: -310, rotY: Math.PI / 2 }
      ],
      // GTA-Style Stealable Vehicles Parked Right Outside Buildings, Showrooms & Plazas!
      streetParked: [
        { name: "Lamborghini Aventador", color: 0xfacc15, x: -72, z: -22, rotY: 0.25 },
        { name: "Ferrari SF90 Stradale", color: 0xdc2626, x: -38, z: -22, rotY: -0.25 },
        { name: "Porsche 911 GT3 RS (NEW)", color: 0x22c55e, x: -55, z: -20, rotY: 0 },
        { name: "Ducati Panigale V4", color: 0xdc2626, x: -72, z: 64, rotY: 0.4 },
        { name: "BMW S1000RR M-Sport (NEW)", color: 0xf8fafc, x: -38, z: 64, rotY: -0.4 },
        { name: "Tesla Cybertruck (NEW)", color: 0xcbd5e1, x: -55, z: 64, rotY: 0 },
        { name: "Rolls Royce Phantom", color: 0xf8fafc, x: 26, z: 86, rotY: 0.2 },
        { name: "G-Wagon Brabus 800", color: 0x18181b, x: 64, z: 86, rotY: -0.2 },
        { name: "Mustang GT Muscle (NEW)", color: 0xf97316, x: -28, z: 234, rotY: Math.PI },
    { name: "City Sedan Starter", color: 0x38bdf8, x: -82, z: 234, rotY: Math.PI },
        { name: "Harley Cruiser Chopper (NEW)", color: 0x18181b, x: -236, z: 22, rotY: 0.6 },
        { name: "Royal Classic 650 (NEW)", color: 0xb45309, x: -236, z: -130, rotY: 0.4 },
        { name: "Bugatti Chiron", color: 0x1d4ed8, x: 356, z: 292, rotY: -0.3 },
        { name: "Formula 1 Hyper Racer (NEW)", color: 0xef4444, x: 165, z: 296, rotY: 0 },
        { name: "Monster Truck 4x4", color: 0xea580c, x: 248, z: 88, rotY: 0.5 },
        { name: "Xyrox Metro City Bus (NEW)", color: 0x0284c7, x: -165, z: 12, rotY: Math.PI / 2 },
        { name: "Xyrox Yellow City Taxi (JOB)", color: 0xfacc15, x: 146, z: 96, rotY: 0.2 }
      ],
      buildings: [
        // Personal Editable Luxury Homes
        { id: "anwar_villa", name: "Anwar Stark Hyper Glass Mansion (3F • Lift)", sign: "STARK HYPER MANSION", type: "home_vip", interior: "stark_mansion", x: 262, z: -66, w: 36, h: 21, d: 26, color: 0xf8fafc, roof: 0x0f172a, style: "stark_mansion", pool: true, helipad: true, editableOwner: "Anwar Sath" },
        { id: "anwar_penthouse", name: "Anwar Sky Penthouse (Home #2)", sign: "ANWAR PENTHOUSE", type: "home_vip", interior: "penthouse", x: 376, z: -66, w: 26, h: 52, d: 26, color: 0x0ea5e9, roof: 0xfacc15, style: "skyscraper", helipad: true },
        { id: "anwar_tower", name: "Anwar Burj Landmark Tower", sign: "ANWAR TOWER", type: "tower", interior: "penthouse", x: 46, z: -46, w: 28, h: 108, d: 28, color: 0xfacc15, roof: 0xf59e0b, style: "tower", spire: true },
        { id: "starter_home", name: "Your Modern Luxury House (Editable • Lift)", sign: "YOUR MODERN HOUSE", type: "home_starter", interior: "starter_home", x: -175, z: 165, w: 24, h: 14, d: 18, color: 0xf8fafc, roof: 0x0ea5e9, style: "modern_home", editableOwner: "PUBLIC" },

        // ICONIC MODERN LANDMARKS
        { id: "sail_hotel", name: "Xyrox 7-Star Grand Sail Hotel", sign: "7-STAR SAIL HOTEL", type: "club", interior: "penthouse", x: 376, z: 265, w: 34, h: 76, d: 28, color: 0xf8fafc, roof: 0x38bdf8, style: "sail_hotel", pool: true, helipad: true },
        { id: "twin_towers", name: "Xyrox World Trade Twin Towers", sign: "WORLD TRADE TOWERS", type: "real_estate", interior: "office", x: 165, z: -165, w: 40, h: 72, d: 24, color: 0x38bdf8, roof: 0x0f172a, style: "twin_towers", helipad: true },
        { id: "grand_dome", name: "Xyrox Grand Cultural Dome Plaza", sign: "GRAND DOME PLAZA", type: "gov_office", interior: "office", x: 165, z: 165, w: 34, h: 22, d: 30, color: 0xf8fafc, roof: 0xfacc15, style: "grand_dome" },
        { id: "cyber_stadium", name: "Xyrox Grand International Stadium", sign: "XYROX ARENA STADIUM", type: "race", interior: "club", x: 275, z: 165, w: 46, h: 20, d: 34, color: 0x0284c7, roof: 0x38bdf8, style: "stadium" },
        { id: "glass_plaza", name: "Diamond Glass Tech HQ", sign: "DIAMOND TECH HQ", type: "mobile_shop", interior: "office", x: -165, z: -275, w: 28, h: 46, d: 24, color: 0x06b6d4, roof: 0x0f172a, style: "skyscraper", helipad: true },

        // MASSIVE UPGRADED INTERNATIONAL AIRPORT TERMINAL (74m Wide x 38m Deep + Dual Wings + Dual Jetbridges + 2 Airliners!)
        { id: "airport", name: "Xyrox Grand Int'l Airport Terminal", sign: "XYROX INT'L AIRPORT", type: "airport", interior: "airport_terminal", x: -55, z: 262, w: 74, h: 24, d: 36, color: 0x38bdf8, roof: 0x0f172a, style: "airport_mega" },

        // MASSIVE UPGRADED MEGA CAR & SUPERBIKE SHOWROOMS (44m Wide + Rooftop Rotating Supercar!)
        { id: "supercar_shop", name: "Xyrox Mega Supercar & Hypercar Showroom", sign: "MEGA CAR SHOWROOM", type: "car_shop", interior: "showroom", x: -55, z: -55, w: 44, h: 17, d: 28, color: 0xef4444, roof: 0x0f172a, style: "mega_showroom" },
        { id: "suv_shop", name: "Mega Superbikes, Cruisers, Cybertruck & Bus Showroom", sign: "BIKES, SUVS & BUS", type: "suv_shop", interior: "showroom", x: -55, z: 42, w: 42, h: 16, d: 24, color: 0x0ea5e9, roof: 0x0f172a, style: "mega_showroom" },

        { id: "mod_garage", name: "Car Mod, Paint & Wash Studio", sign: "MOD STUDIO", type: "garage", interior: "garage", x: -165, z: 42, w: 22, h: 11, d: 16, color: 0xf97316, roof: 0x1e293b, style: "garage" },
        { id: "petrol_ev", name: "Xyrox Supercharger & Fuel Plaza", sign: "EV & FUEL PLAZA", type: "fuel", interior: "shop", x: -165, z: -46, w: 20, h: 9, d: 14, color: 0x22c55e, roof: 0x14532d, style: "canopy" },
        { id: "dress_shop", name: "Fashion, Helmets & Eyewear", sign: "FASHION & GLASSES", type: "dress_shop", interior: "boutique", x: 82, z: -76, w: 18, h: 14, d: 16, color: 0xec4899, roof: 0x831843, style: "boutique" },
        { id: "mobile_shop", name: "Mobile & Gadget Flagship", sign: "MOBILE & TECH", type: "mobile_shop", interior: "shop", x: 82, z: -28, w: 18, h: 14, d: 16, color: 0x3b82f6, roof: 0x1e3a8a, style: "boutique" },
        { id: "jewelry_shop", name: "Luxury Watch & Diamond Vault", sign: "DIAMOND JEWELRY", type: "jewelry_shop", interior: "boutique", x: 82, z: 32, w: 18, h: 14, d: 16, color: 0xa855f7, roof: 0x581c87, style: "boutique" },
        { id: "gun_shop", name: "Xyrox Tactical Gun Shop", sign: "GUN & AMMO SHOP", type: "gun_shop", interior: "gun_shop", x: 165, z: -55, w: 20, h: 12, d: 16, color: 0x475569, roof: 0xef4444, style: "garage" },
        { id: "bank", name: "Xyrox Central Reserve Bank", sign: "XYROX CENTRAL BANK", type: "bank", interior: "bank", x: 46, z: 68, w: 30, h: 24, d: 20, color: 0xf8fafc, roof: 0x065f46, style: "classic" },
        { id: "real_estate", name: "Real Estate & Home Architect HQ", sign: "REAL ESTATE HQ", type: "real_estate", interior: "office", x: 165, z: 45, w: 24, h: 42, d: 18, color: 0x14b8a6, roof: 0x0f172a, style: "skyscraper", helipad: true },
        { id: "mall", name: "Xyrox Mega Glass Mall & Dining", sign: "XYROX MEGA MALL", type: "food_shop", interior: "club", x: -55, z: 82, w: 32, h: 20, d: 20, color: 0xf43f5e, roof: 0x0f172a, style: "showroom" },
        { id: "gov_office", name: "City Hall & License Office", sign: "CITY HALL & GOV", type: "gov_office", interior: "office", x: -165, z: 82, w: 24, h: 22, d: 18, color: 0xf8fafc, roof: 0x0c4a6e, style: "classic" },
        { id: "police_hq", name: "Police, SWAT HQ & Jail", sign: "POLICE HQ", type: "police", interior: "police", x: 46, z: 165, w: 26, h: 18, d: 18, color: 0x1d4ed8, roof: 0x172554, style: "classic" },
        { id: "hospital", name: "Xyrox City Medical Center", sign: "CITY HOSPITAL +", type: "hospital", interior: "hospital", x: 84, z: 165, w: 24, h: 24, d: 18, color: 0xf8fafc, roof: 0xef4444, style: "skyscraper", helipad: true },
        { id: "race_track", name: "Racing City & F1 Pit Arena", sign: "F1 RACING ARENA", type: "race", interior: "garage", x: 165, z: 274, w: 30, h: 14, d: 20, color: 0xc026d3, roof: 0x0f172a, style: "showroom" },
        { id: "club", name: "Beach Resort & Neon Club", sign: "BEACH CLUB", type: "club", interior: "club", x: 275, z: 268, w: 28, h: 15, d: 20, color: 0xdb2777, roof: 0x831843, style: "villa", pool: true },
        { id: "harbor", name: "Delta Marina & Yacht Club", sign: "DELTA YACHT CLUB", type: "fishing", interior: "shop", x: 55, z: -290, w: 28, h: 12, d: 18, color: 0x0284c7, roof: 0x075985, style: "showroom" },
        { id: "bunker", name: "Underground Bunker & Chop Shop", sign: "SECRET BUNKER", type: "bunker", interior: "bunker", x: -375, z: -375, w: 24, h: 10, d: 18, color: 0x3f3f46, roof: 0x18181b, style: "garage" },
        { id: "taxi_hq", name: "Xyrox Yellow Taxi Service HQ (Job)", sign: "XYROX TAXI HQ", type: "taxi_hq", interior: "taxi_hq", x: 165, z: 82, w: 28, h: 13, d: 18, color: 0xfacc15, roof: 0x18181b, style: "taxi_hq" },
        { id: "hq_labs", name: "HQ Labs — Bio-Chemical Research Center", sign: "HQ LABS", type: "hq_labs", interior: "hq_labs", x: -275, z: -55, w: 58, h: 46, d: 38, color: 0x10b981, roof: 0x0f172a, style: "hq_labs", helipad: true },
        { id: "xyrox_space_center", name: "Xyrox Space Center (ISRO • Rockets & Moon)", sign: "XYROX SPACE CENTER", type: "space_center", interior: "space_center", x: 395, z: -310, w: 82, h: 42, d: 56, color: 0xf8fafc, roof: 0x0f172a, style: "space_center", helipad: false },
        { id: "job_hub", name: "City Jobs & Bus Depot Hub", sign: "JOBS & BUS DEPOT", type: "jobs", interior: "office", x: -275, z: 165, w: 24, h: 14, d: 18, color: 0x84cc16, roof: 0x365314, style: "showroom" }
      ]
    },

    // ================= SECOND COUNTRY: LIVING BUSTLING HYPER CITY (19 BUILDINGS + 42 WALKING PEOPLE!) =================
    hyper: {
      id: "hyper",
      name: "HYPER CITY",
      subtitle: "Bustling Futuristic Metropolis • 19 Landmarks, Bus Transit, Park & Turf",
      destRegion: "xyrox",
      destName: "XYROX CITY",
      ticketPrice: 1500,
      landColor: 0x13203b,
      roadLines: [-180, -90, 0, 90, 180],
      zones: [
        { name: "Hyper Core Neon Plaza", x: 0, z: 0, w: 240, d: 240, color: 0x1e1b4b, hex: "#6366f1", mapPrice: 0 },
        { name: "Hyper International Airport", x: 55, z: 270, w: 240, d: 190, color: 0x1e293b, hex: "#38bdf8", mapPrice: 0 },
        { name: "Cyber Palm Coast & Turf", x: 265, z: 100, w: 220, d: 280, color: 0x0f766e, hex: "#14b8a6", mapPrice: 0 },
        { name: "Hyper Park & Tech Forest", x: -280, z: -60, w: 260, d: 340, color: 0x14532d, hex: "#22c55e", mapPrice: 0, forest: true },
        { name: "Hyper Skyline Residences", x: 0, z: -160, w: 340, d: 160, color: 0x312e81, hex: "#818cf8", mapPrice: 0 },
        { name: "Hyper Mega Circuit", x: 250, z: -220, w: 240, d: 220, color: 0x1e293b, hex: "#6366f1", mapPrice: 0 }
      ],
      attractions: {
        park: { x: -245, z: 45, w: 68, d: 68, name: "Hyper Neon Park & Ferris Wheel" },
        zoo:  { x: -245, z: -135, w: 70, d: 70, name: "Hyper Bio-Reserve Wildlife Park" },
        turf: { x: 245, z: 135, w: 64, d: 42, name: "Hyper Neon Football Turf" }
      },
      taxiSpots: [
        { name: "Hyper Int'l Airport", x: 45, z: 214 },
        { name: "Hyper Nexus Spire Plaza", x: 45, z: -18 },
        { name: "Hypercar Mega Showroom", x: -45, z: 68 },
        { name: "Hyper Grand Glass Mall", x: -135, z: 160 },
        { name: "Hyper Neon Park & Wheel", x: -198, z: 45 },
        { name: "Hyper Football Turf", x: 198, z: 135 },
        { name: "Hyper Ocean Sail Resort", x: 240, z: 72 },
        { name: "Hyper Sky Residences", x: 45, z: -112 }
      ],
      busStops: [
        { id: "hbs_airport", name: "Hyper Int'l Airport", x: 12, z: 204, rotY: Math.PI / 2 },
        { id: "hbs_nexus", name: "Hyper Nexus Plaza", x: 12, z: -45, rotY: Math.PI / 2 },
        { id: "hbs_showroom", name: "Hypercar Mega Gallery", x: -12, z: 45, rotY: -Math.PI / 2 },
        { id: "hbs_mall", name: "Hyper Grand Glass Mall", x: -102, z: 135, rotY: -Math.PI / 2 },
        { id: "hbs_hqlabs", name: "Hyper HQ Labs", x: -194, z: -45, rotY: -Math.PI / 2 },
        { id: "hbs_park", name: "Hyper Park & Ferris Wheel", x: -194, z: 45, rotY: -Math.PI / 2 },
        { id: "hbs_turf", name: "Hyper Football Turf", x: 194, z: 135, rotY: Math.PI / 2 }
      ],
      streetParked: [
        { name: "HyperX Neon Concept", color: 0x06b6d4, x: -62, z: 68, rotY: 0.3 },
        { name: "Bugatti Chiron", color: 0x1d4ed8, x: -28, z: 68, rotY: -0.3 },
        { name: "Formula 1 Hyper Racer (NEW)", color: 0xef4444, x: 45, z: -18, rotY: 0 },
        { name: "Tesla Cybertruck (NEW)", color: 0xcbd5e1, x: 64, z: 68, rotY: 0.2 },
        { name: "Cyber Sport Moto", color: 0x38bdf8, x: -135, z: 158, rotY: 0.4 },
        { name: "Porsche 911 GT3 RS (NEW)", color: 0x22c55e, x: 135, z: 158, rotY: -0.2 },
        { name: "Lamborghini Aventador", color: 0xfacc15, x: 22, z: 212, rotY: Math.PI },
        { name: "Hyper Express Bus (NEW)", color: 0xd946ef, x: -45, z: 162, rotY: 0 }
      ],
      buildings: [
        { id: "hyper_airport", name: "Hyper City Grand Int'l Airport", sign: "HYPER INT'L AIRPORT", type: "airport", interior: "airport_terminal", x: 45, z: 245, w: 68, h: 25, d: 36, color: 0x0ea5e9, roof: 0x0c4a6e, style: "airport_mega" },
        { id: "hyper_nexus", name: "HYPER NEXUS SPIRE TOWER", sign: "HYPER NEXUS TOWER", type: "tower", interior: "penthouse", x: 45, z: -45, w: 30, h: 118, d: 30, color: 0x38bdf8, roof: 0xd946ef, style: "tower", spire: true },
        { id: "hyper_twin", name: "Hyper Cyber Twin Towers", sign: "HYPER TWIN TOWERS", type: "real_estate", interior: "office", x: -135, z: -45, w: 36, h: 74, d: 22, color: 0x06b6d4, roof: 0xd946ef, style: "twin_towers", helipad: true },
        { id: "hyper_sail", name: "Hyper Ocean Sail Resort", sign: "HYPER SAIL RESORT", type: "club", interior: "penthouse", x: 240, z: 45, w: 32, h: 68, d: 26, color: 0xf0abfc, roof: 0x38bdf8, style: "sail_hotel", pool: true, helipad: true },
        { id: "hyper_car_hub", name: "Hypercar & Concept Mega Showroom", sign: "HYPERCAR SHOWROOM", type: "car_shop", interior: "showroom", x: -45, z: 45, w: 42, h: 17, d: 26, color: 0x06b6d4, roof: 0x0f172a, style: "mega_showroom" },
        { id: "hyper_bank", name: "Hyper Global Vault Bank", sign: "HYPER VAULT BANK", type: "bank", interior: "bank", x: 45, z: 45, w: 30, h: 24, d: 20, color: 0xd946ef, roof: 0x4a044e, style: "classic" },
        { id: "hyper_villa", name: "Anwar Hyper Stark Glass Mansion (3F • Lift)", sign: "HYPER STARK MANSION", type: "home_vip", interior: "stark_mansion", x: 135, z: -45, w: 34, h: 21, d: 24, color: 0xf8fafc, roof: 0x0f172a, style: "stark_mansion", pool: true, helipad: true, editableOwner: "Anwar Sath" },
        { id: "hyper_fashion", name: "Cyber Fashion & Visor Lab", sign: "CYBER VISOR LAB", type: "dress_shop", interior: "boutique", x: -45, z: -45, w: 22, h: 15, d: 18, color: 0xec4899, roof: 0x831843, style: "boutique" },
        { id: "hyper_guns", name: "Hyper Plasma Armory", sign: "HYPER ARMORY", type: "gun_shop", interior: "gun_shop", x: 135, z: 45, w: 22, h: 14, d: 18, color: 0x334155, roof: 0x38bdf8, style: "garage" },
        { id: "hyper_club", name: "Neon Sky Nightclub & Resort", sign: "NEON SKY CLUB", type: "club", interior: "club", x: 135, z: 135, w: 30, h: 16, d: 22, color: 0xdb2777, roof: 0x38bdf8, style: "villa", pool: true },
        { id: "hyper_jobs", name: "Hyper Corp Jobs & Contracts", sign: "HYPER CORP JOBS", type: "jobs", interior: "office", x: -135, z: 45, w: 24, h: 32, d: 18, color: 0x22c55e, roof: 0x0f172a, style: "skyscraper" },
        // NEW v10.0 HYPER CITY BUILDINGS (Bustling Living Skyline!)
        { id: "hyper_mall", name: "Hyper Grand Glass Mall", sign: "HYPER GRAND MALL", type: "food_shop", interior: "club", x: -135, z: 135, w: 36, h: 24, d: 24, color: 0xf43f5e, roof: 0x0f172a, style: "showroom" },
        { id: "hyper_bus_hq", name: "Hyper Metro Bus Terminal", sign: "HYPER BUS TERMINAL", type: "jobs", interior: "office", x: -45, z: 135, w: 30, h: 16, d: 22, color: 0x0284c7, roof: 0x38bdf8, style: "showroom" },
        { id: "hyper_hospital", name: "Hyper Cyber Medical Center", sign: "HYPER HOSPITAL +", type: "hospital", interior: "hospital", x: 45, z: 135, w: 28, h: 30, d: 22, color: 0xf8fafc, roof: 0xef4444, style: "skyscraper", helipad: true },
        { id: "hyper_res_1", name: "Hyper Sky Residences A", sign: "SKY RESIDENCES A", type: "home_starter", interior: "luxury_villa", x: -45, z: -135, w: 26, h: 48, d: 22, color: 0x38bdf8, roof: 0x0f172a, style: "skyscraper" },
        { id: "hyper_res_2", name: "Hyper Sky Residences B", sign: "SKY RESIDENCES B", type: "home_starter", interior: "luxury_villa", x: 45, z: -135, w: 26, h: 56, d: 22, color: 0x818cf8, roof: 0xfacc15, style: "skyscraper" },
        { id: "hyper_res_3", name: "Hyper Marina Grand Dome", sign: "HYPER MARINA DOME", type: "gov_office", interior: "office", x: 135, z: -135, w: 32, h: 24, d: 26, color: 0xf8fafc, roof: 0x38bdf8, style: "grand_dome" },
        { id: "hyper_tech", name: "Hyper AI Innovation Tower", sign: "HYPER AI TOWER", type: "mobile_shop", interior: "office", x: -135, z: -135, w: 28, h: 52, d: 22, color: 0x14b8a6, roof: 0x0f172a, style: "skyscraper", helipad: true },
        { id: "hyper_stadium", name: "Hyper Neon Grand Stadium", sign: "HYPER ARENA", type: "race", interior: "club", x: 245, z: -135, w: 46, h: 22, d: 34, color: 0xc026d3, roof: 0x38bdf8, style: "stadium" },
        { id: "hyper_hq_labs", name: "Hyper HQ Labs — Bio-Genetics HQ", sign: "HYPER HQ LABS", type: "hq_labs", interior: "hq_labs", x: -245, z: -45, w: 54, h: 48, d: 36, color: 0x10b981, roof: 0x0f172a, style: "hq_labs", helipad: true },
        { id: "hyper_taxi_hq", name: "Hyper Cyber Taxi HQ (Job)", sign: "HYPER TAXI HQ", type: "taxi_hq", interior: "taxi_hq", x: 235, z: -45, w: 28, h: 14, d: 18, color: 0xfacc15, roof: 0x0f172a, style: "taxi_hq" }
      ]
    },

    // ================= THIRD WORLD: THE MOON (LOW LUNAR GRAVITY, EARTHRISE & LUNAR ROVER!) =================
    moon: {
      id: "moon",
      name: "THE MOON",
      subtitle: "1/6th Lunar Gravity • Cratered Highlands • Earthrise & Lunar Base",
      destRegion: "xyrox",
      destName: "XYROX SPACE CENTER",
      ticketPrice: 0,
      landColor: 0x64748b,
      roadLines: [],
      zones: [
        { name: "Tranquility Lunar Landing Zone", x: 0, z: 0, w: 320, d: 320, color: 0x64748b, hex: "#94a3b8", mapPrice: 0 },
        { name: "Xyrox Lunar Outpost Alpha", x: -120, z: -120, w: 240, d: 240, color: 0x475569, hex: "#64748b", mapPrice: 0 }
      ],
      busStops: [],
      taxiSpots: [],
      streetParked: [],
      buildings: []
    },

    // ================= FOURTH WORLD: MYSTERIOUS MINIATURE JUNGLE WORLD (ANT-SIZE ENTRY ONLY!) =================
    miniworld: {
      id: "miniworld",
      name: "MINIATURE JUNGLE",
      subtitle: "Ulta-Pulta Dream Jungle • Sky-Whale • Upside-Down Forest • Reverse Waterfall!",
      destRegion: "xyrox",
      destName: "HOME TREE PORTAL",
      ticketPrice: 0,
      landColor: 0x14532d,
      roadLines: [],
      zones: [
        { name: "Enchanted Mossy Glade & Survival Hut", x: 0, z: 0, w: 130, d: 130, color: 0x15803d, hex: "#10b981", mapPrice: 0 },
        { name: "Ulta-Pulta Surreal Wonderland, Rides & Sky-Islands", x: 0, z: 0, w: 470, d: 470, color: 0x0f766e, hex: "#14b8a6", mapPrice: 0 }
      ],
      busStops: [],
      taxiSpots: [],
      streetParked: [],
      buildings: []
    }
  },

  // Solid 3D Wedge Stunt Ramps (Placed cleanly in open areas!)
  RAMPS: [
    { x: -55, z: 165, w: 14, h: 5.0, d: 22 },
    { x: 165, z: 375, w: 16, h: 6.2, d: 26 },
    { x: 260, z: -165, w: 15, h: 6.0, d: 24 },
    { x: -165, z: 275, w: 14, h: 5.5, d: 24 }
  ],

  // ================= 26 UNIQUE SCULPTED 3D VEHICLES (INCLUDING CITY TRANSIT BUSES!) =================
  VEHICLES: [
    // HYPERCARS & SUPERCARS
    { name: "Bugatti Chiron", price: 3500000, speed: 1.78, color: 0x1d4ed8, cat: "super", shape: "bugatti", spoiler: true },
    { name: "HyperX Neon Concept", price: 6500000, speed: 1.92, color: 0x06b6d4, cat: "super", shape: "bugatti", spoiler: true, neon: true },
    { name: "Lamborghini Aventador", price: 1850000, speed: 1.68, color: 0xfacc15, cat: "super", shape: "lambo", spoiler: true },
    { name: "Ferrari SF90 Stradale", price: 1650000, speed: 1.64, color: 0xdc2626, cat: "super", shape: "ferrari", spoiler: true },
    { name: "Porsche 911 GT3 RS (NEW)", price: 950000, speed: 1.58, color: 0x22c55e, cat: "super", shape: "porsche", spoiler: true },
    { name: "Formula 1 Hyper Racer (NEW)", price: 5200000, speed: 2.05, color: 0xef4444, cat: "super", shape: "f1" },
    { name: "Mustang GT Muscle (NEW)", price: 185000, speed: 1.44, color: 0xf97316, cat: "super", shape: "muscle" },

    // LUXURY, FUTURISTIC SUVS & CITY TRANSIT BUSES
    { name: "Rolls Royce Phantom", price: 1250000, speed: 1.26, color: 0xf8fafc, cat: "suv", shape: "rolls" },
    { name: "Tesla Cybertruck (NEW)", price: 320000, speed: 1.40, color: 0xcbd5e1, cat: "suv", shape: "cybertruck" },
    { name: "G-Wagon Brabus 800", price: 680000, speed: 1.34, color: 0x18181b, cat: "suv", shape: "gwagon" },
    { name: "Range Rover Autobiography", price: 420000, speed: 1.22, color: 0x334155, cat: "suv", shape: "rolls" },
    { name: "Monster Truck 4x4", price: 450000, speed: 1.18, color: 0xea580c, cat: "suv", shape: "monster", monster: true },
    { name: "Xyrox Yellow City Taxi (JOB)", price: 45000, speed: 1.38, color: 0xfacc15, cat: "suv", taxi: true, shape: "taxi" },
    { name: "Hyper Cyber Neon Taxi (JOB)", price: 85000, speed: 1.54, color: 0xfacc15, cat: "suv", taxi: true, neon: true, shape: "taxi" },
    { name: "City Sedan Starter", price: 12000, speed: 1.05, color: 0x94a3b8, cat: "suv", shape: "muscle" },
    { name: "Xyrox Metro City Bus (NEW)", price: 180000, speed: 1.14, color: 0x0284c7, cat: "suv", bus: true, shape: "bus" },
    { name: "Hyper Express Bus (NEW)", price: 240000, speed: 1.24, color: 0xd946ef, cat: "suv", bus: true, shape: "bus", neon: true },

    // MOTORCYCLES & TWO-WHEELERS (2-Seat Pillion + Auto 3D Helmet!)
    { name: "Ducati Panigale V4", price: 95000, speed: 1.58, color: 0xdc2626, cat: "suv", bike: true, bikeStyle: "superbike" },
    { name: "Kawasaki Ninja H2R", price: 125000, speed: 1.66, color: 0x16a34a, cat: "suv", bike: true, bikeStyle: "superbike" },
    { name: "BMW S1000RR M-Sport (NEW)", price: 145000, speed: 1.64, color: 0xf8fafc, cat: "suv", bike: true, bikeStyle: "superbike" },
    { name: "Cyber Sport Moto", price: 185000, speed: 1.72, color: 0x38bdf8, cat: "suv", bike: true, bikeStyle: "superbike", neon: true },
    { name: "Harley Cruiser Chopper (NEW)", price: 85000, speed: 1.34, color: 0x18181b, cat: "suv", bike: true, bikeStyle: "cruiser" },
    { name: "Royal Classic 650 (NEW)", price: 32000, speed: 1.18, color: 0xb45309, cat: "suv", bike: true, bikeStyle: "cruiser" },
    { name: "Electric City Scooter", price: 1500, speed: 0.92, color: 0x06b6d4, cat: "suv", bike: true, bikeStyle: "scooter" },

    // ULTRA-DETAILED AVIATION FLEET & YACHT
    { name: "Luxury Executive Helicopter", price: 4500000, speed: 1.64, color: 0x0ea5e9, cat: "air", heli: true, heliStyle: "luxury" },
    { name: "Stealth Tactical Chopper (NEW)", price: 8500000, speed: 1.82, color: 0x18181b, cat: "air", heli: true, heliStyle: "stealth" },
    { name: "Gulfstream VIP Private Jet", price: 15000000, speed: 2.38, color: 0xf8fafc, cat: "air", jet: true, jetStyle: "business" },
    { name: "F-22 Supersonic Fighter (NEW)", price: 25000000, speed: 2.85, color: 0x475569, cat: "air", jet: true, jetStyle: "fighter" },
    { name: "Luxury Superyacht", price: 8500000, speed: 1.34, color: 0xf8fafc, cat: "boat", shape: "yacht" }
  ],

  WEAPONS: [
    { id: "fists", name: "FISTS", price: 0, range: 7.5, force: 1.5, cooldown: 20, explosive: false },
    { id: "pistol", name: "PISTOL", price: 2500, range: 70, force: 2.1, cooldown: 15, explosive: false },
    { id: "ak47", name: "AK-47", price: 12000, range: 92, force: 2.4, cooldown: 7, explosive: false },
    { id: "rpg", name: "RPG-7", price: 45000, range: 120, force: 5.0, cooldown: 44, explosive: true }
  ],

  DRESSES: [
    { name: "Billionaire 24K Gold Suit", price: 25000, color: "#facc15" },
    { name: "Hyper Neon Cyber Jacket", price: 18000, color: "#06b6d4" },
    { name: "Royal Black Tuxedo", price: 12000, color: "#1e293b" },
    { name: "Street Racing Red Jacket", price: 4500, color: "#ef4444" },
    { name: "Emerald Executive Blazer", price: 15000, color: "#10b981" }
  ],

  GLASSES: [
    { id: "aviator", name: "Gold Aviator Shades", price: 2000, lensHex: 0x0f172a, frameHex: 0xfacc15, desc: "Classic gold-rimmed dark aviators (FPS lens view)" },
    { id: "cyber", name: "Hyper Neon Visor", price: 6500, lensHex: 0x06b6d4, frameHex: 0x38bdf8, desc: "Futuristic cyan HUD visor (FPS neon tint)" },
    { id: "classic", name: "Matte Black Wayfarer", price: 1200, lensHex: 0x09090b, frameHex: 0x18181b, desc: "Clean street sunglasses" },
    { id: "gold", name: "Royal Clear Gold Rim", price: 4500, lensHex: 0xfef08a, frameHex: 0xf59e0b, desc: "Luxury transparent executive glasses" },
    { id: "cateye", name: "Rose Cat-Eye Shades", price: 3200, lensHex: 0xec4899, frameHex: 0xf9a8d4, desc: "Stylish designer rose-gold cat-eye frames" },
    { id: "none", name: "No Glasses (Clear Face)", price: 0, lensHex: 0, frameHex: 0, desc: "Remove eyewear to show full clear face" }
  ],

  STOCKS: [
    { symbol: "ANWR", name: "Anwar Global Holdings", base: 1480 },
    { symbol: "HYPR", name: "Hyper City Aero Corp", base: 920 },
    { symbol: "XYRX", name: "Xyrox Tech Corp", base: 440 },
    { symbol: "XBTC", name: "Xyrox Crypto Coin", base: 71500 }
  ]
};
