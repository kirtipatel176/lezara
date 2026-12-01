import { businessData, mainNavLinks } from "@/data/business";
import { businessFaqs } from "@/data/faq";
import { clubFacilities } from "@/data/facilities";
import { equipmentCatalog, equipmentCategories } from "@/data/equipment";
import { trainingServices } from "@/data/training";
import { trainingPrograms } from "@/data/programs";
import { clubTrainers } from "@/data/trainers";
import { membershipTiers, comparisonMatrix, membershipConditions } from "@/data/memberships";
import { memberResults, progressCategories } from "@/data/results";
import { memberTransformations } from "@/data/transformations";
import { memberTestimonials } from "@/data/testimonials";
import { allGalleryPhotos, galleryCategoriesList } from "@/data/gallery";
import { gymAnnouncements } from "@/data/announcements";
import { whyChooseFeatures } from "@/data/why-choose";
import { weeklySchedule, operatingHoursSummary } from "@/data/opening-hours";
import { contactDetails } from "@/data/contact";

export const siteConfig = businessData;
export const navLinks = mainNavLinks;
export const faqData = businessFaqs;
export const facilitiesData = clubFacilities;
export const equipmentData = equipmentCatalog;
export { equipmentCategories };
export const programsData = trainingPrograms;
export const servicesData = trainingServices;
export const trainersData = clubTrainers;
export const membershipPlans = membershipTiers;
export const galleryCategories = galleryCategoriesList;
export const galleryItems = allGalleryPhotos;
export const testimonialsData = memberResults;
export const transformationsData = memberTransformations;
export const announcementsData = gymAnnouncements;
export const whyChooseData = whyChooseFeatures;
export const scheduleData = weeklySchedule;
export const contactData = contactDetails;

// Backwards compatibility re-exports
export {
  businessData,
  businessData as gymData,
  mainNavLinks,
  businessFaqs,
  clubFacilities,
  equipmentCatalog,
  trainingPrograms,
  trainingServices,
  clubTrainers,
  membershipTiers,
  comparisonMatrix,
  membershipConditions,
  memberResults,
  progressCategories,
  memberTransformations,
  memberTestimonials,
  allGalleryPhotos,
  galleryCategoriesList,
  gymAnnouncements,
  whyChooseFeatures,
  weeklySchedule,
  operatingHoursSummary,
  contactDetails,
};
