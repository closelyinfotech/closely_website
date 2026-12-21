import FeedbackSamples from "../ui/FeedbackSamples";
import { publicStories } from "@/data/testimonials";
import Feedback from "../ui/Feedback";
import StoryViewer from "../ui/StoryViewer";
export default async function Testimonials() {
  const stories = publicStories();
  let content = <FeedbackSamples />;
  if (stories.length) content = <StoryViewer stories={stories} />;
  else if (process.env.NODE_ENV === "development") {
    const { default: StoryPreview } = await import(
      "@/components/ui/StoryPreview"
    );
    content = <StoryPreview />;
  }
  return <Feedback>{content}</Feedback>;
}
