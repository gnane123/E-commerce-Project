import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { convertToINR } from "../utils/currency";

function Checkout() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // EMPTY CART
  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 px-4">

        <div className="text-6xl">
          🛒
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mt-4">
          No items in cart
        </h1>

        <p className="text-gray-500 mt-2">
          Please add products first
        </p>

      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">

      {/* PAGE TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold mb-8">
        Checkout
      </h1>

      {/* PRODUCT LIST */}
      <div className="space-y-4">

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">

              <div>
                <h2 className="text-lg md:text-xl font-bold">
                  {item.title}
                </h2>

                <p className="text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="text-green-600 font-semibold text-lg">
                ₹{convertToINR(item.price * item.quantity)}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* ORDER SUMMARY */}
      <div className="mt-8 bg-gray-100 p-6 rounded-xl shadow-md">

        <h2 className="text-xl md:text-2xl font-bold mb-4">
          Order Summary
        </h2>

        <div className="space-y-2">

          <p className="text-lg">
            Total Items: {cart.length}
          </p>

          <p className="text-2xl font-bold text-green-600">
            Grand Total: ₹{convertToINR(getTotalPrice())}
          </p>

        </div>

      </div>

      {/* PLACE ORDER BUTTON */}
      <button
        onClick={() => {
          clearCart();
          navigate("/success");
        }}
        className="w-full md:w-auto mt-6 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
      >
        Place Order
      </button>

    </div>
  );
}

export default Checkout;