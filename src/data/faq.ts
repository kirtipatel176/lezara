export interface FaqItem {
  id?: number;
  question: string;
  answer: string;
  category: "Location" | "Timings" | "Membership" | "Facilities" | "Coaching" | "Beginners" | "Contact";
}

export const businessFaqs: FaqItem[] = [
  {
    id: 1,
    category: "Location",
    question: "Where is Le Zara Fitness located?",
    answer:
      "Le Zara Fitness is located at AK Plaza, Kapadvanj - Modasa Road, Dholi Kui, Kapadvanj, Gujarat 387620, with convenient street access and dedicated parking.",
  },
  {
    id: 2,
    category: "Timings",
    question: "What are the gym opening hours?",
    answer:
      "We are open Monday through Saturday with morning sessions from 5:00 AM to 9:00 AM and evening sessions from 5:00 PM to 9:00 PM. We are closed on Sundays.",
  },
  {
    id: 3,
    category: "Membership",
    question: "What membership plans are available?",
    answer:
      "We offer four transparent membership tiers designed for different timelines: 1 Month Flexible, 3 Months Habit Builder, 6 Months Transformation (our most popular plan), and 12 Months Annual Elite. All memberships grant full access to strength, cardio, and turf floors.",
  },
  {
    id: 4,
    category: "Membership",
    question: "How much does membership cost?",
    answer:
      "Our rates are 100% transparent: 1 Month is ₹2,500; 3 Months is ₹6,500 (₹2,166/month); 6 Months is ₹11,500 (₹1,916/month); and 12 Months is ₹18,000 (₹1,500/month). There are zero hidden joining fees, zero maintenance charges, and no automated recurring debit debits.",
  },
  {
    id: 5,
    category: "Facilities",
    question: "What facilities and classes are available?",
    answer:
      "We offer Strength Training, Cardio, Yoga, and certified personal coaching across our Biomechanical Strength Floor, Sprint Turf & Agility Track, Cardio Deck, Olympic Free Weight Enclave, Locker & Steam Suites, and RO Hydration Stations.",
  },
  {
    id: 6,
    category: "Coaching",
    question: "Is personal training available?",
    answer:
      "Yes. While general floor trainer supervision, form correction, and spotting are included with every regular membership at no extra charge, we also provide dedicated 1-on-1 personal coaching packages for members seeking customized periodization, nutrition guidance, and direct 1-on-1 floor mentorship.",
  },
  {
    id: 7,
    category: "Beginners",
    question: "Is the gym suitable for beginners?",
    answer:
      "Yes, absolutely. Over half of our new members have never trained in a gym before. Every beginner receives a complimentary onboarding walkthrough where a certified coach introduces each machine, demonstrates proper breathing and posture, and sets up a comfortable starter routine without any intimidation.",
  },
  {
    id: 8,
    category: "Contact",
    question: "How can I visit the gym?",
    answer:
      "You are warmly invited to book a complimentary facility tour to inspect our equipment and meet our coaches. Simply tap 'Contact on WhatsApp' or 'Book a Visit' anywhere on this website to message our desk with your preferred morning or evening visit time.",
  },
  {
    id: 9,
    category: "Contact",
    question: "How do I contact the gym?",
    answer:
      "Our primary communication channel is official WhatsApp at +91 98250 12345 (919825012345). You can also call us directly at +91 98250 12345, email contact@lezarafitness.com, or visit our reception desk in person during club operating hours.",
  },
];
