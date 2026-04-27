import { useNavigate } from "react-router-dom";
function About() {
  const navigate = useNavigate();
  return (
    <section className="bg-[#FFF9EC] py-20 px-6">
      <div className="max-w-6xl mx-auto">

        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-yellow-600 font-semibold uppercase tracking-[3px] text-sm mb-3">
            About Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Trusted Natural Honey Supplier
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Marthandam Star Honey delivers premium-quality natural honey for
            distributors, wholesalers, agencies, and export buyers with a
            strong focus on trust, purity, and long-term business partnerships.
          </p>
        </div>

        
        <div className="grid md:grid-cols-2 gap-14 items-center mb-20">

          
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1605880980331-20a711b27338?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Honey Production"
              className="w-full max-w-[500px] h-[380px] object-cover rounded-3xl shadow-lg"
            />
          </div>

          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-5 leading-snug">
              Built on Purity, Quality <br />
              & Business Trust
            </h3>

            <p className="text-gray-600 leading-relaxed mb-5">
              We specialize in premium honey production and large-scale
              supply solutions designed for B2B clients who value
              consistency, reliability, and long-term sourcing partnerships.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              From careful sourcing and quality testing to secure packaging
              and dependable delivery, every step reflects our commitment
              to excellence and customer satisfaction.
            </p>

            
            <div className="grid grid-cols-2 gap-4">

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-yellow-100">
                <h4 className="font-bold text-gray-900 mb-2">
                  100% Natural
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Pure honey processed naturally without compromise.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-yellow-100">
                <h4 className="font-bold text-gray-900 mb-2">
                  Bulk Supply
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Reliable supply for wholesalers and distributors.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-yellow-100">
                <h4 className="font-bold text-gray-900 mb-2">
                  Quality Tested
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Every batch follows strict quality standards.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-yellow-100">
                <h4 className="font-bold text-gray-900 mb-2">
                  Trusted Partner
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Long-term business relationships built on trust.
                </p>
              </div>

            </div>
          </div>

        </div>

        
        <div className="bg-white rounded-3xl shadow-sm border border-yellow-100 p-12 text-center max-w-5xl mx-auto">
          <p className="text-yellow-600 font-semibold uppercase tracking-[3px] text-sm mb-3">
            Business Partnership
          </p>

          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Supporting Businesses with Reliable Honey Supply
          </h3>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            We help businesses grow with premium honey sourcing solutions,
            export-quality standards, and dependable long-term supply
            partnerships tailored for B2B success.
          </p>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-xl font-semibold shadow-md transition duration-300"
          onClick={() => navigate("/products")}>
            Explore Our Products
          </button>
        </div>

      </div>
    </section>
  );
}

export default About;