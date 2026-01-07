import {configureStore} from "@reduxjs/toolkit";
import mediaFileReducer from "../slice/mediaFileSlice";
import categoryReducer from "../slice/categorySlice";
import authReducer from "../slice/authSlice";
import userReducer from "../slice/userSlice";

const store=configureStore({
    reducer: {
        mediaFile: mediaFileReducer,
        category: categoryReducer,
        auth: authReducer,
        user: userReducer
    },
    devTools: true
})

export default store