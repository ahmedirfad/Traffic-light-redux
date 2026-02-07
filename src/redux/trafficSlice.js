import { createSlice } from "@reduxjs/toolkit";

const order = ["red", "yellow", "green"];

const trafficSlice = createSlice({
    name: "traffic",
    initialState: {
        active: "red",
        index: 0,
    },
    reducers: {
        nextLight: (state) => {
            state.index = (state.index + 1) % order.length;
            state.active = order[state.index]
        }
    }
});


export const { nextLight } = trafficSlice.actions;
export default trafficSlice.reducer