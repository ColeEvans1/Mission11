import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { useCart } from "../context/CartContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as bootstrap from "bootstrap";
import { fetchBooks } from '../api/BooksAPI';
import Pagination from './Pagination';

function BookList({ selectedCategories }: { selectedCategories: string[] }) {
  const [searchParams] = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get('page')) || 1
  );
  const [booksPerPage, setBooksPerPage] = useState(5);
  const [sortAsc, setSortAsc] = useState(true);
  const [totalBooks, setTotalBooks] = useState(0);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const handleAddToCart = (book: Book) => {
    addToCart({
      bookID: String(book.bookID),
      title: book.title,
      quantity: 1,
      price: book.price,
      subtotal: book.price,
    });
    navigate(`/cart?returnPage=${currentPage}`);
  };

  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        const data = await fetchBooks(currentPage, booksPerPage, selectedCategories, sortAsc ? "asc" : "desc");
        setBooks(data.books);
        setTotalBooks(data.totalNumBooks);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, [currentPage, booksPerPage, sortAsc, selectedCategories]);

  // Must be before early returns!
  useEffect(() => {
    const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltips = Array.from(tooltipElements).map((el) => {
      const existing = bootstrap.Tooltip.getInstance(el);
      if (existing) existing.dispose();
      return new bootstrap.Tooltip(el);
    });
    return () => {
      tooltips.forEach((t) => t.dispose());
    };
  }, [books]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;

  const totalPages = Math.ceil(totalBooks / booksPerPage);

  const handleSortToggle = () => {
    setSortAsc((prev) => !prev);
    setCurrentPage(1);
  };

  return (
    <div className="container mt-4">

      {/* Sort control */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-outline-primary" onClick={handleSortToggle}>
          Sort by Title {sortAsc ? "▲" : "▼"}
        </button>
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
            <button
              className="btn btn-success mt-3"
              onClick={() => handleAddToCart(b)}
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              title="Add this book to your cart"
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={booksPerPage}
        onPageChange={setCurrentPage}
        onPageSizeChange={(newSize) => {
          setBooksPerPage(newSize);
          setCurrentPage(1);
        }}
      />

    </div>
  );
}

export default BookList;