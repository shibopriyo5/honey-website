import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Hero() {
    const navigate = useNavigate();
  return (
    <section className="bg-[#FFF9EC] py-12 md:py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-yellow-700 font-semibold tracking-[3px] uppercase mb-3 text-xs">
            Premium Bulk Honey Supplier
          </p>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-5">
            Pure Natural Honey <br />
            Crafted for{" "}
            <span className="text-yellow-600">
              Wholesale Excellence
            </span>
          </h1>

          <p className="text-base text-gray-600 leading-relaxed mb-6 max-w-lg">
            Premium-grade natural honey for distributors, agencies,
            wholesalers, and export partners — delivered with trust,
            consistency, and business-class reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-semibold shadow-sm"
            >
              Request Bulk Quote
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="border border-yellow-400 bg-white text-gray-800 px-6 py-3 rounded-xl font-semibold"
              onClick={() => navigate("/products")}
            >
              View Products
            </motion.button>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            <span>✔ 100% Natural</span>
            <span>✔ Lab Tested</span>
            <span>✔ Export Quality</span>
          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Premium Honey"
            className="w-full max-w-[380px] h-[300px] object-cover rounded-2xl shadow-lg"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;