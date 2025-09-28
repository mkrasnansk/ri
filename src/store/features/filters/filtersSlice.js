import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	data: {},
};

/**
 * {
 * tableName: string,
 * filtersCache: [
 * {
 * filterName: string,
 * options: {}
 * }
 * ]
 * }
 */
export const filtersCacheSlice = createSlice({
	name: "filtersCache",
	initialState,
	reducers: {
		resetFiltersCache: () => {
			return initialState;
		},
		setFilter: (state, action) => {
			const { filterName, options } = action.payload;

			state.data[filterName] = options;
		},

		clearFilter: (state, action) => {
			const { filterName } = action.payload;
			delete state.data[filterName];
		},
	},
});

export const { setFilter, clearFilter, resetFiltersCache } = filtersCacheSlice.actions;

export const getCachedFilter = (state, filterName) => {
	const options = state.filtersCache.data[filterName];
	return options !== undefined ? options : null;
};

export default filtersCacheSlice.reducer;
