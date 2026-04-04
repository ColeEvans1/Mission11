import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import Pagination from "../components/Pagination";
import { deleteBook, fetchBooks } from "../api/BooksAPI";
import EditBookForm from "../components/EditBookForm";
import NewBookForm from "../components/NewBookForm";

const AdminBooksPage = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [booksPerPage, setBooksPerPage] = useState(5);
    const [totalBooks, setTotalBooks] = useState(0);
    // Track whether the Add Book form is visible
    const [showForm, setShowForm] = useState(false);
    // Track which book is being edited (null means no edit form is open)
    const [editingBook, setEditingBook] = useState<Book | null>(null);

    // Fetch paginated books from the API whenever page or page size changes
    useEffect(() => {
        const loadBooks = async () => {
            try {
                setLoading(true);
                const data = await fetchBooks(currentPage, booksPerPage, []);
                setBooks(data.books);
                setTotalBooks(data.totalNumBooks);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        loadBooks();
    }, [currentPage, booksPerPage]);

    const handleDelete = async (bookID: number) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this book?');
        if (!confirmDelete) return;

        try {
            await deleteBook(bookID);
            // Remove deleted book from local state to avoid refetching the whole list
            setBooks(books.filter((b) => b.bookID !== bookID ));
        } catch (error) {
           alert('Failed to delete book. Please try again.') 
        }
    };

    if (loading) return <p>Loading books...</p>;
    if (error) return <p className="text-danger">Error: {error}</p>;

    // Recalculate total pages whenever totalBooks or booksPerPage changes
    const totalPages = Math.ceil(totalBooks / booksPerPage);

    // Only show the Add button when the form isn't already open (first !showForm line)
    return (
        <div className="container mt-4">
            <h1>Admin - Manage Books</h1>

                {!showForm && (
                    <button className="btn btn-success mb-3" onClick={() => setShowForm(true)}>Add Book</button>
                )}

                {showForm && (
                    <NewBookForm 
                    onSuccess={() => {
                        setShowForm(false);
                        fetchBooks(currentPage, booksPerPage, []).then((data) => {
                            setBooks(data.books);
                            setTotalBooks(data.totalNumBooks);
                        });
                    }} 
                    onCancel={() => setShowForm(false)}
                    />
                )}

                {editingBook && (
                    <EditBookForm 
                        book={editingBook} 
                        onSuccess={() => {
                            setEditingBook(null);
                            fetchBooks(currentPage, booksPerPage, []).then((data) => {
                                setBooks(data.books);
                                setTotalBooks(data.totalNumBooks); // and here
                            });
                        }}
                        onCancel={() => setEditingBook(null)}
                    />
                )}

            <div className="table-responsive">
                <table className="table table-striped table-bordered align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Publisher</th>
                            <th>ISBN</th>
                            <th>Classification</th>
                            <th>Category</th>
                            <th>Pages</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((b) => (
                            <tr key={b.bookID}>
                                <td>{b.bookID}</td>
                                <td>{b.title}</td>
                                <td>{b.author}</td>
                                <td>{b.publisher}</td>
                                <td>{b.isbn}</td>
                                <td>{b.classification}</td>
                                <td>{b.category}</td>
                                <td>{b.pageCount}</td>
                                <td>${b.price.toFixed(2)}</td>
                                <td>
                                    <button className="btn btn-primary btn-sm me-2"
                                    onClick={() => setEditingBook(b)}>Edit</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.bookID)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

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
};

export default AdminBooksPage;