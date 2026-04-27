import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import CTASection from "../components/CTASection";
import Testimonial from "../components/Testimonial";

function Home() {
  return (
    <>
      <Hero />

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-yellow-600 font-semibold uppercase tracking-[3px] text-sm mb-2">
              Our Products
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              Premium Honey Variants
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Carefully sourced and processed honey varieties for wholesale,
              distributors, and premium B2B buyers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <ProductCard
              title="Wild Forest Honey"
              description="Rich aroma and strong natural taste sourced from forest regions."
              image="https://images.pexels.com/photos/7990478/pexels-photo-7990478.jpeg?_gl=1*oto4v1*_ga*MTg3NjEwNjUxOS4xNzc3Mjk1Njc2*_ga_8JE65Q40S6*czE3NzcyOTU2NzUkbzEkZzEkdDE3NzcyOTU3MDQkajMxJGwwJGgw"
            />

            <ProductCard
              title="Neem Honey"
              description="Medicinal-grade honey with premium health and wellness value."
              image="https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />

            <ProductCard
              title="Organic Raw Honey"
              description="Unprocessed export-quality honey ideal for premium wholesale supply."
               image="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />

          </div>

        </div>
      </section>

      <CTASection />
      <Testimonial />
    </>
  );
}

export default Home;