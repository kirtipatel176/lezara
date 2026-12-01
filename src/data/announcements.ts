export interface GymAnnouncement {
  id: string;
  title: string;
  date: string;
  tag: "TIMINGS" | "EQUIPMENT" | "WORKSHOP" | "COMMUNITY";
  tagColor: string;
  summary: string;
  details: string;
  actionText?: string;
  actionType?: "training" | "membership" | "general" | "freeVisit";
  isActive: boolean;
}

export const gymAnnouncements: GymAnnouncement[] = [
  {
    id: "announcement-summer-timings",
    title: "Extended Morning Hours & Sunday Recovery Sessions",
    date: "Current Season Notice",
    tag: "TIMINGS",
    tagColor: "#0071E3",
    summary: "Our doors now open promptly at 6:00 AM Monday through Saturday to accommodate morning work and school routines.",
    details: "Certified floor trainers are on duty starting from 6:00 AM on both floors. Sunday recovery and light mobility sessions run from 7:00 AM to 1:00 PM.",
    actionText: "Ask about timings",
    actionType: "general",
    isActive: true,
  },
  {
    id: "announcement-new-plates-sleds",
    title: "New Calibrated Olympic Bumpers & High-Density Turf Sled Added",
    date: "Facility Upgrade",
    tag: "EQUIPMENT",
    tagColor: "#34C759",
    summary: "We have upgraded our free weights zone with additional calibrated Olympic bumper plates and a dual-handle turf push sled.",
    details: "Members can now enjoy dedicated drop zones for deadlifts and expanded 20-metre turf sled tracks for high-output conditioning with zero joint impact.",
    actionText: "Tour the equipment",
    actionType: "freeVisit",
    isActive: true,
  },
  {
    id: "announcement-free-screening",
    title: "Complimentary Biomechanical Movement Screening for All New Enrollees",
    date: "Member Value",
    tag: "WORKSHOP",
    tagColor: "#FF9500",
    summary: "Every new 3-month, 6-month, or annual member receives a complimentary 30-minute joint range and posture assessment.",
    details: "Led by Coach Meet Patel and Coach Ananya Sharma to identify tight hip flexors, rounded scapulae, or ankle restrictions before you begin heavy lifting.",
    actionText: "Book screening",
    actionType: "freeVisit",
    isActive: true,
  },
];
