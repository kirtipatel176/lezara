export interface MembershipPlan {
  id: string;
  name: string;
  durationLabel: string;
  price: string;
  rawPrice: number;
  monthlyEquivalent: string;
  popular: boolean;
  tag: string | null;
  summary: string;
  idealFor: string;
  inclusions: string[];
  trainerAssistance: string;
  additionalCharges: string;
  includedFacilities: string;
  freezePolicy: string;
}

export const membershipTiers: MembershipPlan[] = [
  {
    id: "monthly",
    name: "1 Month Flexible",
    durationLabel: "1 Month",
    price: "₹2,500",
    rawPrice: 2500,
    monthlyEquivalent: "₹2,500 / month",
    popular: false,
    tag: null,
    summary: "Complete full-facility access without long-term commitment.",
    idealFor: "Visitors in Kapadvanj, short-term travelers, or members testing the waters.",
    trainerAssistance: "Floor coach orientation, machine walkthrough, and continuous form correction.",
    additionalCharges: "₹0 Joining Fee · ₹0 Maintenance",
    includedFacilities: "Strength Floor, Cardio Deck, Sprint Turf & Locker Showers",
    freezePolicy: "No freeze option on 1-month plan",
    inclusions: [
      "Unrestricted access to Strength, Cardio, and Turf floors",
      "Complimentary onboarding machine walkthrough",
      "Floor trainer assistance and form correction",
      "Digital day locker and shower suite access",
      "Filtered UV hydration station access",
    ],
  },
  {
    id: "quarterly",
    name: "3 Months Habit Builder",
    durationLabel: "3 Months",
    price: "₹6,500",
    rawPrice: 6500,
    monthlyEquivalent: "₹2,166 / month",
    popular: false,
    tag: "HABIT BUILDER",
    summary: "The optimal timeframe to solidify consistent training cadence and see initial physical changes.",
    idealFor: "Members committed to building a permanent exercise routine.",
    trainerAssistance: "Personalized initial workout roadmap, monthly progress review, and daily floor spotting.",
    additionalCharges: "₹0 Joining Fee · ₹0 Maintenance",
    includedFacilities: "Full Facility Access + 1 Weekly Steam Session",
    freezePolicy: "Emergency freeze available upon medical note",
    inclusions: [
      "Everything in 1 Month plan",
      "Personalized initial workout roadmap",
      "Monthly body composition biometric review",
      "Steam bath access (1 session per week)",
      "1 Complimentary guest day pass",
    ],
  },
  {
    id: "half-yearly",
    name: "6 Months Transformation",
    durationLabel: "6 Months",
    price: "₹11,500",
    rawPrice: 11500,
    monthlyEquivalent: "₹1,916 / month",
    popular: true,
    tag: "MOST POPULAR",
    summary: "Our signature duration for complete physiological recomposition and meaningful strength gains.",
    idealFor: "Dedicated individuals targeting measurable fat loss and muscle development.",
    trainerAssistance: "Bi-weekly progress check-ins, lifestyle nutrition guide, and dedicated floor supervision.",
    additionalCharges: "₹0 Joining Fee · ₹0 Maintenance",
    includedFacilities: "Full Facility Access + Unlimited Steam Suite Access",
    freezePolicy: "14 Days flexible membership freeze",
    inclusions: [
      "Everything in 3 Months plan",
      "Comprehensive nutrition & lifestyle guidance guide",
      "Bi-weekly progress check-ins with floor coaches",
      "Full steam bath privileges (unlimited use)",
      "3 Complimentary guest day passes",
      "14 days flexible membership freeze option",
    ],
  },
  {
    id: "annual",
    name: "12 Months Annual Elite",
    durationLabel: "12 Months",
    price: "₹18,000",
    rawPrice: 18000,
    monthlyEquivalent: "₹1,500 / month",
    popular: false,
    tag: "BEST VALUE",
    summary: "The definitive commitment to fitness as a lifetime practice. Lowest monthly rate guarantee.",
    idealFor: "Lifelong fitness enthusiasts and patrons prioritizing year-round vitality.",
    trainerAssistance: "Quarterly 1-on-1 technique & posture review, continuous workout updates, and dedicated coach mentoring.",
    additionalCharges: "₹0 Joining Fee · ₹0 Maintenance",
    includedFacilities: "Full All-Floor Access + Unlimited Steam + Welcome Kit",
    freezePolicy: "30 Days flexible membership freeze",
    inclusions: [
      "Everything in 6 Months plan",
      "Best monthly rate guarantee (save ₹12,000 annually vs. monthly)",
      "Quarterly 1-on-1 technique and posture review",
      "Full steam bath privileges (unlimited use)",
      "6 Complimentary guest day passes",
      "30 days flexible membership freeze option",
      "Exclusive Le Zara training kit (gym bag & shaker)",
    ],
  },
];

