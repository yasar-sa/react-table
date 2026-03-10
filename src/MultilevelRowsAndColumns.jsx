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
          {
            id: "q1",
            label: "Q1",
            children: [
              { id: "jan", label: "Jan" },
              { id: "feb", label: "Feb" },
              { id: "mar", label: "Mar" },
            ],
          },
          {
            id: "q2",
            label: "Q2",
            children: [
              { id: "apr", label: "Apr" },
              { id: "may", label: "May" },
              { id: "jun", label: "Jun" },
            ],
          },
        ],
      },
      {
        id: "year",
        label: "Year Summary",
        children: [
          { id: "perf_q1", label: "Q1 Avg" },
          { id: "perf_q2", label: "Q2 Avg" },
          { id: "perf_q3", label: "Q3 Avg" },
          { id: "perf_q4", label: "Q4 Avg" },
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
    role: "Department",
    jan: 92,
    feb: 91,
    mar: 93,
    apr: 90,
    may: 89,
    jun: 92,
    perf_q1: 92,
    perf_q2: 90,
    perf_q3: 94,
    perf_q4: 93,

    children: [
      {
        id: "m1",
        name: "Platform Team",
        role: "Team",
        jan: 95,
        feb: 94,
        mar: 96,
        apr: 93,
        may: 92,
        jun: 94,
        perf_q1: 92,
        perf_q2: 90,
        perf_q3: 94,
        perf_q4: 93,

        children: [
          {
            id: "e1",
            name: "Aria Chen",
            role: "Lead Engineer",
            jan: 97,
            feb: 95,
            mar: 98,
            apr: 96,
            may: 95,
            jun: 97,
            perf_q1: 92,
            perf_q2: 90,
            perf_q3: 94,
            perf_q4: 93,

            children: [
              {
                id: "p1",
                name: "AI Platform",
                role: "Project",
                jan: 96,
                feb: 94,
                mar: 98,
                apr: 97,
                may: 96,
                jun: 98,
                perf_q1: 92,
                perf_q2: 90,
                perf_q3: 94,
                perf_q4: 93,
              },
              {
                id: "p2",
                name: "ML Ops",
                role: "Project",
                jan: 95,
                feb: 93,
                mar: 96,
                apr: 94,
                may: 92,
                jun: 95,
                perf_q1: 92,
                perf_q2: 90,
                perf_q3: 94,
                perf_q4: 93,
              },
            ],
          },

          {
            id: "e2",
            name: "Liam Carter",
            role: "Backend Engineer",
            jan: 91,
            feb: 90,
            mar: 92,
            apr: 93,
            may: 91,
            jun: 94,
            perf_q1: 92,
            perf_q2: 90,
            perf_q3: 94,
            perf_q4: 93,
          },
        ],
      },

      {
        id: "m2",
        name: "Frontend Team",
        role: "Team",
        jan: 88,
        feb: 89,
        mar: 90,
        apr: 91,
        may: 92,
        jun: 90,
        perf_q1: 92,
        perf_q2: 90,
        perf_q3: 94,
        perf_q4: 93,

        children: [
          {
            id: "e3",
            name: "Sophia Lee",
            role: "Frontend Lead",
            jan: 93,
            feb: 92,
            mar: 94,
            apr: 95,
            may: 94,
            jun: 96,
            perf_q1: 92,
            perf_q2: 90,
            perf_q3: 94,
            perf_q4: 93,

            children: [
              {
                id: "p3",
                name: "Dashboard UI",
                role: "Project",
                jan: 94,
                feb: 93,
                mar: 95,
                apr: 96,
                may: 95,
                jun: 97,
                perf_q1: 92,
                perf_q2: 90,
                perf_q3: 94,
                perf_q4: 93,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "t2",
    name: "Product",
    role: "Department",
    jan: 90,
    feb: 91,
    mar: 92,
    apr: 93,
    may: 92,
    jun: 91,
    perf_q1: 92,
    perf_q2: 90,
    perf_q3: 94,
    perf_q4: 93,

    children: [
      {
        id: "pm1",
        name: "Product Strategy",
        role: "Team",
        jan: 92,
        feb: 91,
        mar: 93,
        apr: 94,
        may: 95,
        jun: 94,
        perf_q1: 92,
        perf_q2: 90,
        perf_q3: 94,
        perf_q4: 93,

        children: [
          {
            id: "p4",
            name: "Market Research",
            role: "Project",
            jan: 91,
            feb: 90,
            mar: 92,
            apr: 93,
            may: 94,
            jun: 95,
            perf_q1: 92,
            perf_q2: 90,
            perf_q3: 94,
            perf_q4: 87,
          },
        ],
      },
    ],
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

// recursive row renderer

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
