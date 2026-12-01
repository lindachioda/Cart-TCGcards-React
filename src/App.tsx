import HomePage from "./screen/home-screen";
import Paginated from "./screen/paginated-screen";
import Checkout from "./screen/chekout-screen";
import { BrowserRouter as  Routes, Route, BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter basename="/Cart-TCGcards-React">
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/checkout/' element={<Checkout />} />
        <Route path='/photo/:page' element={<Paginated />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;