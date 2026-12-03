import { createFileRoute } from "@tanstack/react-router";
import { ResumeAnalyzerPage } from "@/components/career-copilot";

export const Route = createFileRoute("/resume-analyzer")({
  head: () => ({
    meta: [
      { title: "Resume Analyzer | Career Copilot AI" },
      { name: "description", content: "Stage a resume PDF and explore sample strengths, improvement areas, and resume readiness insights." },
      { property: "og:title", content: "Resume Analyzer | Career Copilot AI" },
      { property: "og:description", content: "Stage a resume PDF and explore sample strengths, improvement areas, and resume readiness insights." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumeAnalyzerPage,
});