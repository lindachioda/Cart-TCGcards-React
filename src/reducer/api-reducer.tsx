//gli slice contengono le proprietà a cui assegno un nome e che lo slicer esporterà


import { createSlice } from "@reduxjs/toolkit";
import instance from "../api";
import type { AppDispatch, CardDetailsResponse, PhotosResponse, PhotosState } from "../components/type";
import axios from "axios";
import { getItemFromLocalStorage } from "../utilies/helper";
import type { RootState } from "./store";


const path = getItemFromLocalStorage("query")?.path || "";
const itemPerPage = getItemFromLocalStorage("query")?.itemPerPage || null;
const type = getItemFromLocalStorage("query")?.type || "";
const query = getItemFromLocalStorage("query")?.query || "";


//proprietà iniziali dello state che vado ad eseguire nella slice in una funzione specifica
const initialState: PhotosState = {
  query: {
    path: path || "",
    itemPerPage: itemPerPage || null,
    type: type || "",
    query: query || "",
  },
  loading: true,
  error: {
    status: false,
    message: "",
  },
  photos: [],
  pagination: {
    currentPage: 1,
    totalPage: null,
    hasNextPage: false,
    hasPrevPage: false,
  },
};



//questo state slider gestisce le PHOTO
const photoSlice = createSlice({
  name: "photo",
  initialState,
  reducers: {
    startLoading: (state) => {
      state.loading = true;
      state.photos = [];
    },

    stopLoading: (state) => {
      state.loading = false;
    },

    saveData: (state, action) => {
      state.photos = action.payload;
    },

    catchError: (state, action) => {
      state.error.status = true;
      state.error.message = action.payload;
      state.photos = [];
    },

    cleanError: (state) => {
      state.error.status = false;
      state.error.message = "";
    },

    saveQuery: (state, action) => {
      state.query = { ...action.payload };
    },

    updatePage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },

    checkPagination: (state, action) => {
      state.pagination.hasNextPage = action.payload.hasNextPage;
      state.pagination.hasPrevPage = action.payload.hasPrevPage;
      state.pagination.totalPage = action.payload.totalPage;
    },
  },
})
//esporto le varie AZIONI per chiamarle in altri componenti

const { catchError, cleanError, stopLoading, startLoading, saveData, saveQuery, updatePage, checkPagination }= photoSlice.actions
const { reducer } = photoSlice;

//getState accede ai reducer

//thunk asincrona
//creo const FETCHDATA per fetchare, chiamare con i DISPATCH di redux per chiamare le varie funzioni create
export const fetchData =
  (path: string, itemPerPage: number = 12) =>
  async (dispatch: AppDispatch, getState: () => RootState) => {
    dispatch(startLoading());
    dispatch(cleanError());

  try {
    const response = await instance.get<PhotosResponse>(path)

    // solo le carte con immagine
  const cardsWithImage = response.data.filter(
    (card) => card.image
  )

    //recupera gli hp delle carte filtrate
      const cardsWithDetails = await Promise.all(
        cardsWithImage.map(async (card) => {
         try {
          const detail = await instance.get<CardDetailsResponse>(
          `cards/${encodeURIComponent(card.id)}`
        )

            const hp = detail.data.hp;

            return {
              ...card,
              hp,
              price: hp ? Number(hp) : 0,
            };
          } catch {
            return {
              ...card,
              price: 0,
            };
          }
        })
      );

      //salva caete in state
      dispatch(saveData(cardsWithDetails));

      // controlla risultati
      if (cardsWithDetails.length === 0) {
        dispatch(catchError("Nessuna carta corrisponde alla ricerca"));
      }

      const { currentPage } = getState().photos.pagination;

      //gestione paginazione
      dispatch(
        checkPagination({
          hasNextPage: cardsWithDetails.length === itemPerPage,
          hasPrevPage: currentPage > 1,
          totalPage: null,
        })
      )

    } catch (error) {
      if (axios.isAxiosError(error)) {
        dispatch(catchError(error.message))
      } else {
        dispatch(catchError("Si è verificato un errore imprevisto"));
      }
    } finally {
      dispatch(stopLoading())
    }
  }

export { catchError, cleanError, saveQuery, updatePage };

export default reducer;