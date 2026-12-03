export type RecordStatus =
  | "Open"
  | "In progress"
  | "Awaiting verification"
  | "Closed"
  | "Approved"
  | "Pending approval"
  | "Accepted"
  | "Scheduled"
  | "Non-conformance"
  | "Not started";
export interface SiteRecord {
  id: string;
  kind: string;
  title: string;
  project: string;
  employer: string;
  location: string;
  owner: string;
  priority: string;
  status: RecordStatus;
  due: string;
  comments: string[];
  evidence: string;
}
export const projects = [
  "Melrose Park · Stage 6",
  "The Langston · Epping",
  "Harbour Residences · Newcastle",
  "Central Quarter · Parramatta",
  "Westmead Health Precinct",
];
export const employers = [
  "Precision Formwork",
  "Pacific Hydraulics",
  "Brightline Electrical",
  "Metro Concrete",
  "Summit Scaffolding",
  "Axis Mechanical",
  "Horizon Civil",
  "Elevate Façades",
];
export const workspaces = [
  {
    group: "Workspace",
    items: [
      ["overview", "Overview"],
      ["tasks", "My Tasks"],
    ],
  },
  {
    group: "People & mobilisation",
    items: [
      ["employers", "Employers"],
      ["personnel", "Personnel"],
      ["inductions", "Inductions"],
      ["swms", "SWMS"],
      ["sds", "Safety Data Sheets"],
      ["safety-plans", "Safety Plans"],
    ],
  },
  {
    group: "Site operations",
    items: [
      ["access", "Site Access"],
      ["prestarts-meetings", "Pre-starts & Meetings"],
      ["permits", "Permits"],
      ["equipment", "Plant & Equipment"],
      ["logistics", "Logistics"],
    ],
  },
  {
    group: "Safety & environment",
    items: [
      ["inspections", "Inspections"],
      ["observations", "Observations"],
      ["incidents", "Incidents & Injuries"],
      ["environment", "Silica & Environment"],
      ["site-diary", "Site Diary"],
    ],
  },
  {
    group: "Quality assurance",
    items: [
      ["quality", "Quality Overview"],
      ["quality/itp", "ITP & ITC"],
      ["quality/matrix", "Quality Matrix"],
      ["quality/issues", "NCRs & Defects"],
      ["quality/materials", "Materials"],
      ["quality/handover", "Handover"],
    ],
  },
  {
    group: "Management",
    items: [
      ["reports", "Reports & Insights"],
      ["documents", "Documents"],
      ["settings", "Settings"],
    ],
  },
];
export const labels: Record<string, string> = Object.fromEntries(
  workspaces.flatMap((g) => g.items.map(([key, title]) => [key, title])),
);
const names = [
  "James Mitchell",
  "Sarah Chen",
  "Liam O’Brien",
  "Emma Wilson",
  "Noah Thompson",
  "Olivia Parker",
  "Jack Williams",
  "Amelia Nguyen",
];
const titles: Record<string, string[]> = {
  observations: [
    "Edge protection missing at slab edge",
    "Obstructed accessway at loading bay",
    "Dust suppression controls required",
    "Temporary cable across walkway",
    "Material storage outside designated zone",
    "Scaffold access ladder unsecured",
    "Housekeeping required – Level 12",
  ],
  inspections: [
    "Pre-pour inspection – Level 25",
    "Weekly scaffold inspection",
    "Tower crane pre-operational check",
    "Electrical installation verification",
    "Hydraulic pressure test",
    "Concrete placement inspection",
  ],
  permits: [
    "Hot works – steel connections",
    "Tower crane lifting operations",
    "Confined space – basement tank",
    "Excavation – service trench",
    "Working at height – façade",
  ],
  equipment: [
    "Liebherr 280 EC-H tower crane",
    "JLG 450AJ elevated work platform",
    "Genie GS-1932 scissor lift",
    "Putzmeister concrete pump",
    "Manitou telehandler",
  ],
  swms: [
    "Formwork installation and stripping",
    "Concrete pumping and placement",
    "Electrical rough-in works",
    "Hydraulic services installation",
    "Scaffold erection and dismantling",
  ],
  sds: [
    "Sika concrete curing compound",
    "Dulux protective coating",
    "Bostik waterproofing membrane",
    "Mobil hydraulic oil",
  ],
  incidents: [
    "Near miss – falling material",
    "First aid – minor hand injury",
    "Vehicle movement near pedestrian route",
  ],
  "quality/issues": [
    "Concrete cover below specification",
    "Hydraulic riser alignment deviation",
    "Façade sealant incomplete",
    "Fire door clearance exceeds tolerance",
  ],
  "quality/itp": [
    "Concrete works – inspection & test plan",
    "Hydraulic services ITP",
    "Structural steel ITP",
    "Waterproofing inspection checklist",
  ],
  "quality/materials": [
    "N32 structural concrete",
    "Reinforcement steel – 500N",
    "Fire-rated door assembly",
    "Waterproofing membrane",
  ],
  "quality/handover": [
    "As-built hydraulic drawings",
    "Electrical compliance certificate",
    "Fire systems commissioning",
    "Operation & maintenance manuals",
  ],
  documents: [
    "Tower A structural drawings – Rev C",
    "Project safety management plan",
    "Approved construction programme",
    "Emergency evacuation plan",
  ],
  "safety-plans": [
    "Project WHS management plan",
    "Emergency response plan",
    "Traffic management plan",
  ],
  "prestarts-meetings": [
    "Daily crew pre-start",
    "Weekly toolbox talk",
    "Safety coordination meeting",
  ],
  environment: [
    "Concrete cutting – silica controls",
    "Boundary noise monitoring",
    "Dust and air quality assessment",
  ],
  logistics: [
    "Concrete delivery – Loading Bay 1",
    "Steel reinforcement delivery",
    "Façade panel lift – Tower A",
  ],
  "site-diary": [
    "Daily site record – 1 December 2026",
    "Daily site record – 30 November 2026",
    "Daily site record – 29 November 2026",
  ],
  inductions: [
    "Melrose Park site induction",
    "Corporate safety induction",
    "Working at heights refresher",
  ],
};
const amounts: Record<string, number> = {
  employers: 40,
  personnel: 300,
  swms: 60,
  sds: 40,
  equipment: 50,
  permits: 30,
  inspections: 100,
  observations: 100,
  incidents: 15,
  "site-diary": 30,
  "quality/itp": 20,
  "quality/issues": 50,
  "quality/materials": 30,
  "quality/handover": 20,
  access: 80,
};
export function seedRecords(): SiteRecord[] {
  const records: SiteRecord[] = [];
  for (const group of workspaces)
    for (const [kind] of group.items) {
      if (
        !kind ||
        ["overview", "tasks", "quality", "quality/matrix", "settings", "reports"].includes(kind)
      )
        continue;
      for (let i = 0; i < (amounts[kind] ?? 12); i++) {
        const project = projects[i % 5] ?? projects[0] ?? "";
        const employer = employers[i % employers.length] ?? "";
        const title =
          kind === "employers"
            ? `${employer}${i >= 8 ? " · " + (Math.floor(i / 8) + 1) : ""}`
            : kind === "personnel" || kind === "access"
              ? `${names[i % 8]}${i >= 8 ? " " + (Math.floor(i / 8) + 1) : ""}`
              : (titles[kind]?.[i % (titles[kind]?.length ?? 1)] ?? labels[kind] ?? kind);
        const prefix = recordPrefix(kind);
        records.push({
          id: `${prefix}-${101 + i}`,
          kind,
          title,
          project,
          employer,
          location: `Tower ${i % 2 ? "B" : "A"} · Level ${25 - (i % 18)}`,
          owner: names[i % 8] ?? "",
          priority: i % 7 === 0 ? "Critical" : i % 3 === 0 ? "High" : i % 2 ? "Medium" : "Low",
          status:
            kind === "personnel"
              ? Math.floor(i / 5) % 5 === 0
                ? "Pending approval"
                : "Approved"
              : kind === "employers" || kind === "equipment"
                ? i % 6 === 0
                  ? "Pending approval"
                  : "Approved"
                : i % 4 === 0
                  ? "Open"
                  : i % 4 === 1
                    ? "In progress"
                    : i % 4 === 2
                      ? "Awaiting verification"
                      : "Closed",
          due: i % 5 === 0 ? "28 Nov 2026" : i % 3 === 0 ? "1 Dec 2026" : "3 Dec 2026",
          comments: [],
          evidence: "",
        });
      }
    }
  for (let floor = 1; floor <= 45; floor++)
    for (const tower of ["A", "B"])
      for (const trade of [
        "Formwork",
        "Reinforcement",
        "Pre-pour",
        "Concrete",
        "Hydraulic",
        "Electrical",
        "Mechanical",
        "Façade",
        "Waterproofing",
        "Fire services",
        "Joinery",
        "Finishes",
      ]) {
        records.push({
          id: `QA-${tower}-${floor}-${trade.replace(/\s/g, "")}`,
          kind: "requirement",
          title: `${trade} inspection – Level ${floor}`,
          project: projects[0] ?? "",
          employer:
            employers[
              [
                "Formwork",
                "Reinforcement",
                "Pre-pour",
                "Concrete",
                "Hydraulic",
                "Electrical",
              ].indexOf(trade) % 8
            ] ??
            employers[0] ??
            "",
          location: `Tower ${tower} · Level ${floor}`,
          owner: "Sarah Chen",
          priority: "Medium",
          status:
            floor < 24
              ? "Accepted"
              : floor === 24
                ? trade === "Hydraulic"
                  ? "Non-conformance"
                  : trade === "Electrical"
                    ? "Scheduled"
                    : "Accepted"
                : floor === 25
                  ? ["Formwork", "Reinforcement"].includes(trade)
                    ? "Accepted"
                    : trade === "Pre-pour"
                      ? "Awaiting verification"
                      : "Not started"
                  : "Not started",
          due: "1 Dec 2026",
          comments: [],
          evidence: "",
        });
      }
  return records;
}
export function nextStatus(status: RecordStatus): RecordStatus {
  const transitions: Partial<Record<RecordStatus, RecordStatus>> = {
    Open: "In progress",
    "In progress": "Awaiting verification",
    "Awaiting verification": "Closed",
    "Pending approval": "Approved",
    Scheduled: "Awaiting verification",
    "Not started": "Scheduled",
    "Non-conformance": "In progress",
  };
  return transitions[status] ?? status;
}
export function canVerify(record: SiteRecord): boolean {
  return record.status === "Awaiting verification" && record.evidence.trim().length > 0;
}
export function recordPrefix(kind: string): string {
  return (
    (
      { personnel: "WRK", permits: "PTW", incidents: "INC", inductions: "IND" } as Record<
        string,
        string
      >
    )[kind] ?? kind.replace("quality/", "").slice(0, 3).toUpperCase()
  );
}
