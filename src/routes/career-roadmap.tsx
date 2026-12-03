import { createFileRoute } from "@tanstack/react-router";
import { CareerRoadmapPage } from "@/components/career-copilot";

export const Route = createFileRoute("/career-roadmap")({
  head: () => ({
    meta: [
      { title: "Career Roadmap | Career Copilot AI" },
      { name: "description", content: "Set a career goal, track learning milestones, and explore projects for an early-career role." },
      { property: "og:title", content: "Career Roadmap | Career Copilot AI" },
      { property: "og:description", content: "Set a career goal, track learning milestones, and explore projects for an early-career role." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CareerRoadmapPage,
});