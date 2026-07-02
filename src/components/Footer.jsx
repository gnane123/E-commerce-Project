function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-12">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        {/* Brand */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">
            ShopEase
          </h2>

          <p className="mt-3 text-sm md:text-base text-gray-300">
            Your one-stop destination for online shopping.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 my-6"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm md:text-base">

          {/* Left Side */}
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              © 2026 ShopEase. All Rights Reserved.
            </p>

            <p className="mt-2 text-gray-400">
              Designed &amp; Developed by
            </p>

            <p className="text-yellow-400 font-semibold text-base">
              Gnaneswar Seemusuru
            </p>
          </div>

          {/* Right Side */}
          <div className="flex flex-wrap justify-center gap-4">
            <span className="hover:text-yellow-400 cursor-pointer transition">
              Privacy Policy
            </span>

            <span className="hover:text-yellow-400 cursor-pointer transition">
              Terms
            </span>

            <span className="hover:text-yellow-400 cursor-pointer transition">
              Support
            </span>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;