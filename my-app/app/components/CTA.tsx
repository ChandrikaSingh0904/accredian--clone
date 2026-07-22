export default function CTA() {
  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-5xl mx-auto px-6 text-center text-white">

        <h2 className="text-4xl md:text-5xl font-bold">
          Ready to Transform Your Career?
        </h2>

        <p className="mt-5 text-lg text-blue-100">
          Join thousands of learners and start your journey with Accredian.
        </p>


        <div className="mt-8 flex justify-center gap-4">

          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Refer Now
          </button>


          <button className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition">
            Explore Programs
          </button>

        </div>

      </div>
    </section>
  );
}