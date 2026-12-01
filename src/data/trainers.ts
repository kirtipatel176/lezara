export interface TrainerDetail {
  id: string;
  name: string;
  role: string;
  experience: string;
  certifications: string[];
  education: string;
  specializations: string[];
  bio: string;
  philosophy: string;
  languages: string[];
  availability: string;
  image: string;
}

export const clubTrainers: TrainerDetail[] = [
  {
    id: "meet-patel",
    name: "Meet Patel",
    role: "Head Strength & Conditioning Coach",
    experience: "7+ Years Dedicated Coaching Experience",
    certifications: [
      "CSCS (Certified Strength & Conditioning Specialist) - NSCA",
      "ACE Certified Personal Trainer (American Council on Exercise)",
      "CPR / AED & First Aid Certified",
    ],
    education: "Bachelor of Physical Education & Sports Science",
    specializations: [
      "Barbell Compound Biomechanics",
      "Hypertrophy Periodization",
      "Powerlifting Technique",
      "Injury Prevention & Load Management",
    ],
    bio: "Meet approaches strength training as a precise discipline. Over his 7 years on the training floor, he has coached hundreds of lifters in Kapadvanj from their first empty barbell deadlift to remarkable personal bests, always emphasizing immaculate spinal alignment and patient progression.",
    philosophy: "Lift with precision today so you can lift strong for decades to come.",
    languages: ["Gujarati", "Hindi", "English"],
    availability: "Morning (6:00 AM – 11:30 AM) & Evening (4:30 PM – 9:30 PM)",
    image: "/images/trainers/trainer-1.jpg",
  },
  {
    id: "ananya-sharma",
    name: "Ananya Sharma",
    role: "Functional Movement & Rehabilitation Specialist",
    experience: "5+ Years Dedicated Coaching Experience",
    certifications: [
      "ACE Certified Personal Trainer",
      "Postural Restoration & Corrective Exercise Specialist (CES)",
      "Kettlebell Athletics Level 1 Certified Coach",
    ],
    education: "Diploma in Kinesiology & Exercise Rehabilitation",
    specializations: [
      "Postural Realignment (Desk-work restoration)",
      "Rotational Core Health",
      "Ankle & Hip Kinetic Mobility",
      "Joint-Friendly Functional Circuits",
    ],
    bio: "Ananya specializes in helping members move without stiffness. She bridges the gap between physical therapy and gym training, using multi-planar exercises, kettlebells, and dynamic stretches to relieve chronic lower-back and neck fatigue.",
    philosophy: "When movement feels good, consistency happens effortlessly.",
    languages: ["Hindi", "Gujarati", "English"],
    availability: "Morning (7:00 AM – 12:00 PM) & Evening (5:00 PM – 9:00 PM)",
    image: "/images/trainers/trainer-2.jpg",
  },
  {
    id: "rahul-varma",
    name: "Rahul Varma",
    role: "High-Performance Conditioning & HIIT Coach",
    experience: "6+ Years Dedicated Coaching Experience",
    certifications: [
      "NSCA Certified Personal Trainer",
      "Cross-Conditioning Master Trainer Certificate",
      "Sports Nutrition & Recovery Specialist",
    ],
    education: "B.Sc. in Sports & Exercise Physiology",
    specializations: [
      "Aerobic Threshold (Zone 2) Conditioning",
      "Sprint Turf & Sled Dynamics",
      "Calisthenics & Bodyweight Agility",
      "Metabolic Fat Loss Programming",
    ],
    bio: "Energetic, patient, and highly observant, Rahul takes the guesswork out of cardio and endurance. He designs high-output workouts that challenge your heart and lungs without pounding your knees, ensuring high calorie expenditure with zero burnout.",
    philosophy: "Pacing is the secret. Build your aerobic engine one disciplined interval at a time.",
    languages: ["Gujarati", "Hindi", "English"],
    availability: "Morning (6:00 AM – 11:00 AM) & Evening (4:00 PM – 10:00 PM)",
    image: "/images/trainers/trainer-3.jpg",
  },
  {
    id: "priya-trivedi",
    name: "Priya Trivedi",
    role: "Women's Fitness & Lifestyle Nutrition Advisor",
    experience: "4+ Years Dedicated Coaching Experience",
    certifications: [
      "ISSA Certified Fitness Coach",
      "Certified Sports & Lifestyle Nutritionist",
      "Female Biomechanics & Postnatal Exercise Specialist",
    ],
    education: "Bachelor of Science in Food Science & Nutrition",
    specializations: [
      "Women's Strength & Muscle Toning",
      "Sustainable Habit Architecture (No crash dieting)",
      "Beginner Gym Onboarding",
      "Hormone-Friendly Resistance Training",
    ],
    bio: "Priya is passionate about helping women conquer gym intimidation and discover the profound life benefits of lifting weights. She pairs safe, progressive resistance coaching with practical nutrition strategies that fit realistic family schedules in Kapadvanj.",
    philosophy: "You do not need to starve or exhaust yourself to build a strong, healthy body.",
    languages: ["Gujarati", "Hindi", "English"],
    availability: "Morning (7:30 AM – 12:30 PM) & Evening (4:30 PM – 8:30 PM)",
    image: "/images/trainers/trainer-4.jpg",
  },
];
