import React from "react";
import { motion } from "framer-motion";

export default function BookModal({ book, onClose }) {
    const cover = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : "https://via.placeholder.com/200x300?text=No+Cover";

    return (
        <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        >
        <motion.div
            className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full relative"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
        >
            <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg"
            >
            ✕
            </button>
            <img
            src={cover}
            alt={book.title}
            className="w-full h-80 object-cover rounded mb-4"
            />
            <h2 className="text-xl font-bold mb-1">{book.title}</h2>
            <p className="text-sm text-gray-700 mb-1">
            Author: {book.author_name?.join(", ") || "Unknown"}
            </p>
            <p className="text-sm text-gray-500">
            First Published: {book.first_publish_year || "N/A"}
            </p>
        </motion.div>
        </motion.div>
    );
}

