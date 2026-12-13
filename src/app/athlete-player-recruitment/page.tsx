import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import { playerRecruitmentSteps } from "@/data/workflow";

export const metadata = serviceMetadata(
  "/athlete-player-recruitment",
  "Athlete Recruitment Video Editing | Reja Studio",
  "Highlight reels and recruitment profile videos for athletes, agencies and scouts, edited from raw game footage."
);

export default function Page() {
  return (
    <ServicePage
      heading="Athlete Recruitment Video Editing"
      intro={"I turn raw game footage into recruiter-ready highlight videos for athletes, agencies and scouts, across basketball, football, soccer and ice hockey."}
      features={["Player highlight reels", "Player recruitment videos", "Athlete profile videos", "Player showcase videos", "Social media player clips"]}
      steps={playerRecruitmentSteps}
      projectIds={["nfl-recruitment-profile", "nba-recruitment-profile"]}
    />
  );
}
