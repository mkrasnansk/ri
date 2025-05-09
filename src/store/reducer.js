import { combineReducers } from "@reduxjs/toolkit";

import localPlansReducer from "./features/plans/localPlansSlice";

const rootReducer = combineReducers({
	localPlans: localPlansReducer,
});

export default rootReducer;
