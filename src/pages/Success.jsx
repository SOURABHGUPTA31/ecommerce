import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="max-w-3xl mx-auto p-6 mt-8">
      <div className="border rounded-xl shadow-md p-6 bg-white text-center">

        <h1 className="text-2xl font-bold mb-3">
          🎉 Order Confirmed!
        </h1>

        <h3 className="text-lg font-semibold mb-2">
          Thank you for shopping with LuckyShop
        </h3>

        <p className="text-gray-600 mb-6">
          Your order has been successfully placed.  
          You will receive an email confirmation shortly.
        </p>

        <Link
          to="/"
          className="px-6 py-2 bg-black text-white rounded-lg font-medium
                     hover:bg-gray-800 transition inline-block"
        >
          Go to Home
        </Link>

      </div>
    </div>
  );
}

export default Success;
