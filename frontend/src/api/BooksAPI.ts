import type { Book } from "../types/Books";

interface FetchBooksResponse {
  Books?: Book[];
  books?: Book[];
  TotalBooks?: number;
  totalBooks?: number;
}

const API_BASE_URL = "https://amazontwo-safsten-v3-brfycahrdtgrh6e2.australiaeast-01.azurewebsites.net/Amazon";

export const fetchBooks = async ( 
    pageSize: number,
    pageNumber: number,
    selectedCategories: string[],
    searchTerm: string = "",
    sortBy: string = "title"
): Promise<FetchBooksResponse> => {
    try {
    const categoryParams = selectedCategories.map(cat => `categories=${encodeURIComponent(cat)}`).join('&');

            // Ensure this port matches your backend terminal output
            const response = await fetch(`${API_BASE_URL}/AllBooks?pageSize=${pageSize}&pageNumber=${pageNumber}&searchTerm=${searchTerm}&sortBy=${sortBy}${selectedCategories.length ? `&${categoryParams}` : ''}`);
            
    if (!response.ok) {
        throw new Error('Failed to fetch books');
    }

            return await response.json();
    } catch (error) {
        console.error("Error fetching books:", error);
        throw error;
    }
};

export const addBook =async (newBook: Book): Promise<Book> => {
    try{
        const response = await fetch(`${API_BASE_URL}/Add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newBook)
        });

        if (!response.ok) {
            throw new Error('Failed to add book');
        }

        return await response.json();
    } catch (error) {
        console.error("Error adding book:", error);
        throw error;
    }
}

export const updateBook = async (bookID: number, updatedBook: Book): Promise<Book> => {
    try {
        const response = await fetch(`${API_BASE_URL}/Update/${bookID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedBook)
        });
        return await response.json();
    } catch (error) {
        console.error("Error updating book:", error);
        throw error;
    }
}

export const deleteBook = async (bookID: number): Promise<void> => {
    try {
        const response = await fetch(`${API_BASE_URL}/Delete/${bookID}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Failed to delete book');
        }
    } catch (error) {
        console.error("Error deleting book:", error);
        throw error;
    }
}


