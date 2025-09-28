import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	data: {},
};

export const paginationCacheSlice = createSlice({
	name: "paginationCache",
	initialState,
	reducers: {
		resetPaginationCache: () => {
			return initialState;
		},
		setPagination: (state, action) => {
			const { tableName, options } = action.payload;

			state.data[tableName] = options;
		},
		clearPagination: (state, action) => {
			const { tableName } = action.payload;
			delete state.data[tableName];
		},
	},
});

export const { setPagination, clearPagination, resetPaginationCache } = paginationCacheSlice.actions;

export const getCachedPagination = (state, tableName) => {
	const options = state.paginationCache.data[tableName];
	return options !== undefined ? options : null;
};

export default paginationCacheSlice.reducer;
