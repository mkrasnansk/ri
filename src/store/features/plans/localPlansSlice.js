import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  plans: [],
  activeIndex: null,
};

export const localPlansSlice = createSlice({
  name: "localPlans",
  initialState,
  reducers: {
    addLocalPlan: (state, action) => {
      state.plans = [...state.plans, action.payload];
    },
    setActivePlan: (state, action) => {
      state.activeIndex = action.payload; // napr. index plánu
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
