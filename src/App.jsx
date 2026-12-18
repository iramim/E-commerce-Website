import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Shop from "./pages/Shop";
import LoginSignup from "./pages/LoginSignup";
import Cart from "./pages/Cart";
import ShopCategory from "./pages/ShopCategory";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes >
        <Route path="/" element={<Shop />} ></Route>
        <Route path="/mens" element={<ShopCategory category="men" />} ></Route>
        <Route path="/womens" element={<ShopCategory category="women" />} ></Route>
        <Route path="/kids" element={<ShopCategory category="kid" />} ></Route>
        <Route path="/cart" element={<Cart />} ></Route>
        <Route path="/login" element={<LoginSignup />} ></Route>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
