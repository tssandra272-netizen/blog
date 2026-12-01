import {
  BookOpen,
  ArrowUpRight,
  Mail
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#F8F7F2] pt-16 pb-8"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Logo Section */}
          <div>

            <div className="flex items-center gap-2">

              <div className="bg-[#168C83] p-2 rounded-xl">
                <BookOpen className="text-white" size={22} />
              </div>

              <span className="text-2xl font-extrabold text-[#172B3A]">
                BiteCraft
                <span className="text-[#168C83]">.</span>
              </span>

            </div>

            <p className="text-gray-500 text-sm leading-7 mt-5 max-w-xs">
              A journal for restaurant owners, food lovers and
              entrepreneurs who believe in better dining experiences.
            </p>

            {/* Social Link */}
            <div className="flex gap-3 mt-6">

              <a
                href="mailto:hello@bitecraft.com"
                className="bg-white p-3 rounded-full text-[#172B3A] hover:bg-[#168C83] hover:text-white transition"
              >
                <Mail size={18} />
              </a>

            </div>

          </div>

          {/* Explore */}
          <div>

            <h3 className="font-bold text-[#172B3A] mb-6">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-500">

              <a href="#" className="hover:text-[#168C83] transition">
                Home
              </a>

              <a href="#articles" className="hover:text-[#168C83] transition">
                Latest Articles
              </a>

              <a href="#categories" className="hover:text-[#168C83] transition">
                Categories
              </a>

              <a href="#about" className="hover:text-[#168C83] transition">
                About Us
              </a>

            </div>

          </div>

          {/* Categories */}
          <div>

            <h3 className="font-bold text-[#172B3A] mb-6">
              Categories
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-500">

              <a href="#categories" className="hover:text-[#168C83] transition">
                Restaurant Technology
              </a>

              <a href="#categories" className="hover:text-[#168C83] transition">
                Business
              </a>

              <a href="#categories" className="hover:text-[#168C83] transition">
                Food & Dining
              </a>

              <a href="#categories" className="hover:text-[#168C83] transition">
                Entrepreneurship
              </a>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-bold text-[#172B3A] mb-6">
              Get In Touch
            </h3>

            <p className="text-sm text-gray-500 leading-7">
              Have a story or idea to share?
              We'd love to hear from you.
            </p>

            <a
              href="mailto:hello@bitecraft.com"
              className="flex items-center gap-2 text-[#168C83] font-bold text-sm mt-5 hover:gap-4 transition-all"
            >
              Contact Us
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-7 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-400">

          <p>
            © 2026 BiteCraft Journal. All rights reserved.
          </p>

          <div className="flex gap-6">

            <a href="#" className="hover:text-[#168C83]">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-[#168C83]">
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}