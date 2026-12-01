import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#F8F7F2] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2">

          <div className="bg-[#168C83] p-2 rounded-xl">
            <BookOpen className="text-white" size={23} />
          </div>

          <span className="text-2xl font-extrabold text-[#172B3A]">
            BiteCraft<span className="text-[#168C83]">.</span>
          </span>

        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-[#172B3A]">

          <a href="#" className="hover:text-[#168C83]">Home</a>
          <a href="#articles" className="hover:text-[#168C83]">Articles</a>
          <a href="#categories" className="hover:text-[#168C83]">Categories</a>
          <a href="#about" className="hover:text-[#168C83]">About</a>
          <a href="#contact" className="hover:text-[#168C83]">Contact</a>

        </div>

        {/* Button */}
        <a
          href="#articles"
          className="hidden md:flex items-center gap-2 bg-[#172B3A] text-white px-6 py-3 rounded-full text-sm hover:bg-[#168C83] transition"
        >
          Explore Articles
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#172B3A]"
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 py-6 flex flex-col gap-5 shadow-lg">

          <a href="#" onClick={() => setOpen(false)}>Home</a>
          <a href="#articles" onClick={() => setOpen(false)}>Articles</a>
          <a href="#categories" onClick={() => setOpen(false)}>Categories</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

        </div>
      )}

    </nav>
  );
}