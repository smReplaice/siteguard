import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Download,
  SlidersHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  MoreHorizontal,
  LayoutList,
  CalendarDays,
  Check,
  Clock3,
  AlertTriangle,
  Minus,
  Table2,
  Building2,
  Sparkles,
  ArrowUpRight,
  Link2,
  FileCheck2,
  Settings2,
  CircleCheck,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteGuard } from "./store";
import { labels, employers } from "./domain";
import { CreateModal, RecordDrawer, Status, exportRecords } from "./ui";
export function Workspace({ workspace }: { workspace: string }) {
  if (workspace === "quality/matrix") return <QualityMatrix />;
  if (workspace === "quality") return <QualityOverview />;
  if (workspace === "settings") return <SettingsWorkspace />;
  return <Register workspace={workspace} />;
}
export function Register({ workspace }: { workspace: string }) {
  const { records, project } = useSiteGuard();
  const [view, setView] = useState("All");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(false);
  const [employer, setEmployer] = useState("All employers");
  const [sort, setSort] = useState(false);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState("");
  const [create, setCreate] = useState(false);
  const [mode, setMode] = useState("list");
  const [checked, setChecked] = useState<string[]>([]);
  const [compact, setCompact] = useState(false);
  const kinds =
    workspace === "tasks"
      ? ["observations", "inspections", "permits", "quality/issues"]
      : workspace === "reports"
        ? ["observations", "inspections", "permits"]
        : [workspace];
  const scoped = records.filter(
    (r) => kinds.includes(r.kind) && (project === "All projects" || r.project === project),
  );
  const filtered = useMemo(
    () =>
      scoped
        .filter(
          (r) =>
            (view === "All" ||
              view === "Assigned to me" ||
              view === r.status ||
              (view === "Overdue" && r.due === "28 Nov 2026" && r.status !== "Closed")) &&
            (employer === "All employers" || r.employer === employer) &&
            `${r.id} ${r.title} ${r.employer} ${r.location}`
              .toLowerCase()
              .includes(search.toLowerCase()),
        )
        .sort((a, b) => (sort ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title))),
    [scoped, view, employer, search, sort],
  );
  const views =
    workspace === "personnel" || workspace === "employers" || workspace === "equipment"
      ? ["All", "Pending approval", "Approved"]
      : ["All", "Open", "Overdue", "In progress", "Awaiting verification", "Closed"];
  const count = (v: string) =>
    scoped.filter(
      (r) =>
        v === "All" ||
        r.status === v ||
        (v === "Overdue" && r.due === "28 Nov 2026" && r.status !== "Closed"),
    ).length;
  const title = labels[workspace] ?? "Site records";
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="page-eyebrow">
            {workspace.startsWith("quality") ? "QUALITY ASSURANCE" : "SITEGUARD WORKSPACE"}
          </div>
          <h1>{title}</h1>
          <p>
            {workspace === "observations"
              ? "Manage site issues, evidence and corrective actions."
              : workspace === "personnel"
                ? "One workforce register. Every credential, induction and clearance."
                : workspace === "tasks"
                  ? "Your safety and quality actions, connected to the original records."
                  : `Manage ${title.toLowerCase()} across your project.`}
          </p>
        </div>
        <div className="page-heading-actions">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              exportRecords(
                checked.length ? filtered.filter((r) => checked.includes(r.id)) : filtered,
              )
            }
          >
            <Download size={15} />
            Export{checked.length ? ` (${checked.length})` : ""}
          </Button>
          {!["tasks", "reports"].includes(workspace) && (
            <Button size="sm" onClick={() => setCreate(true)}>
              <Plus size={15} />
              {workspace === "personnel"
                ? "Register worker"
                : workspace === "observations"
                  ? "New observation"
                  : workspace === "permits"
                    ? "Request permit"
                    : "New record"}
            </Button>
          )}
        </div>
      </div>
      <div className="register-workspace">
        <div className="saved-views">
          {views.map((v) => (
            <Button
              variant="ghost"
              key={v}
              className={view === v ? "active-view" : ""}
              onClick={() => {
                setView(v);
                setPage(0);
              }}
            >
              {v}
              <span>{count(v)}</span>
            </Button>
          ))}
        </div>
        <div className="filter-bar">
          <div className="register-search">
            <Search size={16} />
            <input
              aria-label={`Search ${title.toLowerCase()}`}
              placeholder={`Search ${title.toLowerCase()}…`}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          </div>
          <Button variant="outline" size="sm" onClick={() => setFilter(!filter)}>
            <SlidersHorizontal size={14} />
            Filters{employer !== "All employers" && <span className="count-badge">1</span>}
          </Button>
          <div className="filter-bar-right">
            <Button
              variant="ghost"
              size="icon"
              title="Toggle table density"
              onClick={() => setCompact(!compact)}
            >
              <Settings2 size={16} />
            </Button>
            <div className="view-switch">
              <Button
                variant="ghost"
                size="icon"
                className={mode === "list" ? "selected" : ""}
                title="List view"
                onClick={() => setMode("list")}
              >
                <LayoutList size={15} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={mode === "calendar" ? "selected" : ""}
                title="Schedule view"
                onClick={() => setMode("calendar")}
              >
                <CalendarDays size={15} />
              </Button>
            </div>
          </div>
        </div>
        {filter && (
          <div className="expanded-filters">
            <label>
              Employer{" "}
              <select
                value={employer}
                onChange={(e) => {
                  setEmployer(e.target.value);
                  setPage(0);
                }}
              >
                {["All employers", ...employers].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <Button
              variant="link"
              size="sm"
              onClick={() => {
                setEmployer("All employers");
                setView("All");
                setSearch("");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
        {mode === "list" ? (
          <div className="table-scroll">
            <table className={`register-table ${compact ? "compact" : ""}`}>
              <thead>
                <tr>
                  <th>
                    <input
                      aria-label="Select all visible records"
                      type="checkbox"
                      checked={filtered.length > 0 && checked.length === filtered.length}
                      onChange={(e) =>
                        setChecked(e.target.checked ? filtered.map((r) => r.id) : [])
                      }
                    />
                  </th>
                  <th>
                    <Button variant="ghost" size="sm" onClick={() => setSort(!sort)}>
                      {workspace === "personnel"
                        ? "Worker"
                        : workspace === "employers"
                          ? "Employer"
                          : "Record"}
                      <ArrowUpDown size={12} />
                    </Button>
                  </th>
                  <th>Location</th>
                  <th>{workspace === "employers" ? "Responsible contact" : "Employer"}</th>
                  <th>Assigned to</th>
                  <th>Priority</th>
                  <th>Due date</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.slice(page * 10, page * 10 + 10).map((r) => (
                  <tr
                    key={r.id}
                    tabIndex={0}
                    onClick={() => setSelected(r.id)}
                    onKeyDown={(e) => e.key === "Enter" && setSelected(r.id)}
                  >
                    <td onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select ${r.id}`}
                        checked={checked.includes(r.id)}
                        onChange={(e) =>
                          setChecked(
                            e.target.checked
                              ? [...checked, r.id]
                              : checked.filter((x) => x !== r.id),
                          )
                        }
                      />
                    </td>
                    <td>
                      <span className="record-reference">{r.id}</span>
                      <strong>{r.title}</strong>
                    </td>
                    <td>{r.location}</td>
                    <td>{r.employer}</td>
                    <td>
                      <span className="owner-cell">
                        <span className="avatar tiny">
                          {r.owner
                            .split(" ")
                            .map((x) => x[0])
                            .join("")}
                        </span>
                        {r.owner}
                      </span>
                    </td>
                    <td>
                      <Status status={r.priority} />
                    </td>
                    <td
                      className={
                        r.due === "28 Nov 2026" && r.status !== "Closed" ? "overdue-text" : ""
                      }
                    >
                      {r.due}
                    </td>
                    <td>
                      <Status status={r.status} />
                    </td>
                    <td>
                      <ChevronRight size={15} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="empty-state">
                <Search size={26} />
                <h3>No matching records</h3>
                <p>Try another search or clear your filters.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setView("All");
                    setEmployer("All employers");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="schedule-grid">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <div className="schedule-day" key={day}>
                <span>DEC</span>
                <h3>{day}</h3>
                {filtered
                  .filter((_, i) => i % 7 === day - 1)
                  .slice(0, 4)
                  .map((r) => (
                    <Button variant="outline" key={r.id} onClick={() => setSelected(r.id)}>
                      <small>{r.id}</small>
                      <strong>{r.title}</strong>
                      <Status status={r.status} />
                    </Button>
                  ))}
              </div>
            ))}
          </div>
        )}
        <div className="table-footer">
          <span>
            {filtered.length === 0 ? "0" : page * 10 + 1}–
            {Math.min((page + 1) * 10, filtered.length)} of {filtered.length} records
            {checked.length > 0 && ` · ${checked.length} selected`}
          </span>
          <div>
            <span>10 per page</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Previous page"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft size={15} />
            </Button>
            <span className="page-number">{page + 1}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Next page"
              disabled={(page + 1) * 10 >= filtered.length}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      </div>
      {selected && <RecordDrawer key={selected} id={selected} onClose={() => setSelected("")} />}
      {create && (
        <CreateModal kind={workspace} onClose={() => setCreate(false)} onCreated={setSelected} />
      )}
    </>
  );
}
export function QualityMatrix() {
  const { records, project } = useSiteGuard();
  const [tower, setTower] = useState("A");
  const [selected, setSelected] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [programme, setProgramme] = useState(false);
  const [range, setRange] = useState("Levels 18–26");
  const trades = ["Formwork", "Reinforcement", "Pre-pour", "Concrete", "Hydraulic", "Electrical"];
  const floors =
    range === "Levels 18–26"
      ? [26, 25, 24, 23, 22, 21, 20, 19, 18]
      : [17, 16, 15, 14, 13, 12, 11, 10, 9];
  const scoped = records.filter(
    (r) =>
      r.kind === "requirement" &&
      r.location.startsWith(`Tower ${tower}`) &&
      floors.some((f) => r.location === `Tower ${tower} · Level ${f}`) &&
      trades.some((t) => r.title.startsWith(t)),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="page-eyebrow">QUALITY ASSURANCE</div>
          <h1>Quality matrix</h1>
          <p>
            {project} <span>·</span> Tower {tower}
          </p>
        </div>
        <div className="page-heading-actions">
          <Button variant="outline" size="sm" onClick={() => exportRecords(scoped)}>
            <Download size={15} />
            Export matrix
          </Button>
          <Button variant="outline" size="sm" onClick={() => setProgramme(!programme)}>
            <Link2 size={15} />
            {programme ? "Location view" : "Programme view"}
          </Button>
        </div>
      </div>
      <div className="matrix-summary">
        {[
          {
            title: "Accepted requirements",
            value: scoped.filter((r) => r.status === "Accepted").length,
            denom: scoped.length,
            tone: "success",
            icon: CircleCheck,
          },
          {
            title: "Awaiting inspection",
            value: scoped.filter((r) => ["Scheduled", "Awaiting verification"].includes(r.status))
              .length,
            tone: "warning",
            icon: Clock3,
          },
          {
            title: "Non-conformances",
            value: scoped.filter((r) => r.status === "Non-conformance").length,
            tone: "danger",
            icon: AlertTriangle,
          },
        ].map((k) => (
          <div className="matrix-kpi" key={k.title}>
            <span>
              {k.title}
              <k.icon size={18} />
            </span>
            <strong className={`${k.tone}-text`}>
              {k.value}
              {k.denom && <small> / {k.denom}</small>}
            </strong>
          </div>
        ))}
      </div>
      <div className="matrix-toolbar">
        <div className="view-switch">
          <Button
            variant="ghost"
            className={tower === "A" ? "selected" : ""}
            onClick={() => setTower("A")}
          >
            <Building2 size={14} />
            Tower A
          </Button>
          <Button
            variant="ghost"
            className={tower === "B" ? "selected" : ""}
            onClick={() => setTower("B")}
          >
            <Building2 size={14} />
            Tower B
          </Button>
        </div>
        <select aria-label="Floor range" value={range} onChange={(e) => setRange(e.target.value)}>
          <option>Levels 18–26</option>
          <option>Levels 9–17</option>
        </select>
        <select
          aria-label="Inspection status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {[
            "All statuses",
            "Accepted",
            "Awaiting verification",
            "Scheduled",
            "Non-conformance",
            "Not started",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <span className="matrix-toolbar-right">
          <Table2 size={15} />
          {programme ? "Pulse linkage · Simulated" : "Location-based view"}
        </span>
      </div>
      <div className="quality-matrix-wrapper">
        <table className="quality-matrix">
          <thead>
            <tr>
              <th>
                <Building2 size={14} />
                Location
              </th>
              {trades.map((t) => (
                <th key={t}>
                  {t}
                  <small>{t === "Pre-pour" ? "Hold point" : "Inspection"}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {floors.map((f) => (
              <tr key={f}>
                <th>
                  <span className="floor-label">Level {f}</span>
                  <small>
                    Tower {tower}
                    {programme ? " · Planned 3 Dec" : ""}
                  </small>
                </th>
                {trades.map((t) => {
                  const r = scoped.find(
                    (x) => x.location === `Tower ${tower} · Level ${f}` && x.title.startsWith(t),
                  );
                  if (!r) return <td key={t} />;
                  const s = r.status;
                  return (
                    <td key={t}>
                      <Button
                        variant="ghost"
                        aria-label={`Level ${f} ${t}: ${s}`}
                        className={`matrix-cell ${s === "Accepted" ? "accepted" : s === "Non-conformance" ? "nonconformance" : s === "Not started" ? "notstarted" : "awaiting"} ${status !== "All statuses" && status !== s ? "dimmed" : ""} ${selected === r.id ? "cell-selected" : ""}`}
                        onClick={() => setSelected(r.id)}
                        title={`${t} · ${s}`}
                      >
                        {s === "Accepted" ? (
                          <Check size={17} />
                        ) : s === "Non-conformance" ? (
                          <AlertTriangle size={17} />
                        ) : s === "Not started" ? (
                          <Minus size={15} />
                        ) : (
                          <Clock3 size={17} />
                        )}
                      </Button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrix-legend">
        {[
          ["notstarted", "Not started"],
          ["awaiting", "Awaiting inspection"],
          ["nonconformance", "Non-conformance"],
          ["accepted", "Accepted"],
        ].map(([tone, label]) => (
          <span key={tone}>
            <i className={tone} />
            {label}
          </span>
        ))}
        <span className="matrix-legend-right">
          <ShieldCheck size={13} />
          Verified work. Clear next steps.
        </span>
      </div>
      <div className="matrix-programme">
        <span className="brief-icon">
          <Link2 size={19} />
        </span>
        <div>
          <strong>Programme readiness · Level 25 concrete works</strong>
          <p>
            Pre-pour verification remains outstanding. Inspection evidence and authorised release
            are required before proceeding.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const r = scoped.find(
              (x) => x.location === `Tower ${tower} · Level 25` && x.title.startsWith("Pre-pour"),
            );
            if (r) setSelected(r.id);
          }}
        >
          Review hold point
          <ArrowUpRight size={14} />
        </Button>
      </div>
      {selected && <RecordDrawer key={selected} id={selected} onClose={() => setSelected("")} />}
    </>
  );
}
function QualityOverview() {
  const { records, project } = useSiteGuard();
  const scoped = records.filter((r) => r.project === project && r.kind === "requirement");
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="page-eyebrow">QUALITY ASSURANCE</div>
          <h1>Quality overview</h1>
          <p>Inspection readiness, accepted work and outstanding requirements.</p>
        </div>
      </div>
      <div className="matrix-summary">
        {["Accepted", "Awaiting verification", "Non-conformance"].map((s) => (
          <div className="matrix-kpi" key={s}>
            <Status status={s} />
            <strong>{scoped.filter((r) => r.status === s).length}</strong>
          </div>
        ))}
      </div>
      <Register workspace="quality/itp" />
    </>
  );
}
function SettingsWorkspace() {
  const [tab, setTab] = useState("Integrations");
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState(true);
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="page-eyebrow">MANAGEMENT</div>
          <h1>Workspace settings</h1>
          <p>Manage your project preferences and connected applications.</p>
        </div>
      </div>
      <div className="saved-views">
        {["Integrations", "Notifications", "Compliance", "Workflows", "Audit log"].map((t) => (
          <Button
            key={t}
            variant="ghost"
            className={tab === t ? "active-view" : ""}
            onClick={() => {
              setTab(t);
              setSaved(false);
            }}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Integrations" ? (
        <div className="integrations-grid">
          {["Pulse", "ProcureFlow", "PayFlow", "Vault", "ResourceFlow", "Atlas"].map((x) => (
            <section className="integration-card" key={x}>
              <span className="integration-icon">
                <Link2 size={24} />
              </span>
              <div>
                <h3>{x}</h3>
                <p>
                  {x === "Pulse"
                    ? "Programme-linked inspection readiness"
                    : x === "PayFlow"
                      ? "Contractor HSEQ assessment summary"
                      : x === "Vault"
                        ? "Shared document and evidence repository"
                        : x === "Atlas"
                          ? "Contextual site briefings and reminders"
                          : x === "ProcureFlow"
                            ? "Employer mobilisation and awarded packages"
                            : "Workforce assignments and authorised resources"}
                </p>
                <Status status="Simulated" />
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="settings-form">
          <h3>{tab}</h3>
          <p className="muted">
            Project-level demonstration preferences. No external services are changed.
          </p>
          <label className="checkbox-label">
            <input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />
            {tab === "Notifications"
              ? "Routine email reminders"
              : tab === "Compliance"
                ? "Require evidence before verification"
                : tab === "Workflows"
                  ? "Require authorised review before completion"
                  : "Include record changes in export"}
          </label>
          <Button onClick={() => setSaved(true)}>
            {saved ? (
              <>
                <Check size={16} />
                Preferences saved
              </>
            ) : (
              "Save preferences"
            )}
          </Button>
        </section>
      )}
    </>
  );
}
