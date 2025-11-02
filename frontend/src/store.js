import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlice";
import uploadReducer from "./features/uploadSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
    uploads: uploadReducer,
  },
});
