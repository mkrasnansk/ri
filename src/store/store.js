import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer from "./reducer";

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: [
    "localPlans",
    "filtersCache",
    "colData",
    "paginationCache",
    "sortsCache",
    "select",
  ],
  blacklist: ["modalState", "backdrop"],
};
const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});
export const persistor = persistStore(store, null, () => {});

persistor.persist();
