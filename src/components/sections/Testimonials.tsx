import { publicStories } from "@/data/testimonials";
import StoryViewer from "../ui/StoryViewer";

export default async function Testimonials() {
  const stories = publicStories();
  if (stories.length) return <StoryViewer stories={stories} />;
  if (process.env.NODE_ENV === "development") {
    const { default: StoryPreview } = await import("@/components/ui/StoryPreview");
    return <StoryPreview />;
  }
  return null;
}
