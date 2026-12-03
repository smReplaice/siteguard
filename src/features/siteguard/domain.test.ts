import { describe, it, expect } from "vitest";
import { seedRecords, nextStatus, canVerify } from "./domain";
describe("Connected SiteGuard records", () => {
  it("keeps five project scopes and at least 1000 location-specific quality requirements", () => {
    const records = seedRecords();
    expect(new Set(records.map((r) => r.project)).size).toBe(5);
    expect(records.filter((r) => r.kind === "requirement").length).toBeGreaterThanOrEqual(1000);
  });
  it("provides 300 workers and 100 observations", () => {
    const records = seedRecords();
    expect(records.filter((r) => r.kind === "personnel").length).toBe(300);
    expect(records.filter((r) => r.kind === "observations").length).toBe(100);
  });
  it("uses unique canonical references for every record", () => {
    const records = seedRecords();
    expect(new Set(records.map((r) => r.id)).size).toBe(records.length);
  });
  it("does not close an open corrective action directly", () => {
    expect(nextStatus("Open")).toBe("In progress");
    expect(nextStatus("In progress")).toBe("Awaiting verification");
    expect(nextStatus("Awaiting verification")).toBe("Closed");
  });
  it("requires completion evidence before verification", () => {
    const record = seedRecords().find((r) => r.kind === "observations");
    if (!record) throw new Error("Missing observation");
    expect(canVerify({ ...record, status: "Awaiting verification", evidence: "" })).toBe(false);
    expect(
      canVerify({
        ...record,
        status: "Awaiting verification",
        evidence: "Edge protection installed and inspected",
      }),
    ).toBe(true);
    expect(canVerify({ ...record, status: "Open", evidence: "Photo recorded" })).toBe(false);
  });
});
