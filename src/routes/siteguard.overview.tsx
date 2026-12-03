import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/features/siteguard/dashboard";
export const Route = createFileRoute("/siteguard/overview")({
  head: () => ({
    meta: [
      { title: "Project overview | BiltFlow SiteGuard" },
      {
        name: "description",
        content: "Project safety, quality and operational readiness at a glance.",
      },
      { property: "og:title", content: "Project overview | BiltFlow SiteGuard" },
      {
        property: "og:description",
        content: "Safe people. Verified work. Connected construction.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
