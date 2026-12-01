export interface WhyChooseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "ShieldCheck" | "Award" | "Sparkles" | "HeartHandshake" | "Coins" | "MapPin";
  image: string;
  badge: string;
}

export const whyChooseFeatures: WhyChooseItem[] = [
  {
    id: "biomechanical-equipment",
    title: "Biomechanical Commercial Equipment",
    subtitle: "Precision Engineering",
    description: "Designed for natural joint articulation and targeted muscle isolation. Eliminates awkward joint angles and strain on tendons.",
    iconName: "Award",
    image: "/images/facilities/strength-zone.jpg",
    badge: "Joint-Friendly",
  },
  {
    id: "trainer-supervision",
    title: "Dedicated Floor Trainer Supervision",
    subtitle: "Coaching Included",
    description: "Certified trainers are continuously stationed on both floors during all operating hours to provide spotting, posture guidance, and form checks at no extra cost.",
    iconName: "ShieldCheck",
    image: "/images/trainers/trainer-1.jpg",
    badge: "Always on Floor",
  },
  {
    id: "hygiene-environment",
    title: "Clean, Well-Ventilated & Respectful",
    subtitle: "Dignified Atmosphere",
    description: "Spacious multi-floor layout with commercial high-velocity air circulators, Daikin VRV air conditioning, and daily sanitization protocols.",
    iconName: "Sparkles",
    image: "/images/gallery/interior-1.jpg",
    badge: "Pristine Standards",
  },
  {
    id: "beginner-onboarding",
    title: "Beginner-Friendly Onboarding",
    subtitle: "Zero Intimidation",
    description: "Stepping into a gym for the first time? We take you by the hand with machine walkthroughs, breathing tutorials, and gentle, encouraging coaching.",
    iconName: "HeartHandshake",
    image: "/images/programs/program-beginner.jpg",
    badge: "Welcoming Community",
  },
  {
    id: "transparent-pricing",
    title: "100% Transparent Published Pricing",
    subtitle: "No Hidden Surcharges",
    description: "We openly publish our complete rates. No hidden registration fees, zero maintenance charges, and no automated recurring debit renewals.",
    iconName: "Coins",
    image: "/images/facilities/recovery-steam.jpg",
    badge: "Clear & Honest",
  },
  {
    id: "central-location",
    title: "Prime Kapadvanj Location with Parking",
    subtitle: "Easy Daily Access",
    description: "Situated on Station Road directly opposite City Civic Center with dedicated covered parking for two-wheelers and four-wheelers.",
    iconName: "MapPin",
    image: "/images/facilities/functional-turf.jpg",
    badge: "Covered Parking",
  },
];
