import { useState } from "react";
import NestedTable from "./NestedTable";

const columnGroups = [
  { id: "name", label: "Name", fixed: true },
  { id: "role", label: "Role", fixed: true },
  {
    id: "performance", label: "Performance",
    children: [
      { id: "perf_q1", label: "Q1" },
      { id: "perf_q2", label: "Q2" },
      { id: "perf_q3", label: "Q3" },
      { id: "perf_q4", label: "Q4" },
    ]
  },
  {
    id: "skills", label: "Skills",
    children: [
      { id: "skill_tech", label: "Technical" },
      { id: "skill_lead", label: "Leadership" },
      { id: "skill_comm", label: "Comms" },
    ]
  },
];

const rows = [
  { name: "Aria Chen",    role: "Eng Lead",       perf_q1: 94, perf_q2: 91, perf_q3: 97, perf_q4: 95,  skill_tech: 95, skill_lead: 82, skill_comm: 78},
  { name: "Marcus Webb",  role: "Sr. Engineer",   perf_q1: 88, perf_q2: 86, perf_q3: 90, perf_q4: 89,  skill_tech: 91, skill_lead: 68, skill_comm: 72},
  { name: "Priya Nair",   role: "Product Mgr",    perf_q1: 96, perf_q2: 94, perf_q3: 92, perf_q4: 98,  skill_tech: 72, skill_lead: 94, skill_comm: 96},
  { name: "Tomás Rivera", role: "Designer",       perf_q1: 82, perf_q2: 88, perf_q3: 85, perf_q4: 87,  skill_tech: 78, skill_lead: 60, skill_comm: 88},
  { name: "Yuki Tanaka",  role: "Data Scientist", perf_q1: 91, perf_q2: 93, perf_q3: 89, perf_q4: 94,  skill_tech: 97, skill_lead: 70, skill_comm: 74},
  { name: "Rohan Mehta",  role: "Tech Lead",      perf_q1: 97, perf_q2: 95, perf_q3: 98, perf_q4: 96,  skill_tech: 98, skill_lead: 90, skill_comm: 84},
];

function getVisibleColumns(groups, expanded) {
  const cols = [];
  for (const g of groups) {
    if (!g.children) {
      cols.push({ ...g, isChild: false });
    } else if (expanded.has(g.id)) {
      cols.push({ ...g, isChild: false, isParent: true });
      for (const child of g.children) {
        cols.push({ ...child, isChild: true, groupId: g.id });
      }
    } else {
      cols.push({ ...g, isChild: false, isParent: true });
    }
  }
  return cols;
}

export default function App() {
  const [expanded, setExpanded] = useState(new Set());

  const toggle = (id) => {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const cols = getVisibleColumns(columnGroups, expanded);

  const cellValue = (row, col) => {
    if (col.isParent && !expanded.has(col.id)) {
      const vals = col.children.map(c => row[c.id]).filter(v => typeof v === "number");
      if (vals.length) return `${Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)} avg`;
      return "···";
    }
    const v = row[col.id];
    return v !== undefined ? v : "—";
  };

  return (
    <div style={{ padding: 32, fontFamily: "system-ui, sans-serif", background: "#f9fafb", minHeight: "100vh" }}>

      <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e5e7eb", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <table style={{ borderCollapse: "collapse", width: "max-content", minWidth: "100%" }}>
          <thead>
            <tr style={{ background: "#f3f4f6", borderBottom: "2px solid #e5e7eb" }}>
              {cols.map(col => (
                <th
                  key={col.id}
                  onClick={() => col.isParent && toggle(col.id)}
                  style={{
                    padding: "10px 16px",
                    textAlign: "left",
                    fontSize: 12,
                    fontWeight: 600,
                    color: col.isChild ? "#6366f1" : "#475137",
                    border: "1px solid #e5e7eb",
                  
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {col.label}
                    {col.isParent && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: 16, height: 16, borderRadius: 4,
                        background: expanded.has(col.id) ? "#6366f1" : "#d1d5db",
                        color: "#fff",
                        fontSize: 13, fontWeight: 700, lineHeight: 1,
                        flexShrink: 0,
                      }}>
                        {expanded.has(col.id) ? "−" : "+"}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={ri}
                style={{ borderBottom: "1px solid #f3f4f6", transition: "background 0.1s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                onMouseLeave={e => e.currentTarget.style.background = ""}
              >
                {cols.map(col => (
                  <td
                    key={col.id}
                    style={{
                      padding: "10px 16px",
                      fontSize: 13,
                      color: col.isChild ? "#4338ca" : "#374151",
                      whiteSpace: "nowrap",
                      borderRight: "1px solid #f3f4f6",
                      background: col.isChild ? "#f5f3ff" : undefined,
                    }}
                  >
                    {col.id === "status" ? (
                      <span style={{
                        padding: "2px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500,
                        background: row.status === "Active" ? "#dcfce7" : "#fef9c3",
                        color: row.status === "Active" ? "#166534" : "#854d0e",
                      }}>
                        {row.status}
                      </span>
                    ) : cellValue(row, col)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
