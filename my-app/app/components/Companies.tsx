export default function Companies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "IBM",
    "Deloitte",
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="text-gray-500 font-medium">
          Trusted by professionals from leading companies
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-10">
          {companies.map((company) => (
            <div
              key={company}
              className="text-2xl font-bold text-gray-400 hover:text-blue-600 transition"
            >
              {company}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}