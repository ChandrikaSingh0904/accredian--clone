export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-14">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">


        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Accredian
          </h2>

          <p className="mt-4 text-gray-400">
            Empowering learners with career-focused programs
            and growth opportunities.
          </p>
        </div>


        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Company
          </h3>

          <ul className="space-y-2">
            <li>About Us</li>
            <li>Programs</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>


        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Resources
          </h3>

          <ul className="space-y-2">
            <li>Blog</li>
            <li>FAQs</li>
            <li>Help Center</li>
          </ul>
        </div>


        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Contact
          </h3>

          <p>
            support@accredian.com
          </p>

          <p className="mt-2">
            Follow us on social media
          </p>

        </div>


      </div>


      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © 2026 Accredian. All rights reserved.
      </div>

    </footer>
  );
}