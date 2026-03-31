import { useEffect, useState } from "react";
import type { Book } from "../types/Books";
import { deleteBook, fetchBooks } from "../api/BooksAPI";
import Pagination from "../components/Pagination";
import 'bootstrap/dist/css/bootstrap.min.css';
import NewBookForm from "../components/NewBookForm";
import EditBookForm from "../components/EditBookForm";


const AdminBooksPage = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [pageSize, setPageSize] = useState<number>(5);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalBooks, setTotalBooks] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    


useEffect(() =>{
    const loadBooks = async () => {
        try {
            setLoading(true);
            const data = await fetchBooks(pageSize, pageNumber, []);
            console.log("Admin - API Response:", data);
            console.log("Response type:", typeof data);
            console.log("Response keys:", Object.keys(data));
            
            // Handle both array response and object with Books property
            const booksArray = Array.isArray(data) ? data : (data.Books || data.books || []);
            console.log("Books array:", booksArray);
            console.log("Is array?", Array.isArray(booksArray));
            setBooks(Array.isArray(booksArray) ? booksArray : []);
            
            const totalBooksCount = Array.isArray(data) ? data.length : (data.TotalBooks || data.totalBooks || 0);
            setTotalBooks(totalBooksCount);
            const count = totalBooksCount;
            setTotalPages(Math.ceil(count / pageSize));
        } catch (error) {
            setError((error as Error).message || "An error occurred while fetching books.");
        } finally {
            setLoading(false);
        }
    }
    loadBooks();
}, [pageSize, pageNumber]);

const handleDelete = async (bookID: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this book?");
    if (!confirmDelete) return;
    try {
        await deleteBook(bookID);
        setBooks(books.filter((book) => book.bookID !== bookID));
    } catch (error) {
        setError((error as Error).message || "An error occurred while deleting the book.");
    }
}

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    )
    if (error) return <p className="text-danger">Error: {error}</p>


    return (
        <div className="container mt-4">
            <h1 className="mb-4">Admin - Books</h1>
            <p className="text-muted">Total Books: {totalBooks}</p>
            
            <div className="table-responsive mb-4">

                {!showForm && (
                    <button className="btn btn-primary mb-3" onClick={() => setShowForm(true)}>Add New Book</button>
                )}

                {showForm && (
                    <NewBookForm 
                    onSuccess={() => {
                        setShowForm(false);
                        fetchBooks(pageSize, pageNumber, []).then(data => {
                            const booksArray = Array.isArray(data) ? data : (data.Books || data.books || []);
                            setBooks(booksArray);
                        });
                    }}
                    onCancel={() => {
                        setShowForm(false);
                    }}
        
                    />
                )}

                {editingBook && (
                    <EditBookForm 
                    book={editingBook}
                    onSuccess={() => {
                        setEditingBook(null);
                        fetchBooks(pageSize, pageNumber, []).then(data => {
                            const booksArray = Array.isArray(data) ? data : (data.Books || data.books || []);
                            setBooks(booksArray);
                        });
                    }}
                    onCancel={() => setEditingBook(null)}
                />
                )}

                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Publisher</th>
                            <th>ISBN</th>
                            <th>Classification</th>
                            <th>Category</th>
                            <th>Page Count</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book) => (
                            <tr key={book.bookID}>
                                <td>{book.bookID}</td>
                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.publisher}</td>
                                <td>{book.isbn}</td>
                                <td>{book.classification}</td>
                                <td><span className="badge bg-info">{book.category}</span></td>
                                <td>{book.pageCount}</td>
                                <td className="text-success fw-bold">${book.price.toFixed(2)}</td>
                                <td>
                                    <button className="btn btn-sm btn-primary me-2" onClick={() => setEditingBook(book)}>Edit</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.bookID)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <Pagination
                currentPage={pageNumber}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={setPageNumber}
                onPageSizeChange={(newSize) => {
                    setPageSize(newSize);
                    setPageNumber(1);
                }}
            />
        </div>
    )
};
export default AdminBooksPage;