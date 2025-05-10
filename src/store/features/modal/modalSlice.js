import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	open: false,
	modalLogin: false,
	template: null,
	modalUploadImages: false,
};

export const modalSlice = createSlice({
	name: "modalState",
	initialState,
	reducers: {
		handleOpenModal: (state, action) => {
			state.open = action.payload;
		},
		handleOpenLoginModal: (state, action) => {
			state.modalLogin = action.payload;
		},
		handleTemplateModal: (state, action) => {
			state.template = action.payload;
		},
		handleModalUploadImages: (state, action) => {
			state.modalUploadImages = action.payload;
		},
	},
});

export const { handleOpenModal, handleOpenLoginModal, handleTemplateModal, handleModalUploadImages } =
	modalSlice.actions;

export default modalSlice.reducer;
