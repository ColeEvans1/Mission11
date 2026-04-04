import type { Book } from "../types/Book";

interface FetchBooksResponse {
    books: Book[];
    totalNumBooks: number;
}

// Base URL for all Book API endpoints
const API_URL = 'https://mission13-cole-g5dweea5cafmcuc2.francecentral-01.azurewebsites.net/Book'

export const fetchBooks = async (
    pageNum: number,
    pageSize: number,
    selectedCategories: string[],
    sortOrder?: string
): Promise<FetchBooksResponse> => {
    try {
        // Build query string for category filtering — each category needs its own param
        const categoryParams = selectedCategories
            .map((cat) => `bookCategories=${encodeURIComponent(cat)}`)
            .join('&');

        const response = await fetch(
            `${API_URL}/AllBooks?pageNum=${pageNum}&pageSize=${pageSize}&sortOrder=${sortOrder ?? "asc"}${selectedCategories.length ? `&${categoryParams}` : ''}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch books');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching books:', error);
        throw error;
    }
};


export const addBook = async (newBook: Book): Promise<Book> => {
    try{
        const response = await fetch(`${API_URL}/AddBook`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // Send new book as JSON in request body
            body: JSON.stringify(newBook)
        });

        if (!response.ok) {
            throw new Error('Failed to add book');
        }

        return await response.json();
    } catch (error) {
        console.error('Error adding book', error);
        throw error;
    }
};

export const updateBook = async (bookID: number, updatedBook: Book) : Promise<Book> => {
    try{
        // Include bookID in the URL so the backend knows which record to update
        const response = await fetch(`${API_URL}/UpdateBook/${bookID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedBook)
        });

        if (!response.ok) {
            throw new Error('Failed to update book');
        }

        return await response.json();

    } catch (error) {
        console.error('Error updating book:', error);
        throw error;
    }
}

export const deleteBook = async (bookID: number): Promise<void> => {
    try{
        const response = await fetch(`${API_URL}/DeleteBook/${bookID}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Failed to delete book');
        }
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};

