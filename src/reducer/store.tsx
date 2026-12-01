//lo store è il file di redux che contiene gli slice

import { configureStore } from "@reduxjs/toolkit";
import photoReducer from "../reducer/api-reducer";
import cartReducer from "../reducer/cart-reducer";



export const store = configureStore({
  reducer: {
    photos: photoReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
