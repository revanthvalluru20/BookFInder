import React from 'react';
import { BookIcon } from './icons/BookIcon';

const MemoizedBookIcon = React.memo(BookIcon);

export const BookCard = ({ book }) => {
    const coverUrl = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null;

    return (
        <div className="group flex flex-col h-full bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out overflow-hidden">
        <div className="relative pt-[140%] bg-slate-100 flex items-center justify-center">
            {coverUrl ? (
            <img
                src={coverUrl}
                alt={`Cover for ${book.title}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            ) : (
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                <MemoizedBookIcon className="w-12 h-12" />
            </div>
            )}
        </div>
        <div className="p-3 flex flex-col flex-grow">
            <h3 className="text-sm font-bold text-slate-800 leading-snug line-clamp-2 flex-grow">
            {book.title}
            </h3>
            {book.author_name && (
            <p className="text-xs text-slate-500 mt-1 truncate">
                {book.author_name[0]}
            </p>
            )}
            {book.first_publish_year && (
            <p className="text-xs text-slate-400 mt-1">
                {book.first_publish_year}
            </p>
            )}
        </div>
        </div>
    );
};
