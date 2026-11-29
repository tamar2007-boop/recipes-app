import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userReducer";
import recipyReducer from "./recipyReducer";

const store = configureStore({
  reducer: {
    user: userReducer,
    recipy: recipyReducer
  }
});

export default store;