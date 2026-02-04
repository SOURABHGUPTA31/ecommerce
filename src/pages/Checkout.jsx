import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Checkout() {
  const { clearCart } = useContext(CartContext);

  function placeOrder() {
    clearCart();   
  }

  return (
    <div className="max-w-3xl mx-auto p-6 mt-8">
      <div className="border rounded-xl shadow-md p-6 bg-white text-center">

        <h1 className="text-2xl font-bold mb-3">
          Confirm Your Order
        </h1>

        <p className="text-gray-600 mb-6">
          Are you sure you want to place this order?
          Once placed, it cannot be changed.
        </p>

        <div className="flex justify-center gap-4">

          <Link
            to="/cart"
            className="px-5 py-2 border rounded-lg font-medium hover:bg-gray-100"
          >
            Go Back
          </Link>

          <Link
            to="/success"
            onClick={placeOrder}
            className="px-5 py-2 bg-black text-white rounded-lg font-medium
            hover:bg-gray-800 transition"
          >
            Place Order
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
