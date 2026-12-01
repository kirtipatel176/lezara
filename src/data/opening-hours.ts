export interface OpeningHoursSchedule {
  dayGroup: string;
  hours: string;
  note?: string;
}

export const weeklySchedule: OpeningHoursSchedule[] = [
  {
    dayGroup: "Monday – Friday",
    hours: "5:00 AM – 9:00 AM · 5:00 PM – 9:00 PM",
    note: "Morning and evening coached training batches",
  },
  {
    dayGroup: "Saturday",
    hours: "5:00 AM – 9:00 AM · 5:00 PM – 9:00 PM",
    note: "All training zones open with certified trainer supervision",
  },
  {
    dayGroup: "Sunday",
    hours: "Closed",
    note: "Weekly rest & facility deep-sanitization day",
  },
];

export const operatingHoursSummary = {
  headline: "Morning & Evening Sessions",
  description: "Floor trainers are stationed throughout both morning (5:00 AM – 9:00 AM) and evening (5:00 PM – 9:00 PM) sessions.",
  quickText: "Mon–Sat: 5:00 AM – 9:00 AM, 5:00 PM – 9:00 PM | Sun: Closed",
};
