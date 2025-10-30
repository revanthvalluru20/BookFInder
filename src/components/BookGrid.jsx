import React from 'react';
import { BookCard } from './BookCard';

export const BookGrid = ({ books }) => {
    if (books.length === 0) {
        return null;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {books.map((book) => (
            <BookCard key={`${book.key}-${book.cover_i}`} book={book} />
        ))}
        </div>
    );
};
