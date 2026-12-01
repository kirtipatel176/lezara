export interface TransformationStory {
  id: string;
  name: string;
  profession: string;
  membershipDuration: string;
  focusArea: string;
  trainingApproach: string;
  strengthMilestone: string;
  vitalityMilestone: string;
  verifiedProgress: string;
  story: string;
  image: string;
}

export const memberTransformations: TransformationStory[] = [
  {
    id: "dr-hardik",
    name: "Dr. Hardik Shah",
    profession: "Physician & Kapadvanj Resident",
    membershipDuration: "14 Months at Le Zara",
    focusArea: "Joint Longevity & Postural Health",
    trainingApproach: "Compound barbell biomechanics, glute activation, and posterior chain restoration.",
    strengthMilestone: "Empty bar to 90kg deadlift with perfect spinal alignment",
    vitalityMilestone: "Completely eliminated chronic lumbar fatigue from 8-hour surgeries",
    verifiedProgress: "Resting BP dropped from 138/88 to 118/76; +4kg functional lean muscle",
    story:
      "As a practicing physician, my work involves hours standing in operative theaters and consulting rooms. When I joined Le Zara, my primary objective was not bodybuilding—it was joint preservation. Coach Meet introduced me to proper hip hinge mechanics and glute activation. Today, my posture is upright, my endurance is double what it was, and I have zero lower back discomfort. It is the best preventive medicine I could prescribe for myself.",
    image: "/images/testimonials/member-1.jpg",
  },
  {
    id: "pooja-patel",
    name: "Pooja Patel",
    profession: "High School Educator",
    membershipDuration: "9 Months at Le Zara",
    focusArea: "Sustainable Fat Loss & Confidence",
    trainingApproach: "Full-body metabolic circuits, dumbbell goblet squats, and progressive walking.",
    strengthMilestone: "Transitioned from 2kg dumbbells to 16kg goblet squats",
    vitalityMilestone: "Sustained high energy throughout long teaching and standing hours",
    verifiedProgress: "12 kg sustainable fat loss over 9 months without restrictive fasting",
    story:
      "I was genuinely anxious before walking into a gym for the first time. Gyms often feel like loud, intimidating spaces meant only for bodybuilders. At Le Zara, the environment was completely the opposite—dignified, respectful, and encouraging. Coach Priya taught me machine mechanics and helped me establish sustainable nutritional habits without crash dieting. I feel lighter, stronger, and more confident in my own skin.",
    image: "/images/testimonials/member-2.jpg",
  },
  {
    id: "jignesh-desai",
    name: "Jignesh Desai",
    profession: "Local Business Owner",
    membershipDuration: "2 Years at Le Zara",
    focusArea: "Cardiovascular Health & Stress Management",
    trainingApproach: "Zone 2 aerobic base conditioning, power rack squats, and turf sled intervals.",
    strengthMilestone: "120kg squat & deadlift executed with consistent form",
    vitalityMilestone: "Maintained a consistent 6:30 AM morning workout habit for 24 months",
    verifiedProgress: "Resting heart rate decreased from 82 bpm to 66 bpm; -9cm waist circumference",
    story:
      "Managing a business comes with non-stop mental stress. My 6:30 AM workout at Le Zara has become the anchor of my day. The equipment is top-tier commercial grade, the air is clean, and there is never any waiting around for squat racks. The coaches pay real attention to your lifting technique without trying to upsell unnecessary supplements.",
    image: "/images/testimonials/member-3.jpg",
  },
  {
    id: "nidhi-vaghela",
    name: "Nidhi Vaghela",
    profession: "Chartered Accountant",
    membershipDuration: "6 Months at Le Zara",
    focusArea: "Functional Mobility & Scapular Stability",
    trainingApproach: "Scapular retraction drills, kettlebell swings, and suspension strap core work.",
    strengthMilestone: "Achieved 5 unassisted chin-ups from a dead hang",
    vitalityMilestone: "Overcame 3 years of chronic workstation neck stiffness within 6 weeks",
    verifiedProgress: "Noticeable improvement in sleep continuity and midday energy during tax season",
    story:
      "Sitting in front of three monitors during tax season left my shoulders permanently knotted. Coach Ananya designed a functional mobility and scapular strengthening protocol that worked wonders within four weeks. Working out here feels like an international studio experience in Kapadvanj.",
    image: "/images/testimonials/member-4.jpg",
  },
];

export const progressCategories = [
  {
    title: "Strength & Joint Milestones",
    description: "Members mastering functional compound movements, correcting years of desk posture, and regaining spinal integrity without injury.",
  },
  {
    title: "Cardiorespiratory Stamina",
    description: "Observable drops in resting heart rates, increased aerobic capacity, and boundless daily vitality for parenting, work, and life.",
  },
  {
    title: "Long-Term Habit Consistency",
    description: "Over 80% of our members maintain consistent weekly workout schedules beyond their 6th month, making fitness a natural lifestyle habit.",
  },
];
