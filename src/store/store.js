import { configureStore } from '@reduxjs/toolkit';
import enrollmentsReducer from './enrollmentsSlice';

export const store = configureStore({
  reducer: {
    enrollments: enrollmentsReducer,
  },
});

export default store;
