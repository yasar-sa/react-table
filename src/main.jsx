import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NestedTable from './NestedTable.jsx'
import GridTreeExample from './GridTreeExample.jsx';
import ColumnTreeTable from './ColumnTreeTable.jsx';
import RowAndColumn from './RowAndColumn.jsx';
import MultiLevel from './MultiLevel.jsx';
import MultilevelRowsAndColumns from './MultilevelRowsAndColumns.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <NestedTable /> */}
    {/* <ExpandableColumnsTable/> */}
    {/* <GridTreeExample /> */}
    {/* <ColumnTreeTable /> */}
    {/* <MultiLevel /> */}
    {/* <RowAndColumn /> */}
    <MultilevelRowsAndColumns />
  </StrictMode>,
)

//      T A S K 
//      03-mar-2026
//        task is to create a table with expandable rows and columns, with the following features:
//        - The table should have a header row with the column names.
//        - The table should have a body with the data rows.
//        - The table should have expandable rows that can show/hide child rows when clicked.
//        - The table should have expandable columns that can show/hide child columns when clicked.