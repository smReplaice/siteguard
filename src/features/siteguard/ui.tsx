import {
  CheckCircle2,
  Clock3,
  AlertTriangle,
  Circle,
  X,
  ArrowUpRight,
  Send,
  Paperclip,
  Check,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSiteGuard } from "./store";
import {
  canVerify,
  nextStatus,
  employers,
  recordPrefix,
  type SiteRecord,
  type RecordStatus,
} from "./domain";
export function Status({ status }: { status: string }) {
  const success = ["Accepted", "Approved", "Closed"].includes(status);
  const danger = ["Critical", "Non-conformance", "Overdue"].includes(status);
  const pending = ["Awaiting verification", "Pending approval", "Scheduled", "High"].includes(
    status,
  );
  const Icon = success ? CheckCircle2 : danger ? AlertTriangle : pending ? Clock3 : Circle;
  return (
    <span
      className={`status ${success ? "success" : danger ? "danger" : pending ? "warning" : "neutral"}`}
    >
      <Icon size={12} />
      {status}
    </span>
  );
}
export function RecordDrawer({ id, onClose }: { id: string; onClose: () => void }) {
  const { records, update } = useSiteGuard();
  const r = records.find((x) => x.id === id);
  const [tab, setTab] = useState("Overview");
  const [comment, setComment] = useState("");
  const [evidence, setEvidence] = useState("");
  const [error, setError] = useState("");
  if (!r) return null;
  const action =
    r.status === "Awaiting verification"
      ? "Verify & close"
      : r.status === "Pending approval"
        ? "Approve record"
        : r.status === "Open"
          ? "Start corrective action"
          : r.status === "In progress"
            ? "Submit rectification"
            : r.status === "Not started"
              ? "Schedule inspection"
              : r.status === "Scheduled"
                ? "Submit inspection"
                : r.status === "Non-conformance"
                  ? "Start rectification"
                  : "Reopen record";
  function advance() {
    if (!r) return;
    if (r.status === "Awaiting verification" && !canVerify(r)) {
      setError("Add completion evidence before verifying this record.");
      setTab("Evidence");
      return;
    }
    if (["In progress", "Scheduled"].includes(r.status) && !r.evidence) {
      setError("Add your rectification or inspection evidence first.");
      setTab("Evidence");
      return;
    }
    update(r.id, {
      status: ["Closed", "Accepted", "Approved"].includes(r.status) ? "Open" : nextStatus(r.status),
    });
    setError("");
  }
  return (
    <>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="record-drawer" aria-label="Record details">
        <div className="drawer-top">
          <span className="mono">{r.id}</span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              title="Copy record reference"
              onClick={() => navigator.clipboard?.writeText(r.id)}
            >
              <ArrowUpRight />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Close record" onClick={onClose}>
              <X />
            </Button>
          </div>
        </div>
        <div className="drawer-heading">
          <Status status={r.status} />
          <h2>{r.title}</h2>
          <p>{r.project}</p>
        </div>
        <div className="record-tabs">
          {["Overview", "Evidence", "Activity"].map((t) => (
            <Button
              variant="ghost"
              key={t}
              className={tab === t ? "selected" : ""}
              onClick={() => setTab(t)}
            >
              {t}
              {t === "Activity" && r.comments.length > 0 ? ` (${r.comments.length})` : ""}
            </Button>
          ))}
        </div>
        <div className="drawer-body">
          {tab === "Overview" ? (
            <>
              <div className="detail-grid">
                <div>
                  <label>Location</label>
                  <p>{r.location}</p>
                </div>
                <div>
                  <label>Priority</label>
                  <Status status={r.priority} />
                </div>
                <div>
                  <label>Employer</label>
                  <p>{r.employer}</p>
                </div>
                <div>
                  <label>Assigned to</label>
                  <p>{r.owner}</p>
                </div>
                <div>
                  <label>Due date</label>
                  <p>{r.due}</p>
                </div>
                <div>
                  <label>Source</label>
                  <p>SiteGuard · Demo record</p>
                </div>
              </div>
              <section className="detail-section">
                <h3>Required action</h3>
                <p>
                  {r.kind === "requirement"
                    ? "Complete the linked inspection, attach the required evidence and obtain authorised verification before progressing the works."
                    : "Review the site record, complete the required checks and submit evidence for verification."}
                </p>
                <div className="workflow">
                  <span className="done">
                    <Check size={12} />
                    Recorded
                  </span>
                  <ArrowRight size={12} />
                  <span
                    className={
                      ["In progress", "Awaiting verification", "Closed"].includes(r.status)
                        ? "done"
                        : ""
                    }
                  >
                    Action
                  </span>
                  <ArrowRight size={12} />
                  <span className={r.status === "Closed" ? "done" : ""}>Verified</span>
                </div>
              </section>
              <section className="detail-section">
                <h3>Related records</h3>
                {records
                  .filter(
                    (x) =>
                      x.employer === r.employer &&
                      x.project === r.project &&
                      x.id !== r.id &&
                      ["observations", "inspections", "quality/itp"].includes(x.kind),
                  )
                  .slice(0, 3)
                  .map((x) => (
                    <div className="related-record" key={x.id}>
                      <span className="mono">{x.id}</span>
                      <span>{x.title}</span>
                      <Status status={x.status} />
                    </div>
                  ))}
              </section>
            </>
          ) : tab === "Evidence" ? (
            <>
              <h3>Completion evidence</h3>
              <p className="muted text-sm mb-4">
                Evidence is stored in this local demonstration, not submitted to an external
                service.
              </p>
              {r.evidence && (
                <div className="evidence-note">
                  <Paperclip size={16} />
                  <span>
                    {r.evidence.startsWith("data:") ? (
                      <img src={r.evidence} alt="Record completion evidence" />
                    ) : (
                      r.evidence
                    )}
                  </span>
                </div>
              )}
              <label className="form-label">
                Rectification / inspection notes
                <textarea
                  value={evidence}
                  onChange={(e) => setEvidence(e.target.value)}
                  placeholder="Describe the work completed and checks performed…"
                />
              </label>
              <label className="upload-zone">
                <Paperclip size={22} />
                <span>Attach site photograph</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 5 * 1024 * 1024) {
                      setError("Choose an image smaller than 5 MB.");
                      return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === "string") {
                        update(r.id, { evidence: reader.result });
                        setError("");
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
              <Button
                onClick={() => {
                  if (!evidence.trim()) {
                    setError("Enter completion evidence.");
                    return;
                  }
                  update(r.id, { evidence: evidence.trim() });
                  setError("");
                  setEvidence("");
                }}
              >
                Save evidence
              </Button>
            </>
          ) : (
            <>
              <h3>Activity & comments</h3>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div>
                  <strong>Record created</strong>
                  <p>Assigned to {r.owner}</p>
                  <small>28 November 2026 · 8:45 am</small>
                </div>
              </div>
              {r.comments.map((c, i) => (
                <div className="timeline-item" key={i}>
                  <span className="avatar small">JD</span>
                  <div>
                    <strong>James Davidson</strong>
                    <p>{c}</p>
                    <small>Just now</small>
                  </div>
                </div>
              ))}
              <form
                className="comment-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!comment.trim()) return;
                  update(r.id, { comments: [...r.comments, comment.trim()] });
                  setComment("");
                }}
              >
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment…"
                  aria-label="Add a comment"
                />
                <Button size="icon" aria-label="Send comment">
                  <Send size={16} />
                </Button>
              </form>
            </>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>
        <div className="drawer-footer">
          <Button
            variant="outline"
            onClick={() => {
              update(r.id, {
                comments: [...r.comments, "Reminder recorded locally for " + r.owner],
              });
              setTab("Activity");
            }}
          >
            Record reminder
          </Button>
          <Button onClick={advance}>
            {action}
            <ArrowRight size={15} />
          </Button>
        </div>
      </aside>
    </>
  );
}
export function CreateModal({
  kind,
  onClose,
  onCreated,
}: {
  kind: string;
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const { add, project } = useSiteGuard();
  const [title, setTitle] = useState("");
  const [employer, setEmployer] = useState(employers[0] ?? "");
  const [location, setLocation] = useState("Tower A · Level 25");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");
  return (
    <div className="modal-backdrop">
      <section className="create-modal" role="dialog" aria-modal="true" aria-label="Create record">
        <div className="flex justify-between items-center">
          <span className="section-eyebrow">SITEGUARD / NEW RECORD</span>
          <Button variant="ghost" size="icon" aria-label="Close creation" onClick={onClose}>
            <X />
          </Button>
        </div>
        <h2>
          {kind === "personnel"
            ? "Register worker"
            : kind === "observations"
              ? "New observation"
              : kind === "permits"
                ? "Request permit"
                : kind === "inspections"
                  ? "Start inspection"
                  : `Create ${kind.replace("quality/", "").replaceAll("-", " ")}`}
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (title.trim().length < 3) {
              setError("Enter at least 3 characters for the record title.");
              return;
            }
            const id = `${recordPrefix(kind)}-${Date.now().toString().slice(-6)}`;
            const status: RecordStatus = [
              "personnel",
              "permits",
              "employers",
              "equipment",
            ].includes(kind)
              ? "Pending approval"
              : "Open";
            add({
              id,
              kind,
              title: title.trim(),
              project: project === "All projects" ? "Melrose Park · Stage 6" : project,
              employer,
              location,
              priority,
              status,
              owner: "James Davidson",
              due: "3 Dec 2026",
              comments: [],
              evidence: "",
            });
            onClose();
            onCreated(id);
          }}
        >
          <label className="form-label">
            {kind === "personnel" ? "Worker full name" : "Title"}
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                kind === "observations" ? "Describe the issue…" : "Enter name or description…"
              }
              required
            />
          </label>
          <label className="form-label">
            Employer
            <select value={employer} onChange={(e) => setEmployer(e.target.value)}>
              {employers.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="form-label">
              Location
              <input value={location} onChange={(e) => setLocation(e.target.value)} required />
            </label>
            <label className="form-label">
              Priority
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                {["Low", "Medium", "High", "Critical"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-context">
            Project <strong>{project}</strong>
            <span>Local demonstration record</span>
          </div>
          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Create record
              <ArrowRight size={15} />
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
export function exportRecords(records: SiteRecord[]) {
  const text = [
    "Reference,Title,Employer,Location,Status,Due",
    ...records.map((r) =>
      [r.id, r.title, r.employer, r.location, r.status, r.due]
        .map((s) => '"' + s.replaceAll('"', '""') + '"')
        .join(","),
    ),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "siteguard-register.csv";
  a.click();
  URL.revokeObjectURL(url);
}
