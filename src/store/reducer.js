import { combineReducers } from "@reduxjs/toolkit";

import localPlansReducer from "./features/plans/localPlansSlice";
import modalStateReducer from "./features/modal/modalSlice";
import filtersCacheReducer from "./features/filters/filtersSlice";
import colReducer from "./features/columns/colSlice";
import paginationCacheReducer from "./features/sorts/paginationSlice";
import sortsCacheReducer from "./features/sorts/sortsSlice";
import selectReducer from "./features/select/selectSlice";
import backdropReducer from "./features/backdrop/backdropSlice";

const rootReducer = combineReducers({
  localPlans: localPlansReducer,
  modalState: modalStateReducer,
  filtersCache: filtersCacheReducer,
  colData: colReducer,
  paginationCache: paginationCacheReducer,
  sortsCache: sortsCacheReducer,
  select: selectReducer,
  backdrop: backdropReducer,
});

export default rootReducer;
