import Link from "next/link";
import { Pagination as PaginationType } from "@/types/blogTypes";

interface BlogPaginationProps {
  pagination: PaginationType;
  currentPage: number;
  className?: string;
}

const BlogPagination = ({
  pagination,
  currentPage,
  className = "",
}: BlogPaginationProps) => {
  const { last_page } = pagination;

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 3;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(last_page, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    pages.push(
      <li key="prev">
        <Link
          href={`/blog?page=${currentPage - 1}`}
          aria-label="الصفحة السابقة"
          className={`flex items-center justify-center px-2.5 py-2 rounded-md ${
            currentPage === 1
              ? "text-gray-400 cursor-not-allowed"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          aria-disabled={currentPage === 1}
          tabIndex={currentPage === 1 ? -1 : undefined}
        >
          <div className="rotate-180">»</div>
        </Link>
      </li>,
    );

    if (startPage > 1) {
      pages.push(
        <li key={1}>
          <Link
            href={`/blog?page=1`}
            className={`px-2.5 py-2 rounded-md ${
              1 === currentPage
                ? "bg-cyan-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            aria-current={1 === currentPage ? "page" : undefined}
          >
            1
          </Link>
        </li>,
      );

      if (startPage > 2) {
        pages.push(
          <li key="ellipsis-start" className="px-2 py-2 text-gray-500">
            ...
          </li>,
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <li key={i}>
          <Link
            href={`/blog?page=${i}`}
            className={`px-2.5 py-2 rounded-md ${
              i === currentPage
                ? "bg-cyan-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            aria-current={i === currentPage ? "page" : undefined}
          >
            {i}
          </Link>
        </li>,
      );
    }

    if (endPage < last_page) {
      if (endPage < last_page - 1) {
        pages.push(
          <li key="ellipsis-end" className="px-2 py-2 text-gray-500">
            ...
          </li>,
        );
      }

      pages.push(
        <li key={last_page}>
          <Link
            href={`/blog?page=${last_page}`}
            className={`px-2.5 py-2 rounded-md ${
              last_page === currentPage
                ? "bg-cyan-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            aria-current={last_page === currentPage ? "page" : undefined}
          >
            {last_page}
          </Link>
        </li>,
      );
    }

    pages.push(
      <li key="next">
        <Link
          href={`/blog?page=${currentPage + 1}`}
          aria-label="الصفحة التالية"
          className={`flex items-center justify-center px-2.5 py-2 rounded-md ${
            currentPage >= last_page
              ? "text-gray-400 cursor-not-allowed"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          aria-disabled={currentPage >= last_page}
          tabIndex={currentPage >= last_page ? -1 : undefined}
        >
          <div>»</div>
        </Link>
      </li>,
    );

    return pages;
  };

  if (last_page <= 1) return null;

  return (
    <nav aria-label="ترقيم الصفحات" className={`mt-8 ${className}`} dir="rtl">
      <ul className="flex items-center justify-center gap-1 dir-ltr">
        {renderPageNumbers()}
      </ul>
    </nav>
  );
};

export default BlogPagination;
