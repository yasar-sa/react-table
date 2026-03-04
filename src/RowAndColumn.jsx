import { useState } from "react";

const columns = [
  { id: "name", label: "Name" },
  { id: "role", label: "Role" },
  {
    id: "performance", label: "Performance",
    children: [
      { id: "perf_q1", label: "Q1" },
      { id: "perf_q2", label: "Q2" },
      { id: "perf_q3", label: "Q3" },
      { id: "perf_q4", label: "Q4" },
    ]
  },
];

const teams = [
  {
    id: "t1", name: "Engineering", role: "3 members",
    perf_q1: 92, perf_q2: 90, perf_q3: 94, perf_q4: 93,
    members: [
      { id: "m1", name: "Aria Chen",   role: "Eng Lead",     perf_q1: 94, perf_q2: 91, perf_q3: 97, perf_q4: 95 },
      { id: "m2", name: "Marcus Webb", role: "Sr. Engineer", perf_q1: 88, perf_q2: 86, perf_q3: 90, perf_q4: 89 },
      { id: "m3", name: "Rohan Mehta", role: "Tech Lead",    perf_q1: 97, perf_q2: 95, perf_q3: 98, perf_q4: 96 },
    ]
  },
  {
    id: "t2", name: "Product", role: "2 members",
    perf_q1: 93, perf_q2: 92, perf_q3: 91, perf_q4: 95,
    members: [
      { id: "m4", name: "Priya Nair",  role: "Product Mgr",    perf_q1: 96, perf_q2: 94, perf_q3: 92, perf_q4: 98 },
      { id: "m5", name: "Yuki Tanaka", role: "Data Scientist", perf_q1: 91, perf_q2: 93, perf_q3: 89, perf_q4: 94 },
    ]
  },
  {
    id: "t3", name: "Design", role: "2 members",
    perf_q1: 83, perf_q2: 86, perf_q3: 85, perf_q4: 86,
    members: [
      { id: "m6", name: "Tomás Rivera", role: "Designer",    perf_q1: 82, perf_q2: 88, perf_q3: 85, perf_q4: 87 },
      { id: "m7", name: "Lena Park",    role: "UI Designer", perf_q1: 84, perf_q2: 85, perf_q3: 86, perf_q4: 85 },
    ]
  },
];

function getVisibleCols(columns, expandedCols) {
  const result = [];
  for (const col of columns) {
    if (!col.children) { result.push(col); continue; }
    result.push({ ...col, isParent: true });
    if (expandedCols.has(col.id))
      col.children.forEach(c => result.push({ ...c, isChild: true }));
  }
  return result;
}

function getValue(row, col, expandedCols) {
  if (col.isParent && !expandedCols.has(col.id)) {
    const nums = col.children.map(c => row[c.id]).filter(v => typeof v === "number");
    return nums.length ? `${Math.round(nums.reduce((a, b) => a + b, 0) / nums.length)} avg` : "···";
  }
  return row[col.id] ?? "—";
}

export default function App() {
  const [expandedCols, setExpandedCols] = useState(new Set());
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleCol = id => setExpandedCols(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleRow = id => setExpandedRows(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const cols = getVisibleCols(columns, expandedCols);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#f9fafb", minHeight: "100vh" }}>

      <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #000000", background: "#fff" }}>
        <table style={{ borderCollapse: "collapse", width: "max-content", minWidth: "100%" }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "1px solid #000000" }}>
              {cols.map(col => (
                <th key={col.id}
                  onClick={() => col.isParent && toggleCol(col.id)}
                  style={{
                    padding: "8px 14px", textAlign: "left", fontSize: 12, fontWeight: 600,
                    color: col.isChild ? "#6366f1" : "#374151",
                    background: col.isChild ? "#eef2ff" : undefined,
                    borderRight: "1px solid #000000",
                    cursor: col.isParent ? "pointer" : "default",
                  }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    {col.label}
                    {col.isParent && (
                      <span style={{
                        width: 15, height: 15, borderRadius: 3, fontSize: 13, fontWeight: 700,
                        background: expandedCols.has(col.id) ? "#6366f1" : "#d1d5db",
                        color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {expandedCols.has(col.id) ? "−" : "+"}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teams.map(team => {
              const open = expandedRows.has(team.id);
              return (
                <>
                  <tr key={team.id} onClick={() => toggleRow(team.id)}
                    style={{ cursor: "pointer", background: open ? "#f0fdf4" : "#fff", borderBottom: "1px solid #e5e7eb" }}
                    onMouseEnter={e => !open && (e.currentTarget.style.background = "#f9fafb")}
                    onMouseLeave={e => !open && (e.currentTarget.style.background = "#fff")}>
                    {cols.map((col, i) => (
                      <td key={col.id} style={{
                        padding: "8px 14px", fontSize: 13, fontWeight: 600,
                        color: col.isChild ? "#4338ca" : "#111",
                        background: col.isChild ? "#ede9fe" : (open ? "#f0fdf4" : undefined),
                        borderRight: "1px solid #000000", whiteSpace: "nowrap",
                      }}>
                        {i === 0 ? (
                          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 9, display: "inline-block", transform: open ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.15s" }}>▶</span>
                            {team.name}
                            <span style={{ fontWeight: 400, fontSize: 11, color: "#9ca3af" }}>({team.members.length})</span>
                          </span>
                        ) : getValue(team, col, expandedCols)}
                      </td>
                    ))}
                  </tr>
                  {open && team.members.map(m => (
                    <tr key={m.id} style={{ background: "#fff", borderBottom: "1px solid #000000" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                      onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                      {cols.map((col, i) => (
                        <td key={col.id} style={{
                          padding: "7px 14px", fontSize: 13,
                          color: col.isChild ? "#4338ca" : "#374151",
                          background: col.isChild ? "#f5f3ff" : undefined,
                          borderRight: "1px solid #000000", whiteSpace: "nowrap",
                        }}>
                          {i === 0 ? (
                            <span style={{ paddingLeft: 20, color: "#6b7280", display: "flex", gap: 5 }}>
                              <span style={{ color: "#374151" }}>{m.name}</span>
                            </span>
                          ) : getValue(m, col, expandedCols)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
