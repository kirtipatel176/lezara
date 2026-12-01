export interface TrainingService {
  id: string;
  name: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  whatItIncludes: string[];
  suitableFor: string;
  equipmentUsed: string[];
  coachingAvailable: string;
  feeStructure: "Included in all memberships" | "Optional personal coaching package";
  image: string;
  experienceLevel: "All Levels" | "Beginner Friendly" | "Intermediate to Advanced" | "Custom";
}

export const trainingServices: TrainingService[] = [
  {
    id: "strength-training",
    name: "Strength Training",
    tagline: "Foundational Compound Strength",
    shortDesc: "Progressive overload, skeletal density, and compound strength development.",
    fullDesc:
      "A periodized, science-backed approach centered around compound multi-joint movements (squat, bench press, deadlift, overhead press) complemented by targeted accessory work. Designed to build functional strength and lean muscle without joint pain.",
    whatItIncludes: [
      "Barbell biomechanics and squat cage setup",
      "Progressive overload load-charting guidance",
      "Accessory assistance for posture and joint balance",
      "Spotting and safety catch protocol instruction",
    ],
    suitableFor: "Anyone wanting a structured, measurable way to get stronger, improve bone density, and build physical resilience.",
    equipmentUsed: ["Olympic power cages", "Calibrated bumper plates", "Barbells", "Dumbbells", "Heavy-duty benches"],
    coachingAvailable: "Complimentary floor coach technique instruction, pin adjustments, and safety spotting.",
    feeStructure: "Included in all memberships",
    image: "/images/programs/program-strength.jpg",
    experienceLevel: "All Levels",
  },
  {
    id: "cardio-training",
    name: "Cardio Training",
    tagline: "Aerobic Capacity & Stamina",
    shortDesc: "Structured cardiovascular training combining steady-state aerobic base work with interval pacing.",
    fullDesc:
      "Engineered cardiovascular routines combining steady-state aerobic base work (Zone 2) with interval sessions. Calibrated on commercial shock-absorbing treadmills, assault bikes, and rowing ergometers to build stamina without joint stress.",
    whatItIncludes: [
      "Target heart-rate zone calibration for your age",
      "Low-impact aerobic base building protocols",
      "Interval pacing on ergometers and assault bikes",
      "Breathing mechanics and recovery tracking",
    ],
    suitableFor: "Members aiming to build all-day stamina, improve resting heart rate, and maintain lifelong cardiovascular vitality.",
    equipmentUsed: ["Shock-absorbing treadmills", "Concept2 rowers", "Assault AirBikes", "Upright cycles"],
    coachingAvailable: "Heart-rate target pacing setup and equipment orientation by floor trainers.",
    feeStructure: "Included in all memberships",
    image: "/images/programs/program-cardio.jpg",
    experienceLevel: "All Levels",
  },
  {
    id: "general-fitness",
    name: "General Fitness & Health",
    tagline: "Everyday Vitality & Movement",
    shortDesc: "Balanced full-body movement patterns designed for longevity, daily energy, and joint ease.",
    fullDesc:
      "A well-rounded program structured for everyday adults seeking balanced physical conditioning. Combines light resistance, core stabilization, and flexibility work to counteract the physical toll of desk jobs and sedentary routines.",
    whatItIncludes: [
      "Full kinetic-chain movement conditioning",
      "Core stability and spine-sparing protocols",
      "Dynamic warm-up and post-workout mobility sequences",
      "Sustainable weekly habit schedule",
    ],
    suitableFor: "Desk workers, parents, and adults looking to stay active, energetic, and completely pain-free.",
    equipmentUsed: ["Selectorized pin machines", "Resistance bands", "Light dumbbells", "Stretching mats"],
    coachingAvailable: "Guided posture walkthroughs and friendly assistance whenever you visit.",
    feeStructure: "Included in all memberships",
    image: "/images/programs/program-beginner.jpg",
    experienceLevel: "Beginner Friendly",
  },
  {
    id: "muscle-development",
    name: "Muscle Development (Hypertrophy)",
    tagline: "Targeted Hypertrophy & Symmetry",
    shortDesc: "Biomechanical isolation and targeted volume programming for balanced muscle growth.",
    fullDesc:
      "Structured hypertrophy training utilizing converging/diverging pin-loaded stations, cable crossovers, and dumbbell banks. Optimizes time-under-tension and metabolic volume to sculpt balanced physique without overtraining connective tissues.",
    whatItIncludes: [
      "Targeted muscle group split programming (Push/Pull/Legs or Upper/Lower)",
      "Time-under-tension and controlled eccentric execution",
      "Mind-muscle connection coaching on selectorized machines",
      "Progressive volume logging",
    ],
    suitableFor: "Individuals seeking muscle tone, physical definition, and aesthetic structural balance.",
    equipmentUsed: ["Selectorized pin stations", "Adjustable cable crossovers", "Dumbbells", "Incline leg press"],
    coachingAvailable: "Form adjustments and machine setup demonstration by floor coaches.",
    feeStructure: "Included in all memberships",
    image: "/images/facilities/strength-zone.jpg",
    experienceLevel: "Intermediate to Advanced",
  },
  {
    id: "weight-management",
    name: "Weight Management & Fat Loss",
    tagline: "Metabolic Conditioning & Conditioning",
    shortDesc: "Metabolic circuits that elevate calorie expenditure while safeguarding lean muscle tissue.",
    fullDesc:
      "Combines moderate-intensity resistance training with high-output metabolic intervals. This optimizes Excess Post-exercise Oxygen Consumption (EPOC), helping you burn energy efficiently while maintaining muscle tone and metabolic rate.",
    whatItIncludes: [
      "Circuit resistance pacing with minimal rest intervals",
      "Body composition biometric monitoring",
      "Complimentary sustainable lifestyle nutrition guide",
      "Sustainable calorie burn without extreme fasting",
    ],
    suitableFor: "Members targeting steady, sustainable fat reduction, improved metabolism, and body composition changes.",
    equipmentUsed: ["Sled turf track", "Kettlebells", "Assault bikes", "Dumbbells", "Bodyweight stations"],
    coachingAvailable: "Biometric progress check-ins and circuit pacing supervision.",
    feeStructure: "Included in all memberships",
    image: "/images/programs/program-fatloss.jpg",
    experienceLevel: "Beginner Friendly",
  },
  {
    id: "personal-training",
    name: "1-on-1 Personal Coaching",
    tagline: "Dedicated Mentorship & Accountability",
    shortDesc: "Dedicated personal mentorship, individualized programming, and direct floor accountability.",
    fullDesc:
      "Work directly with a certified master coach on the gym floor and private studio. Every single workout is mapped to your unique orthopedic history, biometric assessment, and personal timeline, ensuring accelerated progress with zero guesswork.",
    whatItIncludes: [
      "Comprehensive movement screening and postural assessment",
      "Custom weekly progressive training roadmap",
      "100% dedicated floor coaching and technique supervision every session",
      "Continuous habit and nutritional accountability",
    ],
    suitableFor: "Busy professionals, complete beginners needing close supervision, post-rehab lifters, or athletes targeting personal milestones.",
    equipmentUsed: ["Full access to entire facility", "Private functional assessment tools", "Olympic platforms"],
    coachingAvailable: "Dedicated 1-on-1 coach by your side for every repetition.",
    feeStructure: "Optional personal coaching package",
    image: "/images/programs/program-pt.jpg",
    experienceLevel: "Custom",
  },
  {
    id: "functional-training",
    name: "Functional Movement & Mobility",
    tagline: "Multi-Planar Agility & Joint Freedom",
    shortDesc: "Multi-planar agility, joint restoration, and real-world athletic movement on the sprint turf.",
    fullDesc:
      "Modern sedentary life creates stiff hips, rounded shoulders, and compromised rotational power. This service restores multi-planar kinetic chains through dynamic kettlebell work, sled pushes, rotational medicine balls, and active mobility drills.",
    whatItIncludes: [
      "Sprint turf weighted sled dynamics",
      "Rotational core and hip mobility sequences",
      "Multi-planar functional drills with kettlebells and straps",
      "Spinal decompressions and joint opening protocols",
    ],
    suitableFor: "Desk workers, adults seeking pain-free movement, and anyone wanting agile athleticism.",
    equipmentUsed: ["20m sprint turf", "Weighted sleds", "Kettlebells", "Suspension straps", "Plyo boxes"],
    coachingAvailable: "Coaches demonstrate proper hip hinge, rotational mechanics, and turf safety.",
    feeStructure: "Included in all memberships",
    image: "/images/programs/program-functional.jpg",
    experienceLevel: "Beginner Friendly",
  },
];
