import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
    name: "data",
    initialState: {
        searchResults: [],
    },
    reducers: {
        addSearchResuls: (state, action) => {
            state.searchResults = action.payload;
        },
    },
});

export const { addSearchResuls } = dataSlice.actions;

export default dataSlice.reducer;
