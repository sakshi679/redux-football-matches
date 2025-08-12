import { configureStore } from '@reduxjs/toolkit';
import footballReducer from './features/footballSlice';

export default configureStore({
  reducer: {
    football: footballReducer,
  },
});
