export interface GalleryPhoto {
  id: number;
  title: string;
  category: "interior" | "equipment" | "training" | "trainers" | "community";
  aspect: "landscape" | "portrait";
  image: string;
  alt: string;
  details: string;
}

export const galleryCategoriesList = [
  { id: "all", label: "All Photos" },
  { id: "interior", label: "Gym Interior" },
  { id: "equipment", label: "Equipment" },
  { id: "training", label: "Training" },
  { id: "trainers", label: "Trainers" },
  { id: "community", label: "Members" },
];

export const allGalleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    title: "Panoramic Resistance & Cardio Main Floor",
    category: "interior",
    aspect: "landscape",
    image: "/images/gallery/interior-1.jpg",
    alt: "Spacious interior of Le Zara Fitness Kapadvanj with natural daylight and commercial equipment layout",
    details: "High airflow ceiling fans and organized zoning for unimpeded circulation.",
  },
  {
    id: 2,
    title: "20-Metre Functional Sprint Turf Track",
    category: "interior",
    aspect: "portrait",
    image: "/images/gallery/interior-2.jpg",
    alt: "High-density functional turf track and sled training area at Le Zara Fitness",
    details: "Commercial turf engineered for sled pushing and low-impact joint absorption.",
  },
  {
    id: 3,
    title: "Olympic Power Cages & Bumper Plates",
    category: "equipment",
    aspect: "landscape",
    image: "/images/gallery/equipment-1.jpg",
    alt: "Heavy duty Olympic power racks with safety spotter arms and barbells",
    details: "Precision steel construction with calibrated 450mm Olympic bumper plates.",
  },
  {
    id: 4,
    title: "Urethane Dumbbell Bank (2.5kg to 50kg)",
    category: "equipment",
    aspect: "portrait",
    image: "/images/gallery/equipment-2.jpg",
    alt: "Full rack of commercial round-head urethane dumbbells",
    details: "Organized multi-tier dumbbell bank with pairs extending in 2.5kg increments.",
  },
  {
    id: 5,
    title: "Dual Adjustable Pulley Cable Stations",
    category: "equipment",
    aspect: "landscape",
    image: "/images/gallery/equipment-3.jpg",
    alt: "Dual adjustable cable crossover station with multi-height pulley adjusters",
    details: "Smooth aircraft-grade pulley cables for continuous muscular tension throughout the range.",
  },
  {
    id: 6,
    title: "Barbell Deadlift Form Coaching",
    category: "training",
    aspect: "portrait",
    image: "/images/gallery/training-1.jpg",
    alt: "Member executing a barbell deadlift under coach supervision",
    details: "Floor coaches provide real-time cueing on spinal alignment and hip hinge mechanics.",
  },
  {
    id: 7,
    title: "Kettlebell Movement & Core Drills",
    category: "training",
    aspect: "landscape",
    image: "/images/gallery/training-2.jpg",
    alt: "Athletic functional kettlebell training session on turf",
    details: "Dynamic rotational power and core stability drills performed on sprint turf.",
  },
  {
    id: 8,
    title: "Conditioning & Weighted Sled Pushes",
    category: "training",
    aspect: "portrait",
    image: "/images/gallery/training-3.jpg",
    alt: "Member driving weighted prowler sled across sprint turf track",
    details: "Low-impact metabolic conditioning that builds leg drive and cardiovascular stamina.",
  },
  {
    id: 9,
    title: "Head Coach Meet Patel on Floor",
    category: "trainers",
    aspect: "portrait",
    image: "/images/gallery/trainers-1.jpg",
    alt: "Head Coach Meet Patel reviewing workout programming with member",
    details: "CSCS certified coaching dedicated to safe lifting and biomechanical excellence.",
  },
  {
    id: 10,
    title: "Posture Alignment Session with Coach Ananya",
    category: "trainers",
    aspect: "landscape",
    image: "/images/gallery/trainers-2.jpg",
    alt: "Coach guiding member through posture alignment and scapular positioning",
    details: "Corrective exercises and mobility protocols for desk-bound professionals.",
  },
  {
    id: 11,
    title: "Morning Community Atmosphere",
    category: "community",
    aspect: "landscape",
    image: "/images/gallery/community-1.jpg",
    alt: "Members encouraging each other after morning workout session",
    details: "A positive, ego-free community culture where members celebrate each other's progress.",
  },
  {
    id: 12,
    title: "Welcoming & Dignified Gym Environment",
    category: "community",
    aspect: "portrait",
    image: "/images/gallery/community-2.jpg",
    alt: "Members enjoying the friendly and safe environment at Le Zara Fitness",
    details: "Safe, inclusive environment welcoming beginners, families, and experienced lifters.",
  },
];
