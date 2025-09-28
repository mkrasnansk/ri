import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
	data: null,
	isOpen: false,
};

export const selectSlice = createSlice({
	name: "select",
	initialState,
	reducers: {
		setState: (state, action) => {
			state.isOpen = action.payload;
		},
	},
});

export const { getState, setState } = selectSlice.actions;

export default selectSlice.reducer;
