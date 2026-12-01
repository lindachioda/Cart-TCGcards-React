//istanza api
import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_TCGDEX_API,
})

export default instance;