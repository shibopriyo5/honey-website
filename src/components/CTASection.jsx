import { motion } from "framer-motion";

function CTASection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-yellow-600 font-semibold uppercase tracking-[3px] text-sm mb-2">
            Why Choose Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Built for Business Trust
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            We help wholesalers and distributors scale with premium-quality
            honey, reliable delivery, and trusted long-term partnerships.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {[
            {
              icon: "⭐",
              title: "Premium Quality",
              desc: "Carefully processed natural honey with strict quality assurance."
            },
            {
              icon: "📦",
              title: "Bulk Capability",
              desc: "Reliable large-scale supply for B2B and wholesale operations."
            },
            {
              icon: "🚚",
              title: "Fast Delivery",
              desc: "Timely and dependable logistics for uninterrupted supply."
            },
            {
              icon: "🤝",
              title: "Trusted Partner",
              desc: "Long-term B2B relationships built on trust and consistency."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-[#FFF9EC] rounded-2xl p-6 border border-yellow-100 hover:shadow-md transition"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default CTASection;