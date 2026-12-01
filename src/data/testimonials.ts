import { memberTransformations, TransformationStory } from "./transformations";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  story: string;
  image: string;
  highlight: string;
}

export const memberTestimonials: TestimonialItem[] = memberTransformations.map((t) => ({
  id: t.id,
  name: t.name,
  role: `${t.profession} · ${t.membershipDuration}`,
  quote: t.story.slice(0, 150) + "...",
  story: t.story,
  image: t.image,
  highlight: t.verifiedProgress,
}));

export { memberTransformations };
