import { samples } from "@/data/sampleFeedback";
import StoryViewer from "./StoryViewer";
export default function FeedbackSamples() {
  return (
    <StoryViewer
      stories={samples}
      preview="Fictional examples for layout review only"
    />
  );
}
