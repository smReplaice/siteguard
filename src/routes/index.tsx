import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BiltFlow SiteGuard | Construction safety & quality" },
      {
        name: "description",
        content:
          "Connected health, safety, environment and quality management for Australian construction.",
      },
      { property: "og:title", content: "BiltFlow SiteGuard" },
      {
        property: "og:description",
        content: "Safe people. Verified work. Connected construction.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/siteguard/overview" });
  },
});
