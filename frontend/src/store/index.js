import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import medicineReducer from "./medicineSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    medicines: medicineReducer,
  },
});

export { store };
export default store;