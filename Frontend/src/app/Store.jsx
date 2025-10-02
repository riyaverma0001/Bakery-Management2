import { configureStore } from "@reduxjs/toolkit";
import { bakeryApi } from "./ApiSlice";

export const Store = configureStore({
    reducer: {
        [bakeryApi.reducerPath]: bakeryApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
       ( getDefaultMiddleware().concat(bakeryApi.middleware))
})