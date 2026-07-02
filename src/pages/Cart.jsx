import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { convertToINR } from "../utils/currency";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    getTotalPrice,
  } = useContext(CartContext);

  // EMPTY CART
  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 px-4">

        <div className="text-6xl">
          🛒
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mt-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-2">
          Add products to start shopping
        </p>

        <Link
          to="/products"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">

      {/* PAGE TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      {/* CART ITEMS */}
      <div className="space-y-4">

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

              {/* PRODUCT INFO */}
              <div className="flex-1">

                <h2 className="text-lg md:text-xl font-bold">
                  {item.title}
                </h2>

                <p className="text-green-600 font-semibold mt-1">
                  ₹{convertToINR(item.price)}
                </p>

                <p className="text-gray-500 mt-1">
                  Quantity: {item.quantity}
                </p>

              </div>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center gap-3">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 font-bold"
                >
                  -
                </button>

                <span className="font-semibold text-lg">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 font-bold"
                >
                  +
                </button>

              </div>

              {/* REMOVE BUTTON */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition w-full md:w-auto"
              >
                Remove
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* ORDER SUMMARY */}
      <div className="mt-8 bg-gray-100 p-6 rounded-xl shadow-md">

        <h2 className="text-xl md:text-2xl font-bold">
          Order Summary
        </h2>

        <p className="mt-3 text-lg">
          Total Items: {cart.length}
        </p>

        <p className="mt-2 text-2xl font-bold text-green-600">
          ₹{convertToINR(getTotalPrice())}
        </p>

        <Link
          to="/checkout"
          className="block md:inline-block text-center mt-5 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Proceed to Checkout
        </Link>

      </div>

    </div>
  );
}

export default Cart;