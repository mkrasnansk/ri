import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  plans: [],
  active: null,
};

export const localPlansSlice = createSlice({
  name: "localPlans",
  initialState,
  reducers: {
    addLocalPlan: (state, action) => {
      state.active = null;
      state.plans = [...state.plans, action.payload];
    },
    setActivePlan: (state, action) => {
      state.active = action.payload; // napr. index plánu
    },
    removePlanByIdx: (state, action) => {
      state.plans = state.plans.filter((e, i) => i !== action.payload); // napr. index plánu
    },
    editNamePlanByIdx: (state, action) => {
      state.plans = state.plans.map((e, i) => {
        if (i === action.payload.index) {
          return { ...e, name: action.payload.name };
        }
        return e;
      });
    },
  },
});

export const {
  addLocalPlan,
  setActivePlan,
  removePlanByIdx,
  editNamePlanByIdx,
} = localPlansSlice.actions;

export default localPlansSlice.reducer;
