import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";
import searchSlice from "./searchSlice";
import dataSlice from "./dataSlice";
import chatSlice from "./chatSlice";

const store = configureStore({
    reducer: {
        app: appSlice,
        search: searchSlice,
        data: dataSlice,
        chat: chatSlice,
    },
});

export default store;
