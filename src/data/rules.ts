export interface RuleCategory {
  id: string;
  number: string;
  title: string;
  items: {
    label: string;
    detail: string;
  }[];
}

export const gymRequirementsAndRules: RuleCategory[] = [
  {
    id: "requirements",
    number: "01",
    title: "Joining Requirements",
    items: [
      { label: "Valid Photo ID", detail: "Aadhaar, PAN, or Driving License" },
      { label: "Age 16+", detail: "14–15 with guardian consent" },
      { label: "Health Disclosure", detail: "Inform coach of any injuries" },
    ],
  },
  {
    id: "gear",
    number: "02",
    title: "Mandatory Gear",
    items: [
      { label: "Clean Indoor Shoes", detail: "No outdoor shoes on floor" },
      { label: "Workout Towel", detail: "Required on all benches" },
      { label: "Water Bottle", detail: "UV refill stations on floor" },
    ],
  },
  {
    id: "etiquette",
    number: "03",
    title: "Floor Etiquette",
    items: [
      { label: "Re-Rack Weights", detail: "Return plates & dumbbells" },
      { label: "Wipe Equipment", detail: "Sanitizer provided at zones" },
      { label: "Use Barbell Clips", detail: "Secure collars on all lifts" },
    ],
  },
  {
    id: "policies",
    number: "04",
    title: "Club Conduct",
    items: [
      { label: "Respectful Space", detail: "Zero intimidation policy" },
      { label: "Club Coaches Only", detail: "No outside personal training" },
      { label: "Non-Transferable", detail: "Freeze requests in advance" },
    ],
  },
];
