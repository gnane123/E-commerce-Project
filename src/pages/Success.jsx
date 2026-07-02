import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="text-center mt-20">

      <h1 className="text-4xl font-bold text-green-600">
        🎉 Order Placed Successfully!
      </h1>

      <p className="text-gray-600 mt-4">
        Thank you for your purchase.
      </p>

      <Link
        to="/products"
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded"
      >
        Continue Shopping
      </Link>

    </div>
  );
}

export default Success;