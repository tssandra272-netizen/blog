import { ArrowRight, Clock } from "lucide-react";

export default function FeaturedBlog() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="mb-8">

        <p className="text-[#168C83] text-xs font-bold tracking-widest uppercase">
          Editor's Pick
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-[#172B3A] mt-3">
          Featured Story
        </h2>

      </div>

      <div className="grid md:grid-cols-2 bg-[#E5F3ED] rounded-3xl overflow-hidden">

        {/* Image */}
        <div className="h-72 md:h-[420px]">

          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
            alt="Restaurant interior"
            className="w-full h-full object-cover"
          />

        </div>

        {/* Content */}
        <div className="p-8 md:p-14 flex flex-col justify-center">

          <span className="bg-white text-[#168C83] rounded-full px-4 py-2 text-xs font-bold w-fit">
            RESTAURANT TECHNOLOGY
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#172B3A] mt-6 leading-tight">

            The Complete Guide to Building a Smarter Restaurant

          </h2>

          <p className="text-gray-600 mt-5 leading-7">

            Discover innovative tools, business strategies and
            practical ideas that help restaurant owners improve
            their operations and grow their businesses.

          </p>

          <div className="flex items-center gap-2 text-gray-500 text-sm mt-6">

            <Clock size={16} />
            8 min read

          </div>

          <a
            href="#articles"
            className="flex items-center gap-3 mt-8 text-[#168C83] font-bold hover:gap-5 transition-all"
          >
            Read Featured Story
            <ArrowRight size={20} />
          </a>

        </div>

      </div>

    </section>
  );
}