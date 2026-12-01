import { trainingServices, TrainingService } from "./training";

export interface ProgramDetail {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  purpose: string;
  suitableFor: string;
  experienceLevel: "All Levels" | "Beginner Friendly" | "Intermediate to Advanced" | "Custom";
  equipmentUsed: string[];
  guidanceIncluded: string;
  feeStructure: "Included in all memberships" | "Optional personal coaching package";
  image: string;
}

export const trainingPrograms: ProgramDetail[] = trainingServices.map((service) => ({
  id: service.id,
  name: service.name,
  shortDesc: service.shortDesc,
  fullDesc: service.fullDesc,
  purpose: service.tagline,
  suitableFor: service.suitableFor,
  experienceLevel: service.experienceLevel,
  equipmentUsed: service.equipmentUsed,
  guidanceIncluded: service.coachingAvailable,
  feeStructure: service.feeStructure,
  image: service.image,
}));

export { trainingServices };
