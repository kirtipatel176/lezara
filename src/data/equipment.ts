export interface EquipmentItem {
  id: string;
  name: string;
  category: "cardio" | "strength" | "free-weights" | "functional" | "amenities";
  categoryLabel: string;
  image: string;
  shortDesc: string;
  visitorNote: string;
  specs: string[];
}

export const equipmentCategories = [
  { id: "all", label: "All Equipment & Amenities" },
  { id: "cardio", label: "Cardio Equipment" },
  { id: "strength", label: "Strength Equipment" },
  { id: "free-weights", label: "Free Weights" },
  { id: "functional", label: "Functional Training" },
  { id: "amenities", label: "Amenities" },
] as const;

export const equipmentCatalog: EquipmentItem[] = [
  // Cardio Equipment
  {
    id: "cardio-treadmills",
    name: "Commercial Shock-Absorbing Treadmills",
    category: "cardio",
    categoryLabel: "Cardio Equipment",
    image: "/images/facilities/cardio-deck.jpg",
    shortDesc: "Commercial running decks with orthopaedic multi-ply running belts designed to eliminate impact stress on ankle and knee joints.",
    visitorNote: "Equipped with telemetry heart-rate monitors, customizable gradient inclines, and continuous high-velocity cooling fans.",
    specs: ["4.0 HP AC continuous drive", "Up to 15% incline", "Orthopaedic multi-ply deck cushioning"],
  },
  {
    id: "cardio-assault-bikes",
    name: "Assault AirBikes & Upright Cycles",
    category: "cardio",
    categoryLabel: "Cardio Equipment",
    image: "/images/programs/program-cardio.jpg",
    shortDesc: "Dual-action wind-resistance bikes that recruit upper and lower limbs simultaneously for low-impact Zone 2 or anaerobic intervals.",
    visitorNote: "Ideal for warm-ups, cross-training, and safe cardiovascular conditioning without knee torque.",
    specs: ["Heavy-duty steel fan blade", "Infinite progressive resistance", "Polar & Garmin chest strap compatible"],
  },
  {
    id: "cardio-rowers",
    name: "Concept2 Air Resistance Ergometers",
    category: "cardio",
    categoryLabel: "Cardio Equipment",
    image: "/images/gallery/equipment-2.jpg",
    shortDesc: "Precision flywheel rowing machines that engage 86% of the body's muscular system in a smooth, continuous kinetic stroke.",
    visitorNote: "Coaches demonstrate correct hip hinge and catch mechanics to safeguard lower backs.",
    specs: ["Air resistance damper 1-10", "Precision PM5 telemetry monitor", "Ergonomic 10-degree handle angle"],
  },

  // Strength Equipment
  {
    id: "strength-pin-selected",
    name: "Pin-Loaded Selectorized Stations",
    category: "strength",
    categoryLabel: "Strength Equipment",
    image: "/images/facilities/strength-zone.jpg",
    shortDesc: "Ergonomically tuned pin-loaded machines including Chest Press, Lat Pulldown, Seated Row, Pec Fly, Leg Extension, and Seated Hamstring Curl.",
    visitorNote: "Features simple pin increments, easy seat height pneumatics, and printed biomechanical muscle activation diagrams.",
    specs: ["Converging & diverging axis geometry", "Machined steel weight stacks", "Padded high-density contoured support"],
  },
  {
    id: "strength-plate-loaded",
    name: "Heavy-Duty 45° Incline Leg Press & Hack Squat",
    category: "strength",
    categoryLabel: "Strength Equipment",
    image: "/images/gallery/equipment-3.jpg",
    shortDesc: "Linear bearing plate-loaded leg stations capable of handling heavy compound lower-body training with dual safety catch locks.",
    visitorNote: "Enables lifters to safely overload quads and glutes with zero compressive spinal load.",
    specs: ["Oversized diamond-plate foot platform", "Linear bearing guide rods", "450kg plate rating with safety stoppers"],
  },
  {
    id: "strength-cable-crossover",
    name: "Dual-Stack Adjustable Cable Crossover Towers",
    category: "strength",
    categoryLabel: "Strength Equipment",
    image: "/images/facilities/strength-zone.jpg",
    shortDesc: "Multi-position cable station equipped with high, low, and mid-height swivel pulleys for unlimited isolated rotational and functional angles.",
    visitorNote: "Fitted with multi-grip chin-up handles, tricep ropes, D-handles, and ankle straps.",
    specs: ["Dual 100kg weight stacks with 2:1 ratio", "36-position laser-cut vertical columns", "Smooth aircraft-grade cables"],
  },

  // Free Weights
  {
    id: "freeweights-dumbbells",
    name: "Precision Urethane Dumbbell Bank (2.5kg – 50kg)",
    category: "free-weights",
    categoryLabel: "Free Weights",
    image: "/images/facilities/free-weights.jpg",
    shortDesc: "Full sequential run of commercial urethane dumbbells in 2.5kg increments with hard-chrome knurled ergonomic handles.",
    visitorNote: "Never wait for weights—paired with four heavy-duty multi-angle adjustable incline/flat benches.",
    specs: ["Solid steel core with virgin urethane casing", "Laser-engraved metric weight marks", "Odour-free and non-marking"],
  },
  {
    id: "freeweights-cages",
    name: "Olympic Power Cages & Bumper Plates",
    category: "free-weights",
    categoryLabel: "Free Weights",
    image: "/images/gallery/equipment-1.jpg",
    shortDesc: "Commercial 3x3 gauge power cages with magnetic J-cups, heavy safety flip-down spotter arms, and calibrated Olympic competition barbells.",
    visitorNote: "Accommodates heavy squats, overhead presses, and bench presses with complete safety for solo lifters.",
    specs: ["Calibrated 50mm Olympic barbells", "Color-coded high-density bumper plates", "Solid rubber lifting platform foundation"],
  },

  // Functional Training
  {
    id: "functional-turf",
    name: "20-Metre High-Density Sprint Turf & Sled Track",
    category: "functional",
    categoryLabel: "Functional Training",
    image: "/images/facilities/functional-turf.jpg",
    shortDesc: "Dedicated multi-lane artificial turf corridor designed for weighted push sleds, sprints, lateral bounds, and walking lunges.",
    visitorNote: "Provides joint-friendly shock absorption and authentic multidirectional traction.",
    specs: ["Heavy steel push/pull sled with weight horns", "Impact-absorbing rubber underlay", "20-metre marked track"],
  },
  {
    id: "functional-kettlebells",
    name: "Competition Kettlebells & Conditioning Gear",
    category: "functional",
    categoryLabel: "Functional Training",
    image: "/images/programs/program-functional.jpg",
    shortDesc: "Cast-iron and competition kettlebells ranging from 4kg to 32kg, heavy battle ropes, plyometric boxes, and suspension trainers.",
    visitorNote: "Coaches supervise proper hip hinge mechanics, clean swings, and core posture.",
    specs: ["4kg to 32kg kettlebells", "15-metre commercial battle ropes", "Soft multi-sided plyo boxes"],
  },

  // Other Amenities
  {
    id: "amenity-lockers-showers",
    name: "Executive Changing Rooms & Hot Showers",
    category: "amenities",
    categoryLabel: "Amenities",
    image: "/images/facilities/recovery-steam.jpg",
    shortDesc: "Private, hygienic male and female changing suites with day lockers, rainfall showers, and grooming mirrors.",
    visitorNote: "Complimentary access for all active club members. Daily sanitization protocols maintained.",
    specs: ["Hot & cold continuous water pressure", "Digital keycode day lockers", "Spacious dry grooming zones"],
  },
  {
    id: "amenity-parking-climate",
    name: "Covered Parking, AC & UV Hydration",
    category: "amenities",
    categoryLabel: "Amenities",
    image: "/images/gallery/interior-1.jpg",
    shortDesc: "Climate-controlled training floors with high-volume industrial ceiling air circulators, touchless filtered UV water stations, and covered ground parking.",
    visitorNote: "Easy elevator access from the parking level directly to the training floors.",
    specs: ["Daikin commercial VRV air conditioning", "Touchless multi-stage RO + UV water bar", "Dedicated bike & car parking bays"],
  },
];
