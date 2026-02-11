import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        mobileMenuOpen: false,
    },
    reducers: {
        toggleMobileMenu(state) {
            state.mobileMenuOpen = !state.mobileMenuOpen;
        },
        closeMobileMenu(state) {
            state.mobileMenuOpen = false;
        },
    },
});

export const selectMobileMenuOpen = (state) => state.ui.mobileMenuOpen;
export const { toggleMobileMenu, closeMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;
