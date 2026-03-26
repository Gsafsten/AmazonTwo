import { useEffect, useState } from "react";
import type { Book } from "../types/Books";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";

function BookList({ selectedCategories }: { selectedCategories: string[] }) {
    const [books, setBooks] = useState<Book[]>([]);
    const [pageSize, setPageSize] = useState<number>(5);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalBooks, setTotalBooks] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [sortBy, setSortBy] = useState<string>("title");
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBooks = async () => {
            // Bootstrap Spinner Feature #1 - Show loading spinner while fetching books
            setLoading(true);

            const categoryParams = selectedCategories.map(cat => `categories=${encodeURIComponent(cat)}`).join('&');

            // Ensure this port matches your backend terminal output
            const response = await fetch(`https://localhost:5000/Amazon/AllBooks?pageSize=${pageSize}&pageNumber=${pageNumber}&searchTerm=${searchTerm}&sortBy=${sortBy}${selectedCategories.length ? `&${categoryParams}` : ''}`);
            const data = await response.json();
            
            // Note: We use .Books and .TotalBooks to match your C# names exactly
            const booksArray = data.books || data.Books;
            console.log("Books array from API:", booksArray);
            if (booksArray && booksArray.length > 0) {
                console.log("First book object:", booksArray[0]);
            }
            setBooks(booksArray);
            setTotalBooks(data.totalBooks || data.TotalBooks);
            
            const count = data.totalBooks || data.TotalBooks;
            setTotalPages(Math.ceil(count / pageSize));
            setLoading(false);
        };
        fetchBooks();
    }, [searchTerm,pageSize, pageNumber, sortBy, selectedCategories]);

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
            )}

            <div className="d-flex align-items-center gap-2 mt-4">
                <button 
                    className="btn btn-secondary"
                    onClick={() => setPageNumber(pageNumber - 1)} 
                    disabled={pageNumber === 1}
                >
                    Previous
                </button>

                {[...Array(totalPages)].map((_, num) => (
                    <button 
                        key={num} 
                        className={`btn ${pageNumber === num + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setPageNumber(num + 1)} 
                        disabled={pageNumber === num + 1}
                    >
                        {num + 1}
                    </button>
                ))}

                <button 
                    className="btn btn-secondary"
                    onClick={() => setPageNumber(pageNumber + 1)} 
                    disabled={pageNumber === totalPages}
                >
                    Next
                </button>

                <div className="ms-auto">
                    <label className="me-2">Books per page:</label>
                    <select 
                        className="form-select d-inline-block w-auto"
                        value={pageSize} 
                        onChange={(e) => {
                            setPageSize(Number(e.target.value));
                            setPageNumber(1); // Reset to page 1 when resizing
                        }}
                    >
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                    </select>
                </div>
            </div>
        </div>
    );
}

export default BookList;