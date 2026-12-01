import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";

export default function BlogCard({ blog }) {
  if (!blog) return null;

  return (
    <Link to={`/details/${blog.id}`}>
      <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">

        <div className="h-56 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-[#E5F3ED] text-[#168C83] px-3 py-2 rounded-full text-xs font-bold">
              {blog.category}
            </span>

            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={14} />
              {blog.time}
            </span>
          </div>

          <h3 className="text-xl font-bold text-[#172B3A] leading-snug line-clamp-2">
            {blog.title}
          </h3>

          <p className="text-gray-500 text-sm leading-7 mt-3 line-clamp-3">
            {blog.description}
          </p>

          <div className="flex justify-between items-center mt-6 pt-5 border-t border-gray-100">
            <div>
              <p className="text-sm font-semibold text-[#172B3A]">
                {blog.author}
              </p>
              <p className="text-xs text-gray-400 mt-1">{blog.date}</p>
            </div>

            <span className="flex items-center gap-2 text-[#168C83] font-bold text-sm">
              Read More <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}