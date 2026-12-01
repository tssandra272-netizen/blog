import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  User,
  CalendarDays,
  Share2,
  ChefHat,
  MessageCircle,
} from "lucide-react";

import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import CommentsSection from "../component/CommentsSection";

const images = [
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327",
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
  "https://images.unsplash.com/photo-1547592180-85f173990554",
];

const getImage = (id) =>
  `${images[(id - 1) % images.length]}?auto=format&fit=crop&w=1200&q=85`;

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");
        setBlog(null);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!response.ok) {
          throw new Error("Unable to load article");
        }

        const data = await response.json();

        if (!data.id) {
          throw new Error("Article not found");
        }

        setBlog(data);

        const relatedResponse = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        if (!relatedResponse.ok) {
          throw new Error("Unable to load related articles");
        }

        const relatedData = await relatedResponse.json();

        setRelatedBlogs(
          relatedData
            .filter((item) => item.id !== data.id)
            .slice(0, 3)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Article link copied!");
    } catch {
      alert("Unable to copy link.");
    }
  };

  // Loading
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-[#F8F7F2]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#168C83] border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>
            <p className="text-[#172B3A] font-semibold">
              Loading article...
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Error
  if (error || !blog) {
    return (
      <>
        <Navbar />
        <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#F8F7F2] px-5">
          <h2 className="text-3xl font-bold text-[#172B3A] mb-4">
            Article Not Found
          </h2>

          <p className="text-gray-500 mb-6">
            {error || "This article is unavailable."}
          </p>

          <button
            onClick={() => navigate("/")}
            className="bg-[#168C83] text-white px-7 py-3 rounded-full"
          >
            Back to Blogs
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <div className="bg-[#F8F7F2] min-h-screen">
      <Navbar />

      {/* Article Header */}
      <section className="max-w-7xl mx-auto px-5 pt-12 pb-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-[#168C83] font-bold hover:gap-3 transition-all mb-10"
        >
          <ArrowLeft size={19} />
          Back to Blogs
        </button>

        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-[#E5F3ED] text-[#168C83] px-5 py-2 rounded-full text-sm font-bold">
            <ChefHat size={17} />
            Food & Lifestyle
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-[#172B3A] mt-7 leading-tight capitalize">
            {blog.title}
          </h1>

          <p className="text-gray-500 text-lg mt-5 leading-8">
            Discover fresh ideas, delicious inspiration and stories from
            the BiteCraft Journal.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <User size={17} className="text-[#168C83]" />
              Author {blog.userId}
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays size={17} className="text-[#168C83]" />
              Article #{blog.id}
            </span>

            <span className="flex items-center gap-2">
              <Clock size={17} className="text-[#168C83]" />
              5 min read
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="max-w-6xl mx-auto px-5">
        <div className="h-[300px] md:h-[520px] rounded-[30px] overflow-hidden shadow-lg">
          <img
            src={getImage(blog.id)}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Main Content */}
          <article className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-7 md:p-12 shadow-sm border border-gray-100">

              <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#168C83] font-bold">
                    Written by
                  </p>

                  <h3 className="text-lg font-bold text-[#172B3A] mt-1">
                    Author {blog.userId}
                  </h3>
                </div>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 border border-gray-200 rounded-full px-5 py-3 text-sm font-semibold text-[#172B3A] hover:bg-[#E5F3ED] transition"
                >
                  <Share2 size={17} />
                  Share
                </button>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-[#172B3A] mb-6">
                About This Article
              </h2>

              <p className="text-gray-600 text-lg leading-9">
                {blog.body}
              </p>

              <div className="bg-[#E5F3ED] border-l-4 border-[#168C83] rounded-r-2xl p-6 md:p-8 my-10">
                <p className="text-[#168C83] text-sm font-bold uppercase tracking-wider mb-3">
                  A Little Inspiration
                </p>

                <p className="text-[#172B3A] text-xl md:text-2xl font-semibold leading-relaxed">
                  Great food brings people together and creates memories
                  worth sharing.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-[#172B3A] mb-5">
                Explore More
              </h2>

              <p className="text-gray-600 text-lg leading-9">
                Thank you for reading this article on BiteCraft Journal.
                We believe every story has something interesting to offer.
                Keep exploring our collection for more inspiration,
                ideas and discoveries.
              </p>

              <div className="flex flex-wrap gap-3 mt-10 pt-8 border-t border-gray-100">
                <span className="bg-[#E5F3ED] text-[#168C83] px-4 py-2 rounded-full text-sm font-semibold">
                  Food
                </span>

                <span className="bg-[#E5F3ED] text-[#168C83] px-4 py-2 rounded-full text-sm font-semibold">
                  Lifestyle
                </span>

                <span className="bg-[#E5F3ED] text-[#168C83] px-4 py-2 rounded-full text-sm font-semibold">
                  Inspiration
                </span>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#172B3A] rounded-3xl p-8 text-white sticky top-8">
              <div className="w-14 h-14 bg-[#168C83] rounded-2xl flex items-center justify-center mb-6">
                <ChefHat size={28} />
              </div>

              <p className="text-[#8DE0C7] text-sm font-bold uppercase tracking-widest">
                BiteCraft Journal
              </p>

              <h3 className="text-3xl font-bold mt-4 leading-tight">
                Stories worth sharing.
              </h3>

              <p className="text-gray-300 leading-7 mt-4">
                Explore our collection of articles and discover something
                new every day.
              </p>

              <button
                onClick={() => navigate("/")}
                className="mt-7 bg-[#168C83] hover:bg-white hover:text-[#172B3A] transition px-6 py-3 rounded-full font-bold flex items-center gap-2"
              >
                Explore Blogs <ArrowRight size={18} />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Comments Section - Correct Position */}
      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="flex items-center gap-2 mb-6">
          <MessageCircle className="text-[#168C83]" size={25} />
          <h2 className="text-3xl font-bold text-[#172B3A]">
            Join the Conversation
          </h2>
        </div>

        <CommentsSection postId={blog.id} />
      </section>

      {/* Related Articles */}
      <section className="max-w-7xl mx-auto px-5 pb-20">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div>
            <p className="text-[#168C83] font-bold uppercase tracking-widest text-sm">
              Keep Reading
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#172B3A] mt-3">
              Related Articles
            </h2>
          </div>

          <Link
            to="/"
            className="text-[#168C83] font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View All Blogs <ArrowRight size={19} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {relatedBlogs.map((item) => (
            <Link
              to={`/details/${item.id}`}
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={getImage(item.id)}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-[#168C83] bg-[#E5F3ED] px-3 py-2 rounded-full text-xs font-bold">
                  Food & Lifestyle
                </span>

                <h3 className="text-xl font-bold text-[#172B3A] mt-5 leading-snug capitalize">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-7 line-clamp-2">
                  {item.body}
                </p>

                <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100">
                  <span className="text-sm font-semibold text-[#172B3A]">
                    Author {item.userId}
                  </span>

                  <ArrowRight size={20} className="text-[#168C83]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}