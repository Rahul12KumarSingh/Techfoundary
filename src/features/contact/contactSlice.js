import { createSlice } from '@reduxjs/toolkit';

const INITIAL_FORM_STATE = {
    name: '',
    startupName: '',
    stage: '',
    problemDescription: '',
};

const contactSlice = createSlice({
    name: 'contact',
    initialState: {
        form: { ...INITIAL_FORM_STATE },
        status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
        error: null,
    },
    reducers: {
        updateField(state, action) {
            const { field, value } = action.payload;
            state.form[field] = value;
        },
        resetForm(state) {
            state.form = { ...INITIAL_FORM_STATE };
            state.status = 'idle';
            state.error = null;
        },
        setSubmitting(state) {
            state.status = 'submitting';
            state.error = null;
        },
        setSuccess(state) {
            state.status = 'success';
            state.form = { ...INITIAL_FORM_STATE };
        },
        setError(state, action) {
            state.status = 'error';
            state.error = action.payload;
        },
    },
});

/* ---------- Selectors ---------- */
export const selectContactForm = (state) => state.contact.form;
export const selectContactStatus = (state) => state.contact.status;
export const selectContactError = (state) => state.contact.error;

/* ---------- Actions ---------- */
export const { updateField, resetForm, setSubmitting, setSuccess, setError } =
    contactSlice.actions;

export default contactSlice.reducer;
