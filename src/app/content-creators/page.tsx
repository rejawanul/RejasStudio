import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import { youtubeCreatorSteps } from "@/data/workflow";

export const metadata = serviceMetadata(
  "/content-creators",
  "Sports YouTube Video Editing for Creators | Reja Studio",
  "Sports YouTube editing for creators: long-form videos, documentaries, Shorts, Reels and TikTok."
);

export default function Page() {
  return (
    <ServicePage
      heading="Sports YouTube Video Editing for Creators"
      intro={"From long-form YouTube documentary edits to short vertical videos, I handle the editing so you can focus on creating."}
      features={["Sports YouTube videos", "Documentary and explainer videos", "Commentary and analysis videos", "YouTube Shorts", "Instagram Reels and TikTok", "Content repurposing"]}
      steps={youtubeCreatorSteps}
      projectIds={["nba-season-highlights-reel", "nfl-game-day-highlights", "nba-viral-short-reel-1"]}
    />
  );
}
