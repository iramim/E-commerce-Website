import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Shop from "./pages/Shop";
import LoginSignup from "./pages/LoginSignup";
import Cart from "./pages/Cart";
import ShopCategory from "./pages/ShopCategory";
import Footer from "./components/Footer/Footer";
import banner_men from "./components/Assets/banner_mens.png"
import banner_women from "./components/Assets/banner_women.png"
import banner_kid from "./components/Assets/banner_kids.png"

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes >
        <Route path="/" element={<Shop />} ></Route>
        <Route path="/mens" element={<ShopCategory banner={banner_men} category="men" />} ></Route>
        <Route path="/womens" element={<ShopCategory banner={banner_women} category="women" />} ></Route>
        <Route path="/kids" element={<ShopCategory banner={banner_kid} category="kid" />} ></Route>
        <Route path="/cart" element={<Cart />} ></Route>
        <Route path="/login" element={<LoginSignup />} ></Route>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
