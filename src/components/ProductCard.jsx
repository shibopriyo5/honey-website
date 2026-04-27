import { motion } from "framer-motion";

function ProductCard({ title, description, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-[28px] p-6 shadow-md hover:shadow-xl transition duration-300 border border-gray-100 group"
    >
      <div className="overflow-hidden rounded-[24px] mb-6">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <p className="text-yellow-600 font-medium text-sm mb-2">
        Premium Variant
      </p>

      <h3 className="text-2xl font-bold text-gray-900 mb-3">
        {title}
      </h3>

      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>

      <button className="mt-6 text-yellow-600 font-semibold hover:underline">
        Learn More →
      </button>
    </motion.div>
  );
}

export default ProductCard;