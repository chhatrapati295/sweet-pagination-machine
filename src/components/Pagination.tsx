import { useCallback } from "react";

interface IPagination {
  totalPages: number;
  currentPage: number;
  handleSetPage: (id: number) => void;
}

const Pagination = ({
  totalPages,
  currentPage,
  handleSetPage,
}: IPagination) => {
  // CHANGE PAGE ONLY IF VALID AND DIFFERENT FROM CURRENT
  const handlePageChange = useCallback(
    (id: number) => {
      if (id !== currentPage && id >= 1 && id <= totalPages) {
        handleSetPage(id);
      }
    },
    [currentPage, totalPages, handleSetPage]
  );

  const getVisiblePages = () => {
    const pages: (number | string)[] = [];

    // CASE 1: IF FEW PAGES, SHOW ALL
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // ALWAYS SHOW FIRST PAGE
      pages.push(1);

      // ADD LEADING ELLIPSIS IF FAR FROM START
      if (currentPage > 3) pages.push("...");

      // SHOW RANGE AROUND CURRENT PAGE (CURRENT -1, CURRENT, CURRENT +1)
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        if (i > 1 && i < totalPages) {
          pages.push(i);
        }
      }

      // ADD TRAILING ELLIPSIS IF FAR FROM END
      if (currentPage < totalPages - 2) pages.push("...");

      // ALWAYS SHOW LAST PAGE
      pages.push(totalPages);
    }

    return pages;
  };

  // BELOW FUNC FOR ELLIPSES PAGES DATA THAT WE WILL SEE INSTEAD OF ALL PAGES
  const visiblePages = getVisiblePages();

  // IF THERES NO PAGES NOTHING WILL SEE
  if (!totalPages) return;

  return (
    <div className="flex items-center flex-wrap gap-2 select-none justify-center">
      {/* PREV BUTTON – DISABLED ON FIRST PAGE */}
      <button
        className={`border py-1 px-2 text-sm rounded-md bg-gray-700 text-white ${
          currentPage <= 1 ? "cursor-not-allowed opacity-50" : ""
        }`}
        disabled={currentPage <= 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Prev
      </button>

      {/* PAGE NUMBERS WITH ELLIPSES */}
      <ul className="inline-flex items-center gap-2">
        {visiblePages?.map((item, idx) => (
          <li
            key={idx}
            className={`px-2 py-1 text-sm rounded-md cursor-pointer ${
              item === currentPage
                ? "bg-gray-700 text-white"
                : typeof item === "number"
                ? "bg-gray-200"
                : "cursor-default"
            }`}
            onClick={() => typeof item === "number" && handlePageChange(item)}
          >
            {item}
          </li>
        ))}
      </ul>

      {/* NEXT BUTTON – DISABLED ON LAST PAGE */}
      <button
        className={`border py-1 px-2 text-sm rounded-md bg-gray-700 text-white ${
          currentPage >= totalPages ? "cursor-not-allowed opacity-50" : ""
        }`}
        disabled={currentPage >= totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
