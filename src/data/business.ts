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
  locationLabel: "Dholi Kui, Kapadvanj · Kheda District, Gujarat",
  phone: "+919825012345",
  displayPhone: "+91 98250 12345",
  whatsappNumber: "919825012345",
  email: "contact@lezarafitness.com",
  instagram: "https://instagram.com/lezarafitness",
  address: {
    line1: "AK Plaza, Kapadvanj - Modasa Road",
    line2: "Dholi Kui",
    city: "Kapadvanj",
    state: "Gujarat",
    pincode: "387620",
    country: "India",
    full: "AK Plaza, Kapadvanj - Modasa Road, Dholi Kui, Kapadvanj, Gujarat 387620",
    landmark: "Dholi Kui, on Kapadvanj – Modasa Road",
  },
  googleMapsUrl:
    "https://maps.google.com/maps?daddr=AK%20Plaza%2C%20Dholi%20Kui%2C%20Kapadvanj%2C%20Gujarat%20387620",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=AK%20Plaza%2C%20Dholi%20Kui%2C%20Kapadvanj%2C%20Gujarat%20387620&t=&z=15&ie=UTF8&iwloc=&output=embed",
  operatingHours: {
    weekdays: "Monday – Friday: 5:00 AM – 9:00 AM & 5:00 PM – 9:00 PM",
    saturday: "Saturday: 5:00 AM – 9:00 AM & 5:00 PM – 9:00 PM",
    sunday: "Sunday: Closed",
    summary: "Mon – Sat: 5:00 AM – 9:00 AM, 5:00 PM – 9:00 PM | Sun: Closed",
    specialNote: "Floor trainers are on duty during both morning and evening sessions.",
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