export interface ComparisonFeature {
  feature: string;
  monthly: boolean | string;
  quarterly: boolean | string;
  halfYearly: boolean | string;
  annual: boolean | string;
}

export const comparisonMatrix: ComparisonFeature[] = [
  {
    feature: "Full Strength & Cardio Floor Access",
    monthly: true,
    quarterly: true,
    halfYearly: true,
    annual: true,
  },
  {
    feature: "Sprint Turf & Functional Arena Access",
    monthly: true,
    quarterly: true,
    halfYearly: true,
    annual: true,
  },
  {
    feature: "Floor Trainer Supervision & Spotting",
    monthly: true,
    quarterly: true,
    halfYearly: true,
    annual: true,
  },
  {
    feature: "Digital Passcode Lockers & Showers",
    monthly: true,
    quarterly: true,
    halfYearly: true,
    annual: true,
  },
  {
    feature: "Filtered UV Hydration Station",
    monthly: true,
    quarterly: true,
    halfYearly: true,
    annual: true,
  },
  {
    feature: "Joining & Registration Fee",
    monthly: "₹0 (Waived)",
    quarterly: "₹0 (Waived)",
    halfYearly: "₹0 (Waived)",
    annual: "₹0 (Waived)",
  },
  {
    feature: "Initial Fitness & Movement Assessment",
    monthly: "Basic Walkthrough",
    quarterly: "Detailed Screening",
    halfYearly: "Comprehensive",
    annual: "Biometric Full",
  },
  {
    feature: "Steam Bath Facility Access",
    monthly: "—",
    quarterly: "1x / week",
    halfYearly: "Unlimited",
    annual: "Unlimited",
  },
  {
    feature: "Complimentary Guest Passes",
    monthly: "—",
    quarterly: "1 Pass",
    halfYearly: "3 Passes",
    annual: "6 Passes",
  },
  {
    feature: "Membership Freeze Privilege",
    monthly: "—",
    quarterly: "—",
    halfYearly: "14 Days",
    annual: "30 Days",
  },
  {
    feature: "Quarterly 1-on-1 Coaching Review",
    monthly: "—",
    quarterly: "—",
    halfYearly: "—",
    annual: true,
  },
];

export const membershipConditions = [
  {
    title: "No Initiation or Joining Fees",
    description: "The price you see is the exact price you pay. We never charge hidden registration, maintenance, or card processing surcharges.",
  },
  {
    title: "Flexible Freeze Policy",
    description: "Traveling, studying, or facing an illness? 6-month and 12-month memberships include complimentary freeze days to pause your active period.",
  },
  {
    title: "Direct In-Person / WhatsApp Activation",
    description: "In accordance with our club policy, all memberships are activated directly at the gym desk or coordinated on official WhatsApp. We do not run online recurring card debits.",
  },
  {
    title: "Corporate & Student Inquiries",
    description: "Special group concessions are available for local business teams, educational staff, and full-time enrolled students upon presenting valid ID.",
  },
];
