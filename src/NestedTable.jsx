import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  flexRender
} from "@tanstack/react-table";

export default function NestedTable() {
  const data = React.useMemo(() => [
    {
      id: 1,
      name: "Project A",
      budget: 10000,
      status: "Active",
      subRows: [
        { id: 11, name: "Task A1", budget: 3000, status: "Completed" },
        { id: 12, name: "Task A2", budget: 7000, status: "Active" }
      ]
    },
    {
      id: 2,
      name: "Project B",
      budget: 20000,
      status: "Active",
      subRows: [
        { id: 21, name: "Task B1", budget: 10000, status: "Pending" }
      ]
    },
    {
      id: 3,
      name: "Project C",
      budget: 30000,
      status: "Active",
      subRows: [
        { id: 31, name: "Task C1", budget: 15000, status: "Completed" },
        { id: 32, name: "Task C2", budget: 15000, status: "Active" }
      ]
    },
    {
      id: 4,
      name: "Project D",
      budget: 20000,
      status: "Active",
      subRows: [
        { id: 41, name: "Task D1", budget: 10000, status: "Pending" }
      ]
    }
  ], []);

  const columns = React.useMemo(() => [
    {
      header: "Project Info",
      columns: [
        {
          accessorKey: "name",
          header: "Name",
          cell: ({ row, getValue }) => (
            <div style={{ paddingLeft: `${row.depth * 20}px` }}>
              {row.getCanExpand() && (
                <button onClick={row.getToggleExpandedHandler()}>
                  {row.getIsExpanded() ? "▼" : "▶"}
                </button>
              )}{" "}
              {getValue()}
            </div>
          )
        }
      ]
    },
    {
      header: "Financial Details",
      columns: [
        {
          accessorKey: "budget",
          header: "Budget"
        },
        {
          accessorKey: "status",
          header: "Status"
        }
      ]
    }
  ], []);

  const table = useReactTable({
    data,
    columns,
    getSubRows: (row) => row.subRows,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div style={{ padding: 20 }}>
      <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" , minWidth: "500px" }}>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} colSpan={header.colSpan}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* <button onClick={() => <ExpandableColumnsTable />}>Toggle Expandable Columns</button> */}
    </div>
  );
}