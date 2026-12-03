import { createFileRoute } from "@tanstack/react-router";
import { JobMatcherPage } from "@/components/career-copilot";

export const Route = createFileRoute("/job-matcher")({
  head: () => ({
    meta: [
      { title: "Job Matcher | Career Copilot AI" },
      { name: "description", content: "Compare a sample resume with a role description and review illustrative skill matches and suggestions." },
      { property: "og:title", content: "Job Matcher | Career Copilot AI" },
      { property: "og:description", content: "Compare a sample resume with a role description and review illustrative skill matches and suggestions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JobMatcherPage,
});