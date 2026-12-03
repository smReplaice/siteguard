import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ListTodo,
  Building2,
  Users,
  GraduationCap,
  FileCheck2,
  FlaskConical,
  ShieldCheck,
  DoorOpen,
  MessagesSquare,
  TicketCheck,
  Forklift,
  Truck,
  ClipboardCheck,
  TriangleAlert,
  Siren,
  Leaf,
  BookOpen,
  Layers,
  Table2,
  CircleAlert,
  Package,
  Archive,
  ChartNoAxesCombined,
  Folder,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  Search,
  Plus,
  Bell,
  Sparkles,
  ChevronRight,
  X,
  Command,
  ArrowUpRight,
  Check,
  Grid2X2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteGuard } from "./store";
import { workspaces, projects, labels } from "./domain";
import { RecordDrawer, CreateModal, Status } from "./ui";
const icons: Record<string, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  tasks: ListTodo,
  employers: Building2,
  personnel: Users,
  inductions: GraduationCap,
  swms: FileCheck2,
  sds: FlaskConical,
  "safety-plans": ShieldCheck,
  access: DoorOpen,
  "prestarts-meetings": MessagesSquare,
  permits: TicketCheck,
  equipment: Forklift,
  logistics: Truck,
  inspections: ClipboardCheck,
  observations: TriangleAlert,
  incidents: Siren,
  environment: Leaf,
  "site-diary": BookOpen,
  quality: ShieldCheck,
  "quality/itp": Layers,
  "quality/matrix": Table2,
  "quality/issues": CircleAlert,
  "quality/materials": Package,
  "quality/handover": Archive,
  reports: ChartNoAxesCombined,
  documents: Folder,
  settings: Settings,
};
export function AppShell({ children }: { children: ReactNode }) {
  const { project, setProject, records } = useSiteGuard();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const active = pathname.replace("/siteguard/", "") || "overview";
  const [collapsed, setCollapsed] = useState(false);
  const [hiddenGroups, setHiddenGroups] = useState<string[]>([]);
  const [popup, setPopup] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const [create, setCreate] = useState("");
  const [read, setRead] = useState(false);
  const [org, setOrg] = useState("Parkview");
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPopup("search");
      }
      if (e.key === "Escape") {
        setPopup("");
        setSelected("");
        setCreate("");
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  const notifications = records
    .filter((r) => r.project === project && r.kind === "observations" && r.status === "Open")
    .slice(0, 4);
  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="module-sidebar">
        <div className="brand">
          <span className="brand-symbol">
            <Layers size={23} />
          </span>
          {!collapsed && (
            <span>
              biltflow<span className="brand-period">.</span>
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="app-switcher"
            title="Application switcher"
            onClick={() => setPopup(popup === "modules" ? "" : "modules")}
          >
            <Grid2X2 size={15} />
          </Button>
        </div>
        <div className="module-mark">
          <ShieldCheck size={17} />
          {!collapsed && (
            <>
              <strong>SiteGuard</strong>
              <span>HSEQ</span>
            </>
          )}
        </div>
        <div className="sidebar-navigation">
          {workspaces.map((group) => (
            <section className="nav-group" key={group.group}>
              {!collapsed && (
                <Button
                  variant="ghost"
                  className="nav-group-label"
                  onClick={() =>
                    setHiddenGroups((prev) =>
                      prev.includes(group.group)
                        ? prev.filter((x) => x !== group.group)
                        : [...prev, group.group],
                    )
                  }
                >
                  {group.group}
                  <ChevronDown size={11} />
                </Button>
              )}
              {!hiddenGroups.includes(group.group) &&
                group.items.map(([key, title]) => {
                  if (!key) return null;
                  const Icon = icons[key] ?? Folder;
                  return (
                    <Link
                      key={key}
                      to="/siteguard/$"
                      params={{ _splat: key }}
                      title={title}
                      activeOptions={{ exact: true }}
                      className={`nav-item ${active === key ? "active" : ""}`}
                    >
                      <Icon size={17} />
                      {!collapsed && (
                        <>
                          <span>{title}</span>
                          {key === "tasks" ? (
                            <span className="nav-count">8</span>
                          ) : key === "observations" ? (
                            <span className="nav-alert">4</span>
                          ) : null}
                        </>
                      )}
                    </Link>
                  );
                })}
            </section>
          ))}
        </div>
        <div className="sidebar-bottom">
          {!collapsed && (
            <div className="workspace-health">
              <span className="live-dot" />
              Demo workspace<span className="demo-note">Local data</span>
            </div>
          )}
          <Button
            variant="ghost"
            className="collapse-control"
            title={collapsed ? "Expand navigation" : "Collapse navigation"}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <>
                <PanelLeftClose size={18} />
                <span>Collapse navigation</span>
              </>
            )}
          </Button>
        </div>
      </aside>
      <div className="main-shell">
        <header className="global-header">
          <div className="header-context">
            <Button
              variant="ghost"
              className="org-select"
              onClick={() => setPopup(popup === "organisation" ? "" : "organisation")}
            >
              <span className="org-logo">P</span>
              {org}
              <ChevronDown size={12} />
            </Button>
            <span className="header-divider" />
            <div className="relative">
              <Button
                variant="ghost"
                className="project-select"
                onClick={() => setPopup(popup === "projects" ? "" : "projects")}
              >
                <Building2 size={16} />
                <span>{project}</span>
                <ChevronDown size={12} />
              </Button>
              {popup === "projects" && (
                <div className="header-popover project-menu">
                  <span className="section-eyebrow">PROJECTS</span>
                  {["All projects", ...projects].map((p) => (
                    <Button
                      key={p}
                      variant="ghost"
                      onClick={() => {
                        setProject(p);
                        setPopup("");
                      }}
                    >
                      <Building2 size={15} />
                      <span>{p}</span>
                      {project === p && <Check size={14} />}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="header-actions">
            <Button
              variant="ghost"
              className="global-search"
              onClick={() => {
                setPopup("search");
                setSearch("");
              }}
            >
              <Search size={16} />
              <span>Search anything…</span>
              <kbd>⌘ K</kbd>
            </Button>
            <Button
              size="sm"
              className="quick-create"
              onClick={() => setPopup(popup === "create" ? "" : "create")}
            >
              <Plus size={15} />
              <span>Quick create</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="notification-button"
              onClick={() => setPopup("notifications")}
            >
              <Bell size={18} />
              {!read && <span className="notification-dot" />}
            </Button>
            <Button variant="ghost" className="atlas-button" onClick={() => setPopup("atlas")}>
              <Sparkles size={16} />
              <span>Atlas</span>
            </Button>
            <Button
              variant="ghost"
              className="profile-button"
              aria-label="Open profile"
              onClick={() => setPopup(popup === "profile" ? "" : "profile")}
            >
              <span className="avatar">JD</span>
            </Button>
          </div>
        </header>
        <div className="breadcrumb-bar">
          <span>SiteGuard</span>
          <ChevronRight size={12} />
          <span>{labels[active] ?? "Overview"}</span>
          <span className="breadcrumb-right">
            <span className="live-dot" />
            Live project view
          </span>
        </div>
        <main className="page-content">{children}</main>
        <footer className="app-footer">
          <span>
            © 2026 BiltFlow <span className="footer-dot">·</span> SiteGuard
          </span>
          <span>Safe people. Verified work. Connected construction.</span>
          <span>
            <span className="live-dot" />
            All systems operational <span className="footer-dot">·</span> Demo
          </span>
        </footer>
      </div>
      <nav className="mobile-nav">
        <Link to="/siteguard/overview">
          <LayoutDashboard />
          Home
        </Link>
        <Link to="/siteguard/$" params={{ _splat: "tasks" }}>
          <ListTodo />
          Tasks
        </Link>
        <Button onClick={() => setPopup("create")} aria-label="Quick create">
          <Plus />
        </Button>
        <Link to="/siteguard/$" params={{ _splat: "access" }}>
          <DoorOpen />
          Site
        </Link>
        <Button variant="ghost" onClick={() => setPopup("profile")}>
          <Users />
          Profile
        </Button>
      </nav>
      {["create", "modules", "organisation", "profile"].includes(popup) && (
        <>
          <div className="popup-dismiss" onClick={() => setPopup("")} />
          <div className={`action-popover ${popup === "modules" ? "module-popover" : ""}`}>
            <div className="section-eyebrow">
              {popup === "create"
                ? "QUICK CREATE"
                : popup === "profile"
                  ? "YOUR WORKSPACE"
                  : popup === "organisation"
                    ? "ORGANISATIONS"
                    : "BILTFLOW APPLICATIONS"}
            </div>
            {popup === "create" ? (
              <>
                {[
                  ["observations", "Report observation"],
                  ["personnel", "Register worker"],
                  ["inspections", "Start inspection"],
                  ["permits", "Request permit"],
                  ["incidents", "Report incident"],
                  ["equipment", "Add equipment"],
                  ["quality/issues", "Raise NCR or defect"],
                  ["site-diary", "Add diary entry"],
                  ["employers", "Add employer"],
                  ["swms", "Submit SWMS"],
                  ["prestarts-meetings", "Create pre-start"],
                  ["logistics", "Create booking"],
                ].map(([key, title]) => (
                  <Button
                    variant="ghost"
                    key={key}
                    onClick={() => {
                      setCreate(key ?? "observations");
                      setPopup("");
                    }}
                  >
                    <Plus size={15} />
                    {title}
                    <ChevronRight size={13} />
                  </Button>
                ))}
              </>
            ) : popup === "modules" ? (
              ["SiteGuard", "Pulse", "ProcureFlow", "PayFlow", "Vault", "ResourceFlow"].map((x) => (
                <div className="integration-menu-item" key={x}>
                  <Layers size={17} />
                  <strong>{x}</strong>
                  <span>{x === "SiteGuard" ? "Active" : "Simulated"}</span>
                </div>
              ))
            ) : popup === "organisation" ? (
              ["Parkview", "BiltFlow Demo"].map((x) => (
                <Button
                  key={x}
                  variant="ghost"
                  onClick={() => {
                    setOrg(x);
                    setPopup("");
                  }}
                >
                  <Building2 size={16} />
                  {x}
                  {org === x && <Check size={15} />}
                </Button>
              ))
            ) : (
              <>
                <strong>James Davidson</strong>
                <p className="muted">Project administrator · Demo</p>
                <Button variant="ghost" asChild>
                  <Link
                    to="/siteguard/$"
                    params={{ _splat: "settings" }}
                    onClick={() => setPopup("")}
                  >
                    Workspace settings
                    <ArrowUpRight size={14} />
                  </Link>
                </Button>
              </>
            )}
          </div>
        </>
      )}
      {popup === "search" && (
        <div className="modal-backdrop">
          <section className="search-modal" role="dialog" aria-label="Global search">
            <div className="search-modal-input">
              <Search size={20} />
              <input
                autoFocus
                placeholder="Search workers, inspections, observations…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setPopup("")}
                aria-label="Close search"
              >
                <X />
              </Button>
            </div>
            <div className="search-results">
              <span className="section-eyebrow">
                {search ? "MATCHING RECORDS" : "RECENT RECORDS"}
              </span>
              {records
                .filter(
                  (r) =>
                    r.kind !== "requirement" &&
                    (!search ||
                      `${r.id} ${r.title} ${r.employer}`
                        .toLowerCase()
                        .includes(search.toLowerCase())),
                )
                .slice(0, 9)
                .map((r) => (
                  <Button
                    variant="ghost"
                    key={r.id}
                    onClick={() => {
                      setSelected(r.id);
                      setPopup("");
                    }}
                  >
                    <span className="search-record-icon">
                      <Folder size={18} />
                    </span>
                    <span>
                      <strong>{r.title}</strong>
                      <small>
                        {r.id} · {r.employer}
                      </small>
                    </span>
                    <Status status={r.status} />
                  </Button>
                ))}
            </div>
            <div className="search-modal-footer">
              <Command size={13} />
              Search across your SiteGuard workspace <kbd>Esc to close</kbd>
            </div>
          </section>
        </div>
      )}
      {["notifications", "atlas"].includes(popup) && (
        <>
          <div className="drawer-scrim" onClick={() => setPopup("")} />
          <aside className="record-drawer assistant-drawer">
            <div className="drawer-top">
              <h3>
                {popup === "atlas" ? (
                  <>
                    <Sparkles size={19} />
                    Atlas assistant
                  </>
                ) : (
                  <>
                    <Bell size={19} />
                    Notifications
                  </>
                )}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setPopup("")}
                aria-label="Close panel"
              >
                <X />
              </Button>
            </div>
            <div className="drawer-body">
              {popup === "notifications" ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <span className="section-eyebrow">TODAY</span>
                    <Button variant="link" size="sm" onClick={() => setRead(true)}>
                      {read ? "All read" : "Mark all as read"}
                    </Button>
                  </div>
                  {notifications.map((r) => (
                    <Button
                      variant="ghost"
                      className="notification-item"
                      key={r.id}
                      onClick={() => {
                        setSelected(r.id);
                        setPopup("");
                      }}
                    >
                      <span className="attention-icon critical">
                        <TriangleAlert size={18} />
                      </span>
                      <span>
                        <strong>{r.title}</strong>
                        <small>{r.location} · Action required</small>
                        <small>{r.id} · Today</small>
                      </span>
                      <ChevronRight size={15} />
                    </Button>
                  ))}
                </>
              ) : (
                <>
                  <div className="atlas-welcome">
                    <span className="atlas-star">
                      <Sparkles size={26} />
                    </span>
                    <h2>Your site, connected.</h2>
                    <p>Morning briefing · Melrose Park</p>
                    <span className="status neutral">Simulated assistant</span>
                  </div>
                  <p className="assistant-summary">
                    Your project is progressing well. Focus on the outstanding pre-pour inspection
                    and edge protection before today’s concrete works.
                  </p>
                  {records
                    .filter(
                      (r) =>
                        r.project === project && r.kind === "observations" && r.status === "Open",
                    )
                    .slice(0, 3)
                    .map((r) => (
                      <Button
                        variant="outline"
                        className="atlas-suggestion"
                        key={r.id}
                        onClick={() => {
                          setSelected(r.id);
                          setPopup("");
                        }}
                      >
                        <span>
                          <small>{r.id}</small>
                          <strong>{r.title}</strong>
                        </span>
                        <ArrowUpRight size={17} />
                      </Button>
                    ))}
                  <div className="assistant-disclaimer">
                    Summaries are simulated from demo records. No external messages or approvals are
                    sent.
                  </div>
                </>
              )}
            </div>
          </aside>
        </>
      )}
      {selected && <RecordDrawer key={selected} id={selected} onClose={() => setSelected("")} />}
      {create && (
        <CreateModal kind={create} onClose={() => setCreate("")} onCreated={setSelected} />
      )}
    </div>
  );
}
