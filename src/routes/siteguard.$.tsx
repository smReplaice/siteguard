import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/features/siteguard/workspace";
import { Dashboard } from "@/features/siteguard/dashboard";
import { labels } from "@/features/siteguard/domain";
export const Route = createFileRoute("/siteguard/$")({
  head: ({ params }) => {
    const label = labels[params._splat ?? "overview"] ?? "Workspace";
    return {
      meta: [
        { title: `${label} | BiltFlow SiteGuard` },
        {
          name: "description",
          content: `${label} for connected Australian construction safety, quality and site operations.`,
        },
        { property: "og:title", content: `${label} | BiltFlow SiteGuard` },
        {
          property: "og:description",
          content: `Connected ${label.toLowerCase()} for your construction project.`,
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SiteGuardWorkspace,
});
function SiteGuardWorkspace() {
  const { _splat } = Route.useParams();
  return !_splat || _splat === "overview" ? (
    <Dashboard />
  ) : (
    <Workspace key={_splat} workspace={_splat} />
  );
}
