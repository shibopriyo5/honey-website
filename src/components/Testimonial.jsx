import { motion } from "framer-motion";

function Testimonial() {
  const testimonials = [
    {
      text: "Excellent product quality and reliable supply. Perfect for our wholesale business.",
      role: "Distributor Partner"
    },
    {
      text: "Professional service and timely delivery. Highly recommended for bulk buyers.",
      role: "Agency Client"
    },
    {
      text: "Premium quality honey with strong business trust and consistent partnership.",
      role: "Wholesale Buyer"
    }
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-yellow-600 font-semibold uppercase tracking-[3px] text-sm mb-2">
            Testimonials
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-600 mb-4">
                “{item.text}”
              </p>

              <h4 className="font-bold text-gray-900">
                {item.role}
              </h4>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonial;