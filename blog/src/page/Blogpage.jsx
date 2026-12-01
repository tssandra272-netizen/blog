import BlogCard from "../component/BlogCard";
import BlogSection from "../component/BlogSection";

import FeaturedBlog from "../component/FeaturedBlog";
import Footer from "../component/Footer";
import HeroSection from "../component/HeroSection";
import Navbar from "../component/Navbar";
import Newsletter from "../component/NewSletter";

export default function BlogPage() {
  return (
    <>
    <Navbar />
    <HeroSection />
    <FeaturedBlog />
    <BlogSection />
    <BlogCard />
    
    <Newsletter />
    <Footer />

      
    </>
  );
}