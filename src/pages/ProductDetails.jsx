import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getProductById } from "../services/api";
import { CartContext } from "../context/CartContext";
import { convertToINR } from "../utils/currency";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.title} added to cart!`);
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center mt-20">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-600">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 md:py-10 px-4 md:px-6">

      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8">

        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Product Image */}
          <div>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full rounded-xl shadow-lg hover:scale-105 transition duration-300"
            />
          </div>

          {/* Product Info */}
          <div>

            <h1 className="text-2xl md:text-4xl font-bold">
              {product.title}
            </h1>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <p className="mt-4 text-sm md:text-base text-blue-600 capitalize">
              Category: {product.category}
            </p>

            <p className="mt-2 text-yellow-500 text-lg">
              ⭐ {product.rating}
            </p>

            <p className="mt-4 text-2xl md:text-3xl font-bold text-green-600">
              ₹{convertToINR(product.price)}
            </p>

            <button
              onClick={handleAddToCart}
              className="w-full md:w-auto mt-6 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;