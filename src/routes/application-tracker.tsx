import { createFileRoute } from "@tanstack/react-router";
import { ApplicationTrackerPage } from "@/components/career-copilot";

export const Route = createFileRoute("/application-tracker")({
  head: () => ({
    meta: [
      { title: "Application Tracker | Career Copilot AI" },
      { name: "description", content: "Organize job and internship applications by company, position, date, and status." },
      { property: "og:title", content: "Application Tracker | Career Copilot AI" },
      { property: "og:description", content: "Organize job and internship applications by company, position, date, and status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ApplicationTrackerPage,
});