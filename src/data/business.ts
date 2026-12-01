export interface BusinessInfo {
  name: string;
  legalName: string;
  tagline: string;
  concept: string;
  supportingTagline: string;
  description: string;
  heroHeadline: string;
  heroSupportingText: string;
  locationLabel: string;
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
  email: string;
  instagram: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
    landmark: string;
  };
  googleMapsUrl: string;
  googleMapsEmbed: string;
  operatingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    summary: string;
    specialNote: string;
  };
  parking: string;
  messages: {
    membership: string;
    training: string;
    trainers: string;
    visit: string;
    general: string;
    freeVisit: string;
    location: string;
    ptEnquiry: string;
  };
}

export const businessData: BusinessInfo = {
  name: "LE ZARA FITNESS",
  legalName: "Le Zara Fitness Kapadvanj",
  tagline: "TRAIN SMART. LIVE STRONG.",
  concept: "FITNESS & COMMUNITY",
  supportingTagline: "Strength. Movement. Wellbeing.",
  description:
    "A premium fitness gym located in Kapadvanj, Gujarat. Combining quality equipment, certified personal coaching, and an inclusive, welcoming environment for all fitness levels — from beginners to experienced athletes.",
  heroHeadline: "YOUR FITNESS JOURNEY STARTS HERE.",
  heroSupportingText:
    "Explore the training environment, facilities and fitness services available at Le Zara Fitness, Kapadvanj.",
  locationLabel: "Kapadvanj · Kheda District, Gujarat",
  phone: "+919825012345",
  displayPhone: "+91 98250 12345",
  whatsappNumber: "919825012345",
  email: "contact@lezarafitness.com",
  instagram: "https://instagram.com/lezarafitness",
  address: {
    line1: "Nexus Elite Complex, Floors 2 & 3",
    line2: "Station Road, Near Town Hall Circle",
    city: "Kapadvanj",
    state: "Gujarat",
    pincode: "387620",
    country: "India",
    full: "Nexus Elite Complex, Floors 2 & 3, Station Road, Near Town Hall Circle, Kapadvanj, Gujarat 387620",
    landmark: "Opposite City Civic Center, 2 minutes from Station Road intersection",
  },
  googleMapsUrl:
    "https://maps.google.com/maps?daddr=Kapadvanj%2C%20Gujarat%2C%20387620",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=Kapadvanj%2C%20Gujarat%2C%20387620&t=&z=15&ie=UTF8&iwloc=&output=embed",
  operatingHours: {
    weekdays: "Monday – Friday: 6:00 AM – 10:00 PM",
    saturday: "Saturday: 6:00 AM – 10:00 PM",
    sunday: "Sunday: 7:00 AM – 1:00 PM (Recovery & Mobility)",
    summary: "Mon – Sat: 6:00 AM – 10:00 PM | Sun: 7:00 AM – 1:00 PM",
    specialNote: "Floor trainers are on duty during all operating hours.",
  },
  parking: "Dedicated covered ground-level and open parking for two-wheelers and four-wheelers.",
  messages: {
    membership: "Hello Le Zara Fitness, please share your membership plans and pricing.",
    training: "Hello, I would like to know about the training services available at Le Zara Fitness.",
    trainers: "Hello, I would like to know about your trainers and coaching services at Le Zara Fitness.",
    visit: "Hello, I would like to visit Le Zara Fitness. Please share your available timings.",
    general: "Hello, I would like more information about Le Zara Fitness.",
    freeVisit: "Hello Le Zara Fitness, I would like to arrange a complimentary visit to tour your gym. Please share available timings.",
    location: "Hello, please share the exact location, directions, and parking details for Le Zara Fitness.",
    ptEnquiry: "Hello Le Zara Fitness, I am interested in 1-on-1 personal coaching packages. Please share the details.",
  },
};

export const mainNavLinks = [
  { label: "Home",            href: "/",                 sectionId: "hero"            },
  { label: "Facilities",      href: "/#facilities",      sectionId: "facilities"      },
  { label: "Plans",           href: "/#membership",      sectionId: "membership"      },
  { label: "Transformations", href: "/#transformations", sectionId: "transformations" },
  { label: "Trainers",        href: "/#trainers",        sectionId: "trainers"        },
  { label: "Rules",           href: "/#rules",           sectionId: "rules"           },
  { label: "Visit",           href: "/#trial",           sectionId: "trial"           },
];
