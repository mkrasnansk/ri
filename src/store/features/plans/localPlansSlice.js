import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  plans: [],
};

export const localPlansSlice = createSlice({
  name: "localPlans",
  initialState,
  reducers: {
    addLocalPlan: (state, action) => {
      state.plans = [...state.plans, action.payload];
    },
  },
});

export const { addLocalPlan } = localPlansSlice.actions;

export default localPlansSlice.reducer;
