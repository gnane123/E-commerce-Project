import { Link } from "react-router-dom";
import { convertToINR } from "../utils/currency";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200 hover:-translate-y-1">

      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-32 sm:h-44 md:h-56 object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* CONTENT */}
      <div className="p-2 md:p-4">

        <h2 className="text-sm md:text-lg font-bold line-clamp-2 min-h-[40px] md:min-h-[56px]">
          {product.title}
        </h2>

        <p className="text-green-600 font-semibold text-sm md:text-lg mt-2">
          ₹{convertToINR(product.price)}
        </p>

        <p className="text-yellow-500 text-xs md:text-base">
          ⭐ {product.rating}
        </p>

        <p className="text-gray-500 text-xs md:text-sm capitalize">
          {product.category}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition mt-3 text-xs md:text-base"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default ProductCard;