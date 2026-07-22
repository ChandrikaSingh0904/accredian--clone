export default function Stats() {
  const stats = [
    {
      number: "50K+",
      label: "Learners",
    },
    {
      number: "100+",
      label: "Programs",
    },
    {
      number: "25K+",
      label: "Successful Referrals",
    },
    {
      number: "95%",
      label: "Satisfaction Rate",
    },
  ];

  return (
    <section id="stats" className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition animate-fadeup"
            >

              <h3 className="text-4xl font-bold text-blue-600">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-600 font-medium">
                {stat.label}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}