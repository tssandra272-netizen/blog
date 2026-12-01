import { useState, useEffect } from "react";
import {
  Search,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";

import BlogCard from "./BlogCard";
import Pagination from "./Pagination";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
  "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
];

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  // Fetch API
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch blog posts");
      }

      const data = await response.json();

      const formattedBlogs = data.map((post) => ({
        id: post.id,
        title: post.title,
        description: post.body,
        image: images[(post.id - 1) % images.length],
        author: `Author ${post.userId}`,
        date: `Post #${post.id}`,
        time: "5 min read",
        category: `Author ${post.userId}`,
      }));

      setBlogs(formattedBlogs);
      setCurrentPage(1);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Categories
  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  // Search and Category Filter
  const filteredBlogs = blogs.filter((blog) => {
    const matchCategory =
      category === "All" || blog.category === category;

    const matchSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredBlogs.length / blogsPerPage
  );

  const startIndex = (currentPage - 1) * blogsPerPage;

  const currentBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + blogsPerPage
  );

  // Change page
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("articles")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="articles" className="bg-[#F8F7F2] py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">

          <div>
            <p className="text-[#168C83] text-xs font-bold tracking-[3px] uppercase">
              Explore Our Journal
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#172B3A] mt-3">
              Latest Stories
              <span className="text-[#168C83]">.</span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-lg leading-7">
              Discover fresh ideas, stories and insights from our blog.
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center bg-white border border-gray-200 rounded-full px-5 py-4 w-full md:w-80">

            <Search size={19} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="outline-none bg-transparent ml-3 w-full text-sm"
            />

          </div>

        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-3 mb-8">

          <SlidersHorizontal
            size={19}
            className="text-[#172B3A]"
          />

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                setCurrentPage(1);
              }}
              className={`px-5 py-3 rounded-full text-sm font-semibold transition ${
                category === item
                  ? "bg-[#172B3A] text-white"
                  : "bg-white text-[#172B3A] border border-gray-200 hover:bg-[#E5F3ED]"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">

            <div className="w-12 h-12 border-4 border-[#168C83] border-t-transparent rounded-full animate-spin mx-auto"></div>

            <p className="text-gray-500 mt-5">
              Loading blog articles...
            </p>

          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-white rounded-3xl text-center py-16 px-6">

            <h3 className="text-2xl font-bold text-red-500">
              Oops! Something went wrong.
            </h3>

            <p className="text-gray-500 mt-3">
              {error}
            </p>

            <button
              onClick={fetchBlogs}
              className="mt-6 bg-[#168C83] text-white px-6 py-3 rounded-full flex items-center gap-2 mx-auto hover:bg-[#116F68]"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

          </div>
        )}

        {/* Blog Cards */}
        {!loading && !error && (
          <>

            {/* Results Count and Refresh */}
            <div className="flex justify-between items-center mb-7">

              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-[#172B3A]">
                  {filteredBlogs.length}
                </span>{" "}
                articles
              </p>

              <button
                onClick={fetchBlogs}
                className="flex items-center gap-2 text-sm text-[#168C83] font-semibold hover:text-[#116F68]"
              >
                <RefreshCw size={16} />
                Refresh
              </button>

            </div>

            {currentBlogs.length > 0 ? (
              <>

                {/* Blog Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

                  {currentBlogs.map((blog) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                    />
                  ))}

                </div>

                {/* Pagination Component */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />

                {/* Page Info */}
                <p className="text-center text-sm text-gray-500 mt-5">
                  Page {currentPage} of {totalPages}
                </p>

              </>
            ) : (

              <div className="bg-white rounded-3xl py-20 text-center">

                <h3 className="text-2xl font-bold text-[#172B3A]">
                  No Articles Found
                </h3>

                <p className="text-gray-500 mt-3">
                  Try another search keyword or category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setCurrentPage(1);
                  }}
                  className="mt-6 bg-[#168C83] text-white px-6 py-3 rounded-full hover:bg-[#116F68]"
                >
                  Clear Filters
                </button>

              </div>

            )}

          </>
        )}

      </div>

    </section>
  );
}