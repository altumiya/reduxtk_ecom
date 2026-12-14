import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cart from "./components/pages/Cart";
import MainLayout from "./components/common/MainLayout";
import ProductAPI from "./components/pages/ProductAPI";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<ProductAPI />} />
            <Route path={"cart"} element={<Cart />} />
            <Route path={"product-api"} element={<ProductAPI />} />
            <Route path={"*"} element={<ProductAPI />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;