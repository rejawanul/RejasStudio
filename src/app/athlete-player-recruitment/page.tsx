import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import { playerRecruitmentSteps } from "@/data/workflow";

export const metadata = serviceMetadata(
  "/athlete-player-recruitment",
  "Recruiting Video Editing for Athletes | Reja Studio",
  "Send your game film and get a recruiting highlight video made for college coaches. Football, basketball, soccer and ice hockey. Remote, worldwide."
);

export default function Page() {
  return (
    <ServicePage
      heading="Recruiting Video Editing for Athletes"
      intro={"I turn raw game film into recruiting highlight videos for athletes, families, agencies and scouts, across football, basketball, soccer and ice hockey."}
      features={["Recruiting highlight videos", "Player highlight reels", "Athlete profile videos", "Player showcase videos", "Social media player clips"]}
      steps={playerRecruitmentSteps}
      projectIds={["nfl-recruitment-profile", "nba-recruitment-profile"]}
      sections={[
        {
          heading: "Recruiting video production, done remotely",
          paragraphs: [
            "You do not need a film crew for a recruiting video. If your games are already recorded, by your team, a parent or a streaming service, that footage is the raw material. You send it online and I handle the edit, so it works wherever you play.",
            "I do the editing, not the filming. If you have not recorded your games yet, start there: film from a high, central spot, keep the whole play in frame, and save the original files instead of clips sent through a chat app.",
          ],
        },
        {
          heading: "What a coach should see",
          paragraphs: [
            "A coach watching a recruiting video has two quick questions: which player is it, and can they play? So the video opens with a profile card showing your name, position, jersey number and contact details, and your strongest plays come first.",
            "Before each play I mark you with a spotlight circle or arrow, so nobody has to search the field for you. Effects stay out of the way of the play itself.",
          ],
        },
        {
          heading: "Which plays to include, by sport",
          paragraphs: [
            "Football: plays that fit your position. A quarterback needs throws at different depths, a lineman needs footwork and finished blocks, and a defensive back needs coverage as well as interceptions.",
            "Basketball: scoring from different spots, plus passing, defense and rebounding. A reel of only made threes leaves a coach guessing about the rest.",
            "Soccer: first touch, passing, movement off the ball and defending, not only goals.",
            "Ice hockey: skating, puck control and play away from the puck, with shifts long enough to show your decisions.",
          ],
        },
      ]}
      faqs={[
        { question: "How long should a recruiting video be?", answer: "I edit to about 3 minutes. That leaves room to show range while keeping your best plays near the start." },
        { question: "What do I need to send?", answer: "Your game footage, a headshot, your jersey number, position and stats, and the contact details you want coaches to use. If you know the timestamps of your best plays, send those too." },
        { question: "How much does a recruiting video cost?", answer: "Recruiting videos are priced per project, because the amount of footage varies a lot. Tell me your sport and how many games you have, and I will send you a price." },
        { question: "How fast will I get it?", answer: "Highlight cuts usually take about 48 hours once I have all your footage. Large projects can take longer, and I will tell you before we start." },
        { question: "Do you work with agencies and scouting platforms?", answer: "Yes. If you have several athletes, contact me about volume pricing and a consistent look across all of their videos." },
      ]}
    />
  );
}
