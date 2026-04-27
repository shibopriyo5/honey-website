function EnquiryForm() {
  return (
    <section className="py-16 px-6 bg-yellow-50">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Bulk Order Enquiry
        </h2>

        <form className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Company Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Quantity Requirement"
            className="border p-3 rounded-lg md:col-span-2"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="border p-3 rounded-lg md:col-span-2"
          ></textarea>

          <button
            className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg md:col-span-2"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}

export default EnquiryForm;