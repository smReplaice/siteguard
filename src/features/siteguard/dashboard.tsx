import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Users,
  GraduationCap,
  TriangleAlert,
  ClipboardCheck,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Sun,
  ArrowRight,
  MoreHorizontal,
  Download,
  Clock3,
  ShieldCheck,
  Building2,
  CalendarDays,
  CircleCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteGuard } from "./store";
import { RecordDrawer, Status, exportRecords } from "./ui";
import construction from "@/assets/melrose-park-construction.png.asset.json";
export function Dashboard() {
  const { records, project } = useSiteGuard();
  const [selected, setSelected] = useState("");
  const [period, setPeriod] = useState("This week");
  const [showBrief, setShowBrief] = useState(true);
  const scoped = records.filter((r) => project === "All projects" || r.project === project);
  const openObs = scoped.filter((r) => r.kind === "observations" && r.status !== "Closed");
  const pending = scoped.filter((r) => r.kind === "personnel" && r.status === "Pending approval");
  const requirements = scoped.filter((r) => r.kind === "requirement");
  const accepted = requirements.filter((r) => r.status === "Accepted");
  const attention = [
    scoped.find((r) => r.kind === "observations" && r.status === "Open"),
    scoped.find(
      (r) =>
        r.kind === "requirement" &&
        r.location === "Tower A · Level 25" &&
        r.title.startsWith("Pre-pour"),
    ),
    scoped.find((r) => r.kind === "inspections" && r.title.includes("crane")),
  ].filter((r) => r !== undefined);
  const kpis = [
    {
      label: "Workers on site",
      value: "286",
      icon: Users,
      key: "access",
      detail: "24 employers on site",
      change: "+18 from yesterday",
      tone: "success",
    },
    {
      label: "Pending inductions",
      value: String(pending.length),
      icon: GraduationCap,
      key: "personnel",
      detail: `${Math.min(pending.length, 8)} ready to review`,
      change: "Requires approval",
      tone: "warning",
    },
    {
      label: "Open observations",
      value: String(openObs.length),
      icon: TriangleAlert,
      key: "observations",
      detail: `${openObs.filter((r) => r.priority === "Critical" || r.priority === "High").length} high priority`,
      change: "Action required",
      tone: "danger",
    },
    {
      label: "Outstanding quality",
      value: String(
        requirements.filter((r) =>
          ["Scheduled", "Awaiting verification", "Non-conformance"].includes(r.status),
        ).length,
      ),
      icon: ClipboardCheck,
      key: "quality/matrix",
      detail: "3 hold points to release",
      change: `${Math.round((accepted.length / (requirements.length || 1)) * 100)}% completed`,
      tone: "quality",
    },
  ];
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="page-eyebrow">
            <span className="live-dot" />
            PROJECT WORKSPACE
          </div>
          <h1>Project overview</h1>
          <p>Safety, quality and operational readiness at a glance.</p>
        </div>
        <div className="page-heading-actions">
          <span className="today">
            <CalendarDays size={15} />
            Tue, 1 Dec 2026
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPeriod(period === "This week" ? "This month" : "This week")}
          >
            <CalendarDays size={14} />
            {period}
            <ChevronDown size={12} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Export dashboard"
            onClick={() => exportRecords(scoped)}
          >
            <Download size={16} />
          </Button>
        </div>
      </div>
      <div className="project-band">
        <img
          src={construction.url}
          alt="Residential towers and cranes at the Melrose Park construction site"
        />
        <div className="project-band-text">
          <span className="project-live">
            <span className="live-dot" />
            ACTIVE PROJECT
          </span>
          <h2>
            {project === "All projects" ? "Parkview project portfolio" : project.split(" · ")[0]}
          </h2>
          <p>
            {project === "All projects"
              ? "5 active projects · New South Wales"
              : `${project.split(" · ")[1] ?? "Stage 6"} · 2 towers · 45 levels · Sydney, NSW`}
          </p>
        </div>
        <div className="project-band-right">
          <span className="weather">
            <Sun size={22} />
            <strong>24°</strong>
            <span>
              Clear skies<small>Wind 12 km/h NE</small>
            </span>
          </span>
          <span className="site-operating">
            <span className="live-dot" />
            Site operating normally
          </span>
        </div>
      </div>
      <div className="kpi-grid">
        {kpis.map((k) => (
          <Link
            to="/siteguard/$"
            params={{ _splat: k.key }}
            key={k.key}
            className={`kpi-card ${k.tone}`}
          >
            <div className="kpi-label">
              {k.label}
              <span className="kpi-icon">
                <k.icon size={18} />
              </span>
            </div>
            <div className="kpi-value">
              {k.value}
              <ArrowUpRight size={18} />
            </div>
            <div className="kpi-bottom">
              <span>{k.detail}</span>
              <span className={`kpi-change ${k.tone}`}>{k.change}</span>
            </div>
          </Link>
        ))}
      </div>
      {showBrief && (
        <div className="atlas-brief">
          <span className="brief-icon">
            <Sparkles size={19} />
          </span>
          <div>
            <strong>
              Your morning briefing <span>by Atlas</span>
            </strong>
            <p>
              Level 25 concrete works are approaching. The pre-pour hold point needs release, and 4
              high-priority observations need attention.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const r = attention[1];
              if (r) setSelected(r.id);
            }}
          >
            Review actions
            <ArrowRight size={14} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Dismiss briefing"
            onClick={() => setShowBrief(false)}
          >
            <MoreHorizontal size={18} />
          </Button>
        </div>
      )}
      <div className="overview-middle">
        <section className="dashboard-section readiness">
          <div className="section-header">
            <div>
              <h3>
                <ShieldCheck size={17} />
                Site operational readiness
              </h3>
              <p>Compliance across your active workforce and work areas</p>
            </div>
            <span className="status success">
              <CircleCheck size={12} />
              On track
            </span>
          </div>
          <div className="readiness-items">
            {[
              {
                label: "Worker inductions",
                percent: 93,
                count: "274 of 294 workers cleared",
                key: "personnel",
                tone: "blue",
              },
              {
                label: "SWMS acknowledgements",
                percent: 87,
                count: "52 of 60 documents acknowledged",
                key: "swms",
                tone: "teal",
              },
              {
                label: "Equipment compliance",
                percent: 96,
                count: "48 of 50 assets compliant",
                key: "equipment",
                tone: "green",
              },
              {
                label: "Quality inspections",
                percent: 78,
                count: "156 of 200 requirements accepted",
                key: "quality/matrix",
                tone: "violet",
              },
            ].map((x) => (
              <Link
                to="/siteguard/$"
                params={{ _splat: x.key }}
                key={x.label}
                className="readiness-row"
              >
                <div>
                  <strong>{x.label}</strong>
                  <span>{x.percent}%</span>
                </div>
                <progress className={x.tone} value={x.percent} max="100" />
                <small>
                  {x.count}
                  <ChevronRight size={12} />
                </small>
              </Link>
            ))}
          </div>
          <div className="readiness-footer">
            <span className="live-dot" />
            Last updated just now
            <span>
              View compliance details
              <ArrowUpRight size={12} />
            </span>
          </div>
        </section>
        <section className="dashboard-section attention">
          <div className="section-header">
            <div>
              <h3>
                Needs your attention<span className="count-badge">{attention.length}</span>
              </h3>
              <p>Prioritised actions to keep your site moving</p>
            </div>
            <Link to="/siteguard/$" params={{ _splat: "tasks" }} className="text-link">
              View all
              <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="attention-list">
            {attention.map((r, i) => (
              <Button
                variant="ghost"
                key={r.id}
                className="attention-row"
                onClick={() => setSelected(r.id)}
              >
                <span
                  className={`attention-icon ${i === 0 ? "critical" : i === 1 ? "warning" : "info"}`}
                >
                  {i === 0 ? (
                    <TriangleAlert size={18} />
                  ) : i === 1 ? (
                    <ClipboardCheck size={18} />
                  ) : (
                    <Clock3 size={18} />
                  )}
                </span>
                <span className="attention-copy">
                  <strong>{r.title}</strong>
                  <small>
                    {r.location} <span>·</span> {r.employer}
                  </small>
                  <span className={`attention-due ${i === 0 ? "danger" : ""}`}>
                    <Clock3 size={11} />
                    {i === 0 ? "Overdue by 3 days" : i === 1 ? "Due today" : "Due tomorrow"}
                  </span>
                </span>
                <ChevronRight size={17} />
              </Button>
            ))}
          </div>
          <div className="attention-bottom">
            <ShieldCheck size={14} />
            No critical incidents reported today
            <CheckIcon />
          </div>
        </section>
      </div>
      <div className="overview-lower">
        <section className="dashboard-section safety-trends">
          <div className="section-header">
            <div>
              <h3>Safety performance</h3>
              <p>Observations raised and closed</p>
            </div>
            <span className="chart-period">
              {period === "This week" ? "Last 7 days" : "Last 4 weeks"}
            </span>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-raised" />
              Raised
            </span>
            <span>
              <i className="legend-closed" />
              Closed
            </span>
            <strong>
              <span className="success-text">↓ 16%</span> vs previous week
            </strong>
          </div>
          <div className="bar-chart">
            <div className="chart-y">
              <span>12</span>
              <span>8</span>
              <span>4</span>
              <span>0</span>
            </div>
            <div className="chart-plot">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
                <div className="bar-day" key={day}>
                  <div className="bars">
                    <span className={`bar raised height-${[6, 8, 4, 7, 5, 2, 3][i]}`} />
                    <span className={`bar closed height-${[4, 6, 7, 8, 6, 3, 5][i]}`} />
                  </div>
                  <small>{day}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-summary">
            <span>
              <strong>42</strong> observations raised
            </span>
            <span>
              <strong>48</strong> closed this week
            </span>
            <Link to="/siteguard/$" params={{ _splat: "reports" }}>
              View report
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </section>
        <section className="dashboard-section upcoming">
          <div className="section-header">
            <div>
              <h3>Upcoming inspections</h3>
              <p>Your next scheduled site checks</p>
            </div>
            <Link to="/siteguard/$" params={{ _splat: "inspections" }} className="text-link">
              View all
              <ArrowUpRight size={12} />
            </Link>
          </div>
          {scoped
            .filter((r) => r.kind === "inspections")
            .slice(0, 3)
            .map((r, i) => (
              <Button
                key={r.id}
                variant="ghost"
                className="upcoming-row"
                onClick={() => setSelected(r.id)}
              >
                <span className="date-tile">
                  <small>DEC</small>
                  <strong>
                    {i + 1 < 10 ? "0" : ""}
                    {i + 1}
                  </strong>
                </span>
                <span>
                  <strong>{r.title}</strong>
                  <small>
                    {r.location} · {r.owner}
                  </small>
                </span>
                <Status status={i === 0 ? "Today" : "Scheduled"} />
              </Button>
            ))}
        </section>
      </div>
      <section className="dashboard-section compliance">
        <div className="section-header">
          <div>
            <h3>
              <Building2 size={17} />
              Contractor compliance
            </h3>
            <p>Safety and quality performance across active employers</p>
          </div>
          <Link to="/siteguard/$" params={{ _splat: "employers" }} className="text-link">
            View all employers
            <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Employer</th>
                <th>Workers on site</th>
                <th>Compliance</th>
                <th>Open observations</th>
                <th>Quality completion</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {scoped
                .filter((r) => r.kind === "employers")
                .slice(0, 4)
                .map((r, i) => (
                  <tr
                    key={r.id}
                    onClick={() => setSelected(r.id)}
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setSelected(r.id)}
                  >
                    <td>
                      <span className={`employer-monogram tone-${i}`}>
                        <Building2 size={16} />
                      </span>
                      <span>
                        <strong>{r.employer}</strong>
                        <small>
                          {
                            [
                              "Formwork & structure",
                              "Mechanical services",
                              "Hydraulic services",
                              "Civil works",
                            ][i]
                          }
                        </small>
                      </span>
                    </td>
                    <td>
                      {[48, 32, 26, 18][i]}
                      <span className="table-muted"> workers</span>
                    </td>
                    <td>
                      <span className="compliance-meter">
                        <progress value={[92, 98, 96, 88][i]} max="100" />
                        <strong>{[92, 98, 96, 88][i]}%</strong>
                      </span>
                    </td>
                    <td>
                      <span className={`observation-number ${i === 0 ? "needs-action" : ""}`}>
                        {
                          scoped.filter(
                            (x) =>
                              x.employer === r.employer &&
                              x.kind === "observations" &&
                              x.status !== "Closed",
                          ).length
                        }
                      </span>
                    </td>
                    <td>
                      <span className="quality-percent">{[85, 93, 90, 82][i]}%</span>
                    </td>
                    <td>
                      <Status status={i === 3 ? "Pending approval" : "Approved"} />
                    </td>
                    <td>
                      <ChevronRight size={15} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
      {selected && <RecordDrawer key={selected} id={selected} onClose={() => setSelected("")} />}
    </>
  );
}
function CheckIcon() {
  return <CircleCheck size={14} className="success-text" />;
}
