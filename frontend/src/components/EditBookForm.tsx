import { useState } from "react";
import type { Book } from "../types/Book";
import { updateBook } from "../api/BooksAPI";

interface EditBookFormProps {
    book: Book;
    onSuccess: () => void;
    onCancel: () => void;
}

const EditBookForm = ({book, onSuccess, onCancel}: EditBookFormProps) => {
    const [formData, setFormData] = useState<Book>({...book});

    //Updates data given by user
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            // Convert number fields, keep everything else as string
            [name]: name === 'pageCount' || name === 'price' ? Number(value) : value
        });
    };

    //Actually processes the data submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); //Don't refresh the page
        await updateBook(formData.bookID, formData);
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Edit Book</h2>
            <label>Title: <input type="text" name="title" value={formData.title} onChange={handleChange}/></label>
            <label>Author: <input type="text" name="author" value={formData.author} onChange={handleChange}/></label>
            <label>Publisher: <input type="text" name="publisher" value={formData.publisher} onChange={handleChange}/></label>
            <label>ISBN: <input type="text" name="isbn" value={formData.isbn} onChange={handleChange}/></label>
            <label>Classification: <input type="text" name="classification" value={formData.classification} onChange={handleChange}/></label>
            <label>Category: <input type="text" name="category" value={formData.category} onChange={handleChange}/></label>
            <label>Page Count: <input type="number" name="pageCount" value={formData.pageCount} onChange={handleChange}/></label>
            <label>Price: <input type="number" name="price" value={formData.price} onChange={handleChange}/></label>
            <button type="submit">Update Book</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    );
};


export default EditBookForm;