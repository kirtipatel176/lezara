export interface FacilityDetail {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  equipmentList: string[];
  specifications: string[];
}

export const clubFacilities: FacilityDetail[] = [
  {
    id: "strength-floor",
    name: "Biomechanical Strength Floor",
    category: "Resistance & Hypertrophy",
    headline: "Commercial-grade pin-loaded and plate-loaded engineering",
    description:
      "Our main resistance floor features biomechanically calibrated equipment engineered to follow the body's natural joint arc. This ensures maximum muscle recruitment while minimizing joint wear and tear.",
    image: "/images/facilities/strength-zone.jpg",
    equipmentList: [
      "Plate-loaded ISO-lateral chest and shoulder presses",
      "Commercial dual-cable crossovers with multi-pulley height adjusters",
      "Selectorized lat pulldowns and seated cable row stations",
      "Seated leg press and 45-degree angled hack squat",
      "Lying and seated hamstring curl stations with knee alignment axis",
      "Plate-loaded belt squat machine for spine-sparing lower body development",
    ],
    specifications: [
      "Weight stack tolerances within 1.5% accuracy",
      "Independent arm movement for muscular balance",
      "Ergonomic contoured pads with medical-grade high-density foam",
    ],
  },
  {
    id: "free-weights",
    name: "Olympic Free Weights Enclave",
    category: "Compound Strength",
    headline: "Heavy steel, calibrated bumper plates, and safety power cages",
    description:
      "Dedicated to foundational compound movements: squats, bench presses, overhead presses, and deadlifts. Built on high-impact rubberized platforms with integrated safety catches for lifters of all experience tiers.",
    image: "/images/facilities/free-weights.jpg",
    equipmentList: [
      "Heavy-duty power cages with safety spotter arms and chin-up grips",
      "Olympic competition barbells (20kg mens & 15kg womens calibrated bars)",
      "Olympic rubber bumper plate sets (1.25kg to 25kg pairs)",
      "Urethane round-head dumbbell bank extending from 2.5kg to 50kg in 2.5kg increments",
      "Multiple adjustable flat, incline, and decline commercial benches",
      "Dedicated deadlift platform with shock-absorbent drop mats",
    ],
    specifications: [
      "30mm heavy-gauge steel construction",
      "Non-slip knurled grip barbells with dual ring markings",
      "Zero bounce high-density bumper plates",
    ],
  },
  {
    id: "cardio-deck",
    name: "High-Performance Cardio Deck",
    category: "Endurance & Heart Health",
    headline: "Telemetry-equipped cardiovascular machines with joint cushioning",
    description:
      "A bright, naturally illuminated cardio deck featuring commercial-grade treadmills, cross-trainers, assault bikes, and rowers. Each unit features heart-rate telemetry to keep workouts in your target zone.",
    image: "/images/facilities/cardio-deck.jpg",
    equipmentList: [
      "Commercial treadmills with multi-zone impact-reduction decks",
      "Low-impact elliptical cross-trainers with stride adjusters",
      "Concept2 air resistance rowing machines",
      "Assault air bikes for high-intensity interval conditioning",
      "Recumbent and upright magnetic resistance stationary cycles",
    ],
    specifications: [
      "Wireless heart-rate monitor synchronization",
      "Real-time calorie, wattage, and split-time telemetry",
      "Dedicated high-speed ceiling fans and dedicated airflow zones",
    ],
  },
  {
    id: "functional-turf",
    name: "Sprint Turf & Agility Arena",
    category: "Functional Fitness & Agility",
    headline: "20-metre high-density sprint track for athletic movement",
    description:
      "Designed for multi-planar athletic training, dynamic warmups, sled pushing, and high-energy conditioning. Eliminates joint stress associated with hard concrete surfaces.",
    image: "/images/facilities/functional-turf.jpg",
    equipmentList: [
      "20-metre dual-lane sprint turf track",
      "Heavy-duty weighted push/pull prowler sleds with low & high horns",
      "Cast iron kettlebell sets ranging from 4kg to 32kg",
      "Heavy battle ropes and slam balls (4kg to 15kg)",
      "High-density soft foam plyometric jump boxes (safe for shins)",
      "Agility ladders, resistance bands, and suspension trainers",
    ],
    specifications: [
      "Commercial turf with shock-absorbent underlayment",
      "Marked 5-metre distance lines for shuttle intervals",
      "Wide open layout for unimpeded movement flow",
    ],
  },
  {
    id: "private-studio",
    name: "Private Coaching Studio",
    category: "Personal Training",
    headline: "Quiet, dedicated space for posture screening and 1-on-1 coaching",
    description:
      "A private training studio separated from the main floor, utilized for initial client assessments, postural restoration, rehabilitation drills, and personalized 1-on-1 sessions.",
    image: "/images/facilities/pt-studio.jpg",
    equipmentList: [
      "Full-length biomechanical movement grid wall mirror",
      "Mobility accessories: trigger point foam rollers and lacrosse balls",
      "Adjustable pulley cable station and light free weights",
      "Pilates resistance bands and stretching mats",
    ],
    specifications: [
      "Private environment for clients seeking discretion",
      "Integrated audio system for focused session pacing",
    ],
  },
  {
    id: "amenities-hygiene",
    name: "Locker Suites & Hygiene Amenities",
    category: "Comfort & Recovery",
    headline: "Immaculate changing suites, digital lockers, and steam therapy",
    description:
      "We treat hygiene and member comfort as foundational pillars. Clean changing facilities, secure personal lockers, hot/cold showers, and hot stone steam baths.",
    image: "/images/facilities/lockers-steam.jpg",
    equipmentList: [
      "Digital passcode day lockers with interior phone charging ports",
      "Private shower suites with instant hot water systems",
      "Hot stone steam bath facility for post-workout muscle relaxation",
      "Filtered UV drinking water hydration stations",
      "Modern vanity mirrors with professional hair dryers",
    ],
    specifications: [
      "Cleaned and sanitized on continuous scheduled cycles throughout the day",
      "Medical-grade air filtration and multi-directional exhaust ventilation",
      "Separate dedicated male and female changing wings",
    ],
  },
];

export const hygienePractices = [
  {
    title: "Continuous Sanitization Schedule",
    description: "Equipment contact touchpoints, dumbbell handles, and machine benches are wiped with certified antibacterial solution throughout each shift.",
  },
  {
    title: "High-Airflow Ventilation",
    description: "The club utilizes commercial multi-point exhaust fans and dedicated intake filtration to cycle fresh air through the entire 5,000 sq. ft facility continuously.",
  },
  {
    title: "Scheduled Maintenance Cycles",
    description: "Every pulley cable, selector pin, bolt, and treadmill motor undergoes weekly certified safety inspections to prevent downtime and ensure lifter safety.",
  },
  {
    title: "Clean Footwear Protocol",
    description: "Members are required to use clean, indoor-only training shoes on the gym floor to maintain pristine turf, platforms, and rubber flooring.",
  },
];
