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
      console.log(JSON.parse(JSON.stringify(state.plans)));
    },
    setActivePlan: (state, action) => {
      console.log(action.payload);

      state.activeIndex = action.payload; // napr. index plánu
      console.log(state.activeIndex);
    },
    removePlanByIdx: (state, action) => {
      state.plans = state.plans.filter((e, i) => i !== action.payload); // napr. index plánu
    },
    editNamePlanByIdx: (state, action) => {
      console.log(action.payload);

      state.plans = state.plans.map((e, i) => {
        if (i === action.payload.index) {
          return { ...e, name: action.payload.name };
        }
        return e;
      });

      console.log(JSON.parse(JSON.stringify(state.plans)));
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
