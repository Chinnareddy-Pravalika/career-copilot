import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/career-copilot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard | Career Copilot AI" },
      {
        name: "description",
        content: "See your career progress, resume readiness, skills, and job application activity in one workspace.",
      },
      { property: "og:title", content: "Dashboard | Career Copilot AI" },
      {
        property: "og:description",
        content: "See your career progress, resume readiness, skills, and job application activity in one workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});
