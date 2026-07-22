export default function Testimonials() {
  const reviews = [
    {
      name: "Aarav Sharma",
      role: "Software Developer",
      review:
        "The programs helped me gain practical skills and improve my career opportunities.",
    },
    {
      name: "Priya Verma",
      role: "Data Analyst",
      review:
        "Amazing learning experience with great support and referral rewards.",
    },
    {
      name: "Rahul Mehta",
      role: "Product Manager",
      review:
        "A great platform to learn new skills and grow professionally.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            What Our Learners Say
          </h2>

          <p className="mt-4 text-gray-600">
            Thousands of learners trust Accredian for their career growth.
          </p>
        </div>


        <div className="mt-12 grid md:grid-cols-3 gap-8">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition animate-fadeup"
            >

              {/* Profile */}
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                {review.name.charAt(0)}
              </div>


              {/* Rating */}
              <div className="mt-5 text-yellow-500">
                ★★★★★
              </div>


              <p className="mt-4 text-gray-600">
                "{review.review}"
              </p>


              <h3 className="mt-6 font-bold text-lg">
                {review.name}
              </h3>

              <p className="text-blue-600">
                {review.role}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}