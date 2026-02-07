import { configureStore } from "@reduxjs/toolkit";
import  trafficReducer from "./trafficSlice" 

export const store = configureStore({
    reducer: {
        traffic: trafficReducer,
    }
})