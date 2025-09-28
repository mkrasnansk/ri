import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	data: {},
};

export const sortsCacheSlice = createSlice({
	name: "sortsCache",
	initialState,
	reducers: {
		resetSortsCache: () => {
			return initialState;
		},
		setSort: (state, action) => {
			const { tableName, options } = action.payload;

			state.data[tableName] = options;
		},
		clearSort: (state, action) => {
			const { tableName } = action.payload;
			delete state.data[tableName];
		},
	},
});

export const { setSort, clearSort, resetSortsCache } = sortsCacheSlice.actions;

export const getCachedSort = (state, tableName) => {
	const options = state.sortsCache.data[tableName];
	return options !== undefined ? options : null;
};

export default sortsCacheSlice.reducer;
