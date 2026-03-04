import { useState } from "react";

//column
const columns = [
  { id: "name", label: "Name" },
  { id: "role", label: "Role" },
  {
    id: "performance",
    label: "Performance",
    children: [
      {
        id: "quarter",
        label: "Quarter",
        children: [
          { id: "perf_q1", label: "Q1" },
          { id: "perf_q2", label: "Q2" },
        ],
      },
      {
        id: "year",
        label: "Year",
        children: [
          { id: "perf_q3", label: "Q3" },
          { id: "perf_q4", label: "Q4" },
        ],
      },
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
          {
            id: "p2",
            name: "Web Revamp",
            role: "Client",
            perf_q1: 90,
            perf_q2: 88,
            perf_q3: 92,
            perf_q4: 94,
          },
        ],
      },
    ],
  },
  {
    id: "t2",
    name: "Product",
    role: "Development",
    perf_q1: 93,
    perf_q2: 92,
    perf_q3: 91,
    perf_q4: 90,
  },
];

//multi level column flattener

function flattenColumns(cols, expanded, level = 0) {
  const result = [];

  for (const col of cols) {
    if (!col.children) {
      result.push({ ...col, level });
      continue;
    }

    result.push({
      ...col,
      level,
      isParent: true,
    });

    if (expanded.has(col.id)) {
      result.push(...flattenColumns(col.children, expanded, level + 1));
    }
  }

  return result;
}

//cell value getter
function getValue(row, col) {
  return row[col.id] ?? "—";
}

//main component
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

  const cols = flattenColumns(columns, expandedCols);

  /* ---------------- RECURSIVE ROW RENDERER ---------------- */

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
                        transform: open ? "rotate(90deg)" : "rotate(0)",
                        transition: "0.15s",
                      }}
                    >
                      ▶
                    </span>
                  )}
                  {row.name}
                </span>
              ) : (
                getValue(row, col)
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

  return (
    <div style={{ padding: 24 }}>
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            {cols.map((col) => (
              <th
                key={col.id}
                onClick={() => col.isParent && toggleCol(col.id)}
                style={{
                  padding: "8px 14px",
                  borderRight: "1px solid black",
                  cursor: col.isParent ? "pointer" : "default",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    paddingLeft: col.level * 12,
                  }}
                >
                  {col.label}

                  {col.isParent && (
                    <span
                      style={{
                        background: expandedCols.has(col.id)
                          ? "#6366f1"
                          : "#ccc",
                        color: "#fff",
                        width: 14,
                        height: 14,
                        fontSize: 11,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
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
  );
}
