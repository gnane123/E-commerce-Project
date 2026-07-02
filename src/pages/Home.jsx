import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-10">

          {/* LEFT */}
          <div className="flex-1 text-center lg:text-left">

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Discover Quality
              <br />
              Products for
              <span className="text-yellow-300"> Everyday Life</span>
            </h1>

            <p className="mt-6 text-lg text-gray-200 max-w-xl">
              ShopEase brings together quality products, secure shopping,
              and a smooth online shopping experience in one place.
            </p>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">

              <Link
                to="/products"
                className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
              >
                Explore Products
              </Link>

              <Link
                to="/about"
                className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition"
              >
                Learn More
              </Link>

            </div>

          </div>

          {/* RIGHT */}
          <div className="flex-1 flex justify-center">

            <div className="bg-white rounded-3xl shadow-2xl p-8 w-80 text-center">

              <div className="text-7xl mb-4">
                🛍️
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
  Shop Smarter
</h2>

              <p className="mt-4 text-gray-600">
                Thousands of quality products carefully selected
                for your everyday needs.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
  Our Services
</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-xl transition">
              <div className="text-5xl">🚚</div>
              <h3 className="mt-4 text-xl font-bold">
                Fast Delivery
              </h3>
              <p className="mt-2 text-gray-600">
                Quick and reliable delivery service.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-xl transition">
              <div className="text-5xl">🔒</div>
              <h3 className="mt-4 text-xl font-bold">
                Secure Payment
              </h3>
              <p className="mt-2 text-gray-600">
                Safe and trusted payment methods.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-xl transition">
              <div className="text-5xl">⭐</div>
              <h3 className="mt-4 text-xl font-bold">
                Premium Quality
              </h3>
              <p className="mt-2 text-gray-600">
                High-quality products you can trust.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-xl transition">
              <div className="text-5xl">📞</div>
              <h3 className="mt-4 text-xl font-bold">
                24/7 Support
              </h3>
              <p className="mt-2 text-gray-600">
                Friendly customer support anytime.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CATEGORIES */}
      <section className="py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Shop by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

            {[
              "💻 Electronics",
              "👕 Fashion",
              "💄 Beauty",
              "🛋 Furniture",
              "⌚ Accessories",
              "🏋 Sports",
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-xl transition"
              >
                <div className="text-xl font-semibold">
                  {item}
                </div>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose ShopEase?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="font-bold text-2xl mb-4">
                ✔ Easy Shopping Experience
              </h3>
              <p className="text-gray-600">
                Browse products effortlessly with a clean,
                user-friendly interface.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="font-bold text-2xl mb-4">
                ✔ Secure Checkout
              </h3>
              <p className="text-gray-600">
                Shop confidently with protected and secure
                payment methods.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="font-bold text-2xl mb-4">
                ✔ Trusted Products
              </h3>
              <p className="text-gray-600">
                Carefully selected products from trusted
                categories.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="font-bold text-2xl mb-4">
                ✔ Responsive Design
              </h3>
              <p className="text-gray-600">
                Optimized for desktop, tablet, and mobile
                devices.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}
      <section className="py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Customer Reviews
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white shadow-lg rounded-xl p-6 text-center">
              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="mt-4 text-gray-600">
                Excellent shopping experience and easy navigation.
              </p>
              <h4 className="mt-4 font-bold">
                Rahul
              </h4>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 text-center">
              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="mt-4 text-gray-600">
                Fast delivery and high-quality products.
              </p>
              <h4 className="mt-4 font-bold">
                Priya
              </h4>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 text-center">
              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>
              <p className="mt-4 text-gray-600">
                Secure payment and an excellent user interface.
              </p>
              <h4 className="mt-4 font-bold">
                Arjun
              </h4>
            </div>

          </div>

        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="bg-slate-900 text-white py-16">

        <div className="max-w-xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Stay Connected
          </h2>

          <p className="mt-4 text-gray-300">
            Subscribe to receive updates about new products and
            exciting collections.
          </p>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-8 p-4 rounded-lg text-black"
          />

          <button className="mt-6 bg-yellow-400 text-black px-8 py-3 rounded-lg hover:bg-yellow-300 transition">
            Subscribe
          </button>

        </div>

      </section>

    </div>
  );
}

export default Home;