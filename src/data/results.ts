import { memberTransformations, TransformationStory, progressCategories } from "./transformations";

export interface MemberResult {
  id: string;
  name: string;
  profession: string;
  membershipDuration: string;
  focusArea: string;
  keyMilestones: string[];
  story: string;
  image: string;
}

export const memberResults: MemberResult[] = memberTransformations.map((t) => ({
  id: t.id,
  name: t.name,
  profession: t.profession,
  membershipDuration: t.membershipDuration,
  focusArea: t.focusArea,
  keyMilestones: [t.strengthMilestone, t.vitalityMilestone, t.verifiedProgress],
  story: t.story,
  image: t.image,
}));

export { memberTransformations, progressCategories };
