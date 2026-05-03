import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../Slices/userSlice";
import todoReducer from "../Slices/todoSlice";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    todo: todoReducer,
  },
});

export default appStore;
