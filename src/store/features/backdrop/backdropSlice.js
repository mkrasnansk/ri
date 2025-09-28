import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	show: false,
	cb: null,
};

export const backdropSlice = createSlice({
	name: "backdrop",
	initialState,
	reducers: {
		toggleBackdrop: (state, action) => {
			state.show = action.payload;
			if (!action.payload) {
				state.cb = null;
			}
		},
		handleBackdropCallback: (state, action) => {
			state.cb = action.payload;
		},
	},
});

export const { toggleBackdrop, handleBackdropCallback } = backdropSlice.actions;

export default backdropSlice.reducer;
