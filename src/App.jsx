import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import Checkout from "./pages/Checkout";
import Success from "./pages/success";


function App() {

  const [searchText,setSearchText] = useState("");

  return (
    <div>
      <Navbar 
          searchText={searchText}
          setSearchText={setSearchText}/>

      <Routes>
        <Route path="/" element={<Home searchText={searchText}/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />}/>
      </Routes> 
    </div>
  );
}

export default App;
