import { createFileRoute } from "@tanstack/react-router";
import { InterviewPreparationPage } from "@/components/career-copilot";

export const Route = createFileRoute("/interview-preparation")({
  head: () => ({
    meta: [
      { title: "Interview Preparation | Career Copilot AI" },
      { name: "description", content: "Choose a technical or behavioral interview topic and practice an example answer." },
      { property: "og:title", content: "Interview Preparation | Career Copilot AI" },
      { property: "og:description", content: "Choose a technical or behavioral interview topic and practice an example answer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: InterviewPreparationPage,
});