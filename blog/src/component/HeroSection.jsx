import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#F8F7F2] overflow-hidden relative">

      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center relative">

        {/* Decorative Circle */}
        <div className="absolute top-10 left-10 w-32 h-32 border border-[#168C83]/20 rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-44 h-44 border border-[#168C83]/20 rounded-full"></div>

        {/* Label */}
        <div className="inline-flex items-center gap-2 bg-[#E5F3ED] text-[#168C83] px-5 py-2 rounded-full text-xs font-bold tracking-widest mb-8">

          <Sparkles size={15} />
          THE BITECRAFT JOURNAL

        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#172B3A] leading-[1.08] max-w-5xl mx-auto">

          Ideas that
          <span className="text-[#168C83]"> inspire </span>

          better
          <br />

          <span className="font-serif italic font-medium">
            restaurants.
          </span>

        </h1>

        {/* Description */}
        <p className="text-gray-500 max-w-2xl mx-auto mt-7 text-base md:text-lg leading-8">

          Explore fresh ideas, expert insights and practical guides
          to build smarter restaurants and create unforgettable
          dining experiences.

        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">

          <a
            href="#articles"
            className="bg-[#168C83] text-white px-8 py-4 rounded-full flex items-center gap-3 hover:bg-[#116F68] transition"
          >
            Explore Stories
            <ArrowRight size={19} />
          </a>

          <a
            href="#about"
            className="border border-[#172B3A]/20 text-[#172B3A] px-8 py-4 rounded-full hover:bg-[#172B3A] hover:text-white transition"
          >
            About Our Journal
          </a>

        </div>

        {/* Bottom Details */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 text-xs text-gray-500">

          <span>✦ Expert Insights</span>
          <span>✦ Fresh Perspectives</span>
          <span>✦ Practical Guides</span>

        </div>

      </div>

    </section>
  );
}