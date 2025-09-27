import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Pagination() {
  const { page, handlePageChange, totalPages } = useContext(AppContext);

  if (!totalPages || totalPages === 1) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 bg-white py-3 border-t-2 border-gray-300 drop-shadow-md">
      <div className="flex items-center justify-center gap-4 w-11/12 max-w-2xl mx-auto">
        {page > 1 && (
          <button
            onClick={() => handlePageChange(page - 1)}
            className="border border-gray-300 py-1 px-4 rounded-md hover:bg-gray-100 transition"
          >
            Previous
          </button>
        )}

        <p className="text-sm font-semibold">
          Page {page} of {totalPages}
        </p>

        {page < totalPages && (
          <button
            onClick={() => handlePageChange(page + 1)}
            className="border border-gray-300 py-1 px-4 rounded-md hover:bg-gray-100 transition"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
