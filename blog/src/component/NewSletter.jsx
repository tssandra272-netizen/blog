import { ArrowRight, Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-[#172B3A] py-20 px-6">

      <div className="max-w-5xl mx-auto text-center">

        <div className="bg-[#168C83] w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-7">

          <Mail className="text-white" size={27} />

        </div>

        <p className="text-[#69D6C1] text-xs font-bold tracking-widest">
          STAY INSPIRED
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
          Good ideas deserve
          <br />
          to be shared.
        </h2>

        <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
          Get our latest stories, restaurant insights and useful
          business tips delivered straight to your inbox.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for subscribing!");
          }}
          className="bg-white p-2 rounded-full flex max-w-lg mx-auto mt-9"
        >

          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="flex-1 min-w-0 px-4 outline-none text-sm text-[#172B3A]"
          />

          <button className="bg-[#168C83] text-white px-5 py-3 rounded-full flex items-center gap-2 text-sm hover:bg-[#116F68] transition">

            Subscribe
            <ArrowRight size={17} />

          </button>

        </form>

      </div>

    </section>
  );
}