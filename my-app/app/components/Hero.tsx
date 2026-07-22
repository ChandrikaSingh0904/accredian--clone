export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-20 animate-fadeup">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <p className="text-blue-600 font-semibold mb-4">
            #1 Learning & Referral Platform
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Learn Skills.
            <br />
            Build Careers.
            <br />
            <span className="text-blue-600">
              Earn Rewards.
            </span>
          </h1>


          <p className="mt-6 text-lg text-gray-600 max-w-lg">
            Refer your friends, help them grow, and earn exciting
            rewards while building a better future together.
          </p>


          <div className="mt-8 flex gap-4">

            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Refer Now
            </button>


            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition">
              Explore Programs
            </button>

          </div>

        </div>


        {/* Image Area */}
<div className="h-96 bg-white rounded-3xl shadow-xl flex items-center justify-center">

  <img 
    src="https://static.vecteezy.com/system/resources/previews/014/433/047/large_2x/learning-from-online-education-illustration-png.png" 
    alt="Learning illustration"
    className="w-full object-contain"
  />

</div>


      </div>
    </section>
  );
}