import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  summaryColumns: [],
};

export const colSlice = createSlice({
  name: "colData",
  initialState,
  reducers: {
    addColumn: (state, action) => {
      const { column, tableName } = action.payload;
      if (tableName === "summary") {
        const exists = state.summaryColumns.some(
          (obj) => obj.label === column.label
        );
        if (!exists) {
          state.summaryColumns.push(column);
        }
      }
    },
    setPageColumns: (state, action) => {
      const { columns, tableName } = action.payload;
      switch (tableName) {
        case "summary":
          state.summaryColumns = columns;
      }
    },
    clearPageColumns: (state) => {
      state.summaryColumns = [];
      return state;
    },
  },
});

export const getCols = (state, tableName) => {
  if (tableName === "summary") {
    return state.colData.summaryColumns;
  }
  return null;
};

export const { addColumn, setPageColumns, clearPageColumns } = colSlice.actions;

export default colSlice.reducer;
