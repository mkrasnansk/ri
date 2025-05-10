import { combineReducers } from "@reduxjs/toolkit";

import localPlansReducer from "./features/plans/localPlansSlice";
import modalStateReducer from "./features/modal/modalSlice";

const rootReducer = combineReducers({
  localPlans: localPlansReducer,
  modalState: modalStateReducer,
});

export default rootReducer;
