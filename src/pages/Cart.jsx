import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const navigate = useNavigate();

  function proceed(){
  navigate("/checkout")
}

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 && (
        <p className="text-gray-600 mt-4">Your cart is empty</p>
      )}

      {cartItems.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6">
          

          <div className="md:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg p-4 shadow-sm flex gap-4 items-start"
              >
 
                <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>

                  <div className="mt-1">
                    <p className="text-xs text-gray-400 line-through">
                      ₹{item.mrp}
                    </p>

                    <p className="font-semibold text-black">
                      ₹{item.price}
                    </p>

                    <p className="text-xs text-green-600">
                      {Math.round(
                        ((item.mrp - item.price) / item.mrp) * 100
                      )}
                      % OFF
                    </p>
                  </div>

                  <p className="text-yellow-500 text-sm mt-1">
                    {"★".repeat(Math.floor(item.rating))}
                    {"☆".repeat(5 - Math.floor(item.rating))}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="border px-3 py-1 rounded"
                    >
                      −
                    </button>

                    <span className="px-2 font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="border px-3 py-1 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right min-w-[90px]">
                  <p className="font-semibold">
                    ₹{item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border rounded-lg p-4 h-fit shadow-sm">
            <p className="font-medium">
              Total items: {cartItems.length}
            </p>

            <p className="text-lg font-semibold mt-2">
              Total Amount: ₹{totalPrice}
            </p>

            <button
              onClick={proceed}
              className="mt-4 w-full border py-2 rounded font-medium hover:bg-black hover:text-white transition"
              disabled={cartItems.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
