import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice';
import studentsReducer from './slices/studentsSlice';
import teachersReducer from './slices/teachersSlice';
import feesReducer from './slices/feesSlice'

export const store = configureStore({
  reducer: {
    users: authReducer,
    students: studentsReducer,
    teachers: teachersReducer,
    fees: feesReducer
  },
})