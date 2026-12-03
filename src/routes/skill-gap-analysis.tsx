import { createFileRoute } from "@tanstack/react-router";
import { SkillGapPage } from "@/components/career-copilot";

export const Route = createFileRoute("/skill-gap-analysis")({
  head: () => ({
    meta: [
      { title: "Skill Gap Analysis | Career Copilot AI" },
      { name: "description", content: "Review current skills, target role requirements, and learning topics in a sample career skill plan." },
      { property: "og:title", content: "Skill Gap Analysis | Career Copilot AI" },
      { property: "og:description", content: "Review current skills, target role requirements, and learning topics in a sample career skill plan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SkillGapPage,
});