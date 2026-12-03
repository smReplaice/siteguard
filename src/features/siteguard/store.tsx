import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { seedRecords, projects, recordPrefix, type SiteRecord } from "./domain";
interface Store {
  records: SiteRecord[];
  project: string;
  setProject: (p: string) => void;
  update: (id: string, patch: Partial<SiteRecord>) => void;
  add: (r: SiteRecord) => void;
  ready: boolean;
}
const Context = createContext<Store | null>(null);
const DB = "siteguard-demo";
async function database() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("state");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export function SiteGuardProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState(seedRecords);
  const [project, setProject] = useState(projects[0] ?? "");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    database()
      .then((db) => {
        const request = db.transaction("state").objectStore("state").get("records");
        request.onsuccess = () => {
          if (Array.isArray(request.result))
            setRecords(
              request.result.map((r: SiteRecord) =>
                r.kind === "requirement"
                  ? r
                  : { ...r, id: `${recordPrefix(r.kind)}-${r.id.split("-").at(-1)}` },
              ),
            );
          setReady(true);
        };
        request.onerror = () => setReady(true);
      })
      .catch(() => setReady(true));
  }, []);
  useEffect(() => {
    if (!ready) return;
    database()
      .then((db) => {
        db.transaction("state", "readwrite").objectStore("state").put(records, "records");
      })
      .catch(() => {});
  }, [records, ready]);
  return (
    <Context.Provider
      value={{
        records,
        project,
        setProject,
        ready,
        update: (id, patch) =>
          setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
        add: (r) => setRecords((prev) => [r, ...prev]),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useSiteGuard() {
  const context = useContext(Context);
  if (!context) throw new Error("SiteGuard provider required");
  return context;
}
