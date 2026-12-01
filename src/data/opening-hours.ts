export interface OpeningHoursSchedule {
  dayGroup: string;
  hours: string;
  note?: string;
}

export const weeklySchedule: OpeningHoursSchedule[] = [
  {
    dayGroup: "Monday – Friday",
    hours: "6:00 AM – 10:00 PM",
    note: "Peak morning: 6:30–9:00 AM | Peak evening: 6:00–8:30 PM",
  },
  {
    dayGroup: "Saturday",
    hours: "6:00 AM – 10:00 PM",
    note: "All floors open with certified trainer supervision",
  },
  {
    dayGroup: "Sunday",
    hours: "7:00 AM – 1:00 PM",
    note: "Dedicated mobility, recovery & light cardio sessions",
  },
];

export const operatingHoursSummary = {
  headline: "Consistent 7-Day Access",
  description: "Floor trainers are stationed on both floors throughout all open hours for spot assistance, equipment adjustment, and guidance.",
  quickText: "Mon–Sat: 6:00 AM – 10:00 PM | Sun: 7:00 AM – 1:00 PM",
};
