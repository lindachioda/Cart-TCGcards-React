import { createSlice, createAction, type Action, isAnyOf } from "@reduxjs/toolkit";
import {getItemFromLocalStorage, setLocalStorageItem} from "../utilies/helper";
import type { AppDispatch, RootState } from "./store";
import type { CartState, Card } from "../components/type";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { UnknownAction } from "redux";


//unzioni extraReducer:
const isAddToCartAction = (
  action: UnknownAction
): action is PayloadAction<Card> => {
  return action.type.endsWith("/addToCart");
}

const isCartCleaned = (
  action: UnknownAction
): action is PayloadAction<Card> => {
  return action.type.endsWith("/cleanCart");
}

const isRemovedFromCard = (
    //per la tipizzazione:
  action: UnknownAction
): action is PayloadAction<Card> => {
  return action.type.endsWith("/removeFromCart");
}

const isCartAction = (action:Action) => {
    //ritorna true o fale se una delle azioni dispetchate è una di quelle che abbiamo creato
  return isAnyOf(isAddToCartAction, isRemovedFromCard, isCartCleaned)(action)
}


//createAction dispacchiare piu elementi in un'unica funzione
//da esportare verso checkout-screen
const removeFromCart = createAction<Card>("remove-from-cart");

const localStorageCart = getItemFromLocalStorage("cart");
const totalFromLocalStorage = getItemFromLocalStorage("total");

//se il dato è ancora una stringa json lo riconverte in array
const parsedCart =
  typeof localStorageCart === "string"
    ? JSON.parse(localStorageCart)
    : localStorageCart;

const initialValue: CartState = {
  cart: Array.isArray(parsedCart) ? parsedCart : [],
  total: Number(totalFromLocalStorage) || 0,
  payed: false,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState: initialValue,
  reducers: {
    cleanCart: (state) => {
      state.cart = [];
      state.total = 0;
    },
    addToCart: (state, action) => {
      state.cart.push(action.payload);
    },
    payOrder: (state) => {
      state.payed = true;
    },
  },
//aggiunge compiti che vanno eseguiti da redux:
  extraReducers: (builder) => {
    builder
      .addCase(removeFromCart, (state, action) => {
        state.cart = state.cart.filter((el) => el.id !== action.payload.id);
      })

    //far combaciare le azioni e accedere al payload: quando l'utente accede al carrello puo aggiornare elementi separati
    //booleano
      .addMatcher(isAddToCartAction, (state, action) => {
        state.total += action.payload.price;
      })
      .addMatcher(isRemovedFromCard, (state, action) => {
        state.total -= action.payload.price;
      })
      .addMatcher(isCartAction, (state) => {
         setLocalStorageItem("cart", state.cart)
         setLocalStorageItem("total", state.total)
       })

      .addDefaultCase((state) => {
        return state;
      });
  },

})

//aggiungoi una solo photo al carrello:
const addSingleElementToCart = (item:Card) => (dispatch: AppDispatch, getState: () => RootState) => {
  const { cart } = getState().cart

  if (cart.find((x) => x.id === item.id)) {
    return
  }

  dispatch(addToCart(item))
}


export const { cleanCart, addToCart, payOrder } = cartSlice.actions;
export { addSingleElementToCart, removeFromCart };
export default cartSlice.reducer;