import React from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function GridTreeExample() {
  const columnDefs = [
    {
      headerName: "Main Group",
      children: [
        {
          headerName: "Subgroup A",
          children: [
            { field: "a1" },
            { field: "a2" }
          ]
        },
        {
          headerName: "Subgroup B",
          children: [
            { field: "b1" },
            { field: "b2" }
          ]
        }
      ]
    }
  ];

  const rowData = [
    { a1: 1, a2: 2, b1: 3, b2: 4 },
    { a1: 5, a2: 6, b1: 7, b2: 8 }
  ];

  return (
    <div className="ag-theme-alpine" style={{ height: 400, width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
      />
    </div>
  );
}