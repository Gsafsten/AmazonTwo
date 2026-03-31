import { useEffect, useState } from "react";
import type { Book } from "../types/Books";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";
import { fetchBooks } from "../api/BooksAPI";
import Pagination from "./Pagination";

function BookList({ selectedCategories }: { selectedCategories: string[] }) {
    const [books, setBooks] = useState<Book[]>([]);
    const [pageSize, setPageSize] = useState<number>(5);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalBooks, setTotalBooks] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [sortBy, setSortBy] = useState<string>("title");
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    

    useEffect(() => {
        const loadBooks = async () => {
            // Bootstrap Spinner Feature #1 - Show loading spinner while fetching books
            
            try {
                setLoading(true);
                const data = await fetchBooks(pageSize, pageNumber, selectedCategories, searchTerm, sortBy);
            


            
            
            // Note: We use .Books and .TotalBooks to match your C# names exactly
            console.log("Full API response:", data);
            console.log("Response type:", typeof data);
            console.log("Response keys:", Object.keys(data));
            
            // Handle both array response and object with Books property
            let booksArray = Array.isArray(data) ? data : (data.Books || data.books || []);
            console.log("Books array from API:", booksArray);
            if (booksArray && booksArray.length > 0) {
                console.log("First book object:", booksArray[0]);
            }
            setBooks(booksArray);
            
            let totalBooks = Array.isArray(data) ? data.length : (data.TotalBooks || data.totalBooks || 0);
            setTotalBooks(totalBooks);
            
            const count = totalBooks;
            setTotalPages(Math.ceil(count / pageSize));
            setLoading(false);
            } catch (error) {
                setError((error as Error).message || "An error occurred while fetching books.");
            } finally {
                setLoading(false);
            }
        };
        loadBooks();
    }, [searchTerm,pageSize, pageNumber, sortBy, selectedCategories]);

    if (error) return <p className="text-danger">Error: {error}</p>

    return (
        <div className="container mt-4">
            
            <p className="text-muted">Showing {books.length} of {totalBooks} books</p>
            <br />

            <div className="mb-4">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search for a book title..." 
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setPageNumber(1); // Always go back to page 1 when searching
                    }}
                />
            </div>

            <div className="mb-3">
                <label className="me-2">Sort By:</label>
                <select 
                    className="form-select d-inline-block w-auto"
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="title">Title (A-Z)</option>
                    <option value="title_desc">Title (Z-A)</option>
                </select>
            </div>

            {/* Bootstrap Spinner - Shows loading indicator while fetching books */}
            {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                <div className="row">
                    {books.map((b) => (
                    <div className="col-md-4 mb-4" key={b.bookID}>
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title text-primary">{b.title}</h5>
                                <ul className="list-unstyled">
                                    <li><strong>Author:</strong> {b.author}</li>
                                    <li><strong>Publisher:</strong> {b.publisher}</li>
                                    <li><strong>ISBN:</strong> {b.isbn}</li>
                                    <li><strong>Classification:</strong> {b.classification}</li>
                                    <li><strong>Category:</strong> {b.category}</li>
                                    <li><strong>Page Count:</strong> {b.pageCount}</li>
                                    <li className="mt-2 text-success h5"><strong>Price:</strong> ${b.price?.toFixed(2)}</li>
                                </ul>
                                <button className="btn btn-primary" onClick={() => navigate(`/purchase/${b.title}/${b.bookID}`)}>
                                    Purchase
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
                <Pagination 
                    currentPage={pageNumber} 
                    totalPages={totalPages} 
                    pageSize={pageSize} 
                    onPageChange={setPageNumber} 
                    onPageSizeChange={newSize => {setPageSize(newSize); setPageNumber(1);}}
                />
                </>
            )}

            
        </div>
    );
}

export default BookList;