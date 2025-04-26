// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './src/features/authSlice';
import clientsReducer from './src/features/ClientSlice';
import programsReducer from './src/features/programSlice';
import enrollmentsReducer from './src/features/enrollmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clients: clientsReducer,
    programs: programsReducer,
    enrollments: enrollmentsReducer,
  },
});