import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 mt-14">

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-11 h-11 flex items-center justify-center rounded-full border bg-white text-[#172B3A] hover:bg-[#E5F3ED] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} />
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-11 h-11 rounded-full font-semibold transition ${
              currentPage === page
                ? "bg-[#168C83] text-white"
                : "bg-white text-[#172B3A] border hover:bg-[#E5F3ED]"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-11 h-11 flex items-center justify-center rounded-full border bg-white text-[#172B3A] hover:bg-[#E5F3ED] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronRight size={20} />
      </button>

    </div>
  );
}