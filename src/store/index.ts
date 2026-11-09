import { configureStore } from "@reduxjs/toolkit";
// Import your reducers here once created (e.g., authReducer, userReducer, etc.)

export const store = configureStore({
  reducer: {
    // Add your slices here, for example:
    // user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
