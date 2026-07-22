export default function Features() {
  const features = [
    {
      icon: "🎓",
      title: "Industry Expert Programs",
      description:
        "Learn from expert-designed programs that help you build job-ready skills.",
    },
    {
      icon: "🚀",
      title: "Career Growth",
      description:
        "Get the knowledge and support needed to accelerate your professional journey.",
    },
    {
      icon: "🎁",
      title: "Referral Rewards",
      description:
        "Invite friends and earn exciting rewards through our referral program.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose Accredian?
          </h2>

          <p className="mt-4 text-gray-600">
            Everything you need to learn, grow and achieve your goals.
          </p>
        </div>


        <div className="mt-12 grid md:grid-cols-3 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition animate-fadeup"
            >

              <div className="text-4xl">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}