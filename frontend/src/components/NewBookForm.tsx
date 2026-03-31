import { useState } from "react";
import type { Book } from "../types/Books";
import { addBook } from "../api/BooksAPI";
import 'bootstrap/dist/css/bootstrap.min.css';

interface NewBookFormProps {
    onSuccess: () => void; // Callback to refresh book list after adding a new book
    onCancel: () => void; // Callback to close the form without adding a book
};

const NewBookForm = ({ onSuccess, onCancel }: NewBookFormProps) => {
    const [newBook, setNewBook] = useState<Book>({
        bookID: 0,
        title: "",
        author: "",
        publisher: "",
        isbn: "",
        classification: "",
        category: "",
        pageCount: 0,
        price: 0.0,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    // Convert to number for number inputs, keep as string for text inputs
    const finalValue = type === 'number' ? Number(value) : value;
    setNewBook({...newBook, [name]: finalValue});
};

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
        await addBook(newBook);
        console.log("Book added successfully");
        onSuccess();
    } catch (err) {
        const errorMsg = (err as Error).message || "Failed to add book";
        console.error("Add book error:", errorMsg);
        setError(errorMsg);
    } finally {
        setIsSubmitting(false);
    }
};

return(
    <form onSubmit={handleSubmit}>
        <h2>Add New Book</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <label>Book Name: <input type="text" name="title" value={newBook.title} onChange={handleChange} required /></label>
        <label>Author: <input type="text" name="author" value={newBook.author} onChange={handleChange} required /></label>
        <label>Publisher: <input type="text" name="publisher" value={newBook.publisher} onChange={handleChange} required /></label>
        <label>ISBN: <input type="text" name="isbn" value={newBook.isbn} onChange={handleChange} required /></label>
        <label>Classification: <input type="text" name="classification" value={newBook.classification} onChange={handleChange} required /></label>
        <label>Category: <input type="text" name="category" value={newBook.category} onChange={handleChange} required /></label>
        <label>Page Count: <input type="number" name="pageCount" value={newBook.pageCount} onChange={handleChange} required /></label>
        <label>Price: <input type="number" name="price" value={newBook.price} onChange={handleChange} step="0.01" required /></label>
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Adding..." : "Add Book"}</button>
        <button type="button" onClick={onCancel} disabled={isSubmitting}>Cancel</button>
    </form>
);
}

export default NewBookForm;