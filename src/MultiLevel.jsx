import { useState } from "react";

//column treee
const columns = [
  { id: "name", label: "Name" },
  { id: "role", label: "Role" },
  {
    id: "performance",
    label: "Performance",
    children: [
      { id: "perf_q1", label: "Q1"},
      { id: "perf_q2", label: "Q2" },
      { id: "perf_q3", label: "Q3" },
      { id: "perf_q4", label: "Q4" },
    ],
  },
];

//row data
const teams = [
  {
    id: "t1",
    name: "Engineering",
    role: "Team",
    perf_q1: 92,
    perf_q2: 90,
    perf_q3: 94,
    perf_q4: 93,
    children: [
      {
        id: "m1",
        name: "Aria Chen",
        role: "Eng Lead",
        perf_q1: 94,
        perf_q2: 91,
        perf_q3: 97,
        perf_q4: 95,
        children: [
          {
            id: "p1",
            name: "AI Project",
            role: "Internal",
            perf_q1: 96,
            perf_q2: 95,
            perf_q3: 98,
            perf_q4: 97,
          },
        ],
      },
      {
        id: "m2",
        name: "Marcus Webb",
        role: "Sr. Engineer",
        perf_q1: 88,
        perf_q2: 86,
        perf_q3: 90,
        perf_q4: 89,
      },
      
    ],
  },
];

//column visibility
function getVisibleCols(columns, expandedCols) {
  const result = [];

  for (const col of columns) {
    if (!col.children) {
      result.push(col);
      continue;
    }

    result.push({ ...col, isParent: true });

    if (expandedCols.has(col.id)) {
      col.children.forEach((child) => result.push({ ...child, isChild: true }));
    }
  }

  return result;
}

//celll value
function getValue(row, col, expandedCols) {
  if (col.isParent && !expandedCols.has(col.id)) {
    const nums = col.children
      .map((c) => row[c.id])
      .filter((v) => typeof v === "number");

    if (!nums.length) return "···";

    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;

    return `${Math.round(avg)} avg`;
  }

  return row[col.id] ?? "—";
}

//main component that renders the table with expandable rows and columns
export default function App() {
  const [expandedCols, setExpandedCols] = useState(new Set());
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleCol = (id) =>
    setExpandedCols((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleRow = (id) =>
    setExpandedRows((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const cols = getVisibleCols(columns, expandedCols);

  //render row function that can handle multi-level tree structure
  const renderRow = (row, level = 0) => {
    const open = expandedRows.has(row.id);
    const hasChildren = row.children?.length > 0;

    return (
      <>
        <tr
          key={row.id}
          onClick={() => hasChildren && toggleRow(row.id)}
          style={{
            cursor: hasChildren ? "pointer" : "default",
            background: open ? "#111111" : "#131313",
            borderBottom: "1px solid #000",
          }}
        >
          {cols.map((col, i) => (
            <td
              key={col.id}
              style={{
                padding: "8px 14px",
                borderRight: "1px solid #000",
                whiteSpace: "nowrap",
                fontWeight: level === 0 ? 600 : 400,
              }}
            >
              {i === 0 ? (
                <span
                  style={{
                    paddingLeft: level * 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {hasChildren && (
                    <span
                      style={{
                        fontSize: 10,
                        transform: open ? "rotate(90deg)" : "rotate(0)",
                        transition: "transform 0.15s",
                      }}
                    >
                      ▶
                    </span>
                  )}
                  {row.name}
                </span>
              ) : (
                getValue(row, col, expandedCols)
              )}
            </td>
          ))}
        </tr>

        {open &&
          hasChildren &&
          row.children.map((child) => renderRow(child, level + 1))}
      </>
    );
  };

  /* ---------------- RENDER ---------------- */

  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          overflowX: "auto",
          border: "1px solid #000",
        }}
      >
        <table
          style={{
            borderCollapse: "collapse",
            width: "max-content",
            minWidth: "100%",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "1px solid #000" }}>
              {cols.map((col) => (
                <th
                  key={col.id}
                  onClick={() => col.isParent && toggleCol(col.id)}
                  style={{
                    padding: "8px 14px",
                    borderRight: "1px solid #000",
                    cursor: col.isParent ? "pointer" : "default",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    {col.label}
                    {col.isParent && (
                      <span
                        style={{
                          width: 15,
                          height: 15,
                          borderRadius: 3,
                          fontSize: 12,
                          background: expandedCols.has(col.id)
                            ? "#6366f1"
                            : "#ccc",
                          color: "#000000",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {expandedCols.has(col.id) ? "−" : "+"}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>{teams.map((team) => renderRow(team, 0))}</tbody>
        </table>
      </div>
    </div>
  );
}
