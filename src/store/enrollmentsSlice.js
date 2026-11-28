import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const enrollmentsSlice = createSlice({
  name: 'enrollments',
  initialState,
  reducers: {
    addEnrollment(state, action) {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) state.items.push(action.payload);
    },
    removeEnrollment(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearEnrollments(state) {
      state.items = [];
    },
  },
});

export const { addEnrollment, removeEnrollment, clearEnrollments } = enrollmentsSlice.actions;

export const selectEnrollments = (state) => state.enrollments.items;
export const selectEnrollmentCount = (state) => state.enrollments.items.length;
export const selectIsEnrolled = (id) => (state) =>
  state.enrollments.items.some((item) => item.id === id);

export default enrollmentsSlice.reducer;
