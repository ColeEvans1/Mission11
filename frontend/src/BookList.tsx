import { useEffect, useState } from "react";
import type { Book } from "./types/Book";

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage, setBooksPerPage] = useState(5);
  const [sortAsc, setSortAsc] = useState(true);
  const [totalBooks, setTotalBooks] = useState(0);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `https://localhost:5000/Book/AllBooks?pageNum=${currentPage}&pageSize=${booksPerPage}&sortOrder=${sortAsc ? "asc" : "desc"}`
      );
      const data = await response.json();
      setBooks(data.books);
      setTotalBooks(data.totalBooks);
    };
    fetchBooks();
  }, [currentPage, booksPerPage, sortAsc]);

  const totalPages = Math.ceil(totalBooks / booksPerPage);

  const handleBooksPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setBooksPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleSortToggle = () => {
    setSortAsc((prev) => !prev);
    setCurrentPage(1);
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Books in the Store</h1>

      {/* Controls */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-outline-primary" onClick={handleSortToggle}>
          Sort by Title {sortAsc ? "▲" : "▼"}
        </button>

        <div className="d-flex align-items-center gap-2">
          <label htmlFor="booksPerPage" className="mb-0">
            Results per page:
          </label>
          <select
            id="booksPerPage"
            className="form-select w-auto"
            value={booksPerPage}
            onChange={handleBooksPerPageChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      {/* Book Cards */}
      {books.map((b) => (
        <div key={b.bookID} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">{b.title}</h5>
            <h6 className="card-subtitle mb-2 text-muted">by {b.author}</h6>
            <ul className="list-unstyled mb-0">
              <li><strong>Publisher:</strong> {b.publisher}</li>
              <li><strong>ISBN:</strong> {b.isbn}</li>
              <li><strong>Category:</strong> {b.classification} / {b.category}</li>
              <li><strong>Pages:</strong> {b.pageCount}</li>
              <li><strong>Price:</strong> ${b.price.toFixed(2)}</li>
            </ul>
          </div>
        </div>
      ))}

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Previous
            </button>
          </li>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <li
              key={page}
              className={`page-item ${page === currentPage ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default BookList;