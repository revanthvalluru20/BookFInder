import React, { useState, useCallback } from "react";
import { searchBooks } from "./services/openLibrary";
import { SearchBar } from "./components/SearchBar";
import { BookGrid } from "./components/BookGrid";
import { Loader } from "./components/Loader";

const App = () => {
  const [query, setQuery] = useState("The Lord of the Rings");
  const [searchType, setSearchType] = useState("title");
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = useCallback(
    async (newPage = 1) => {
      if (!query.trim()) {
        setError("Please enter a search term.");
        setBooks([]);
        setSearched(true);
        return;
      }

      setIsLoading(true);
      setError(null);
      if (newPage === 1) setBooks([]);

      try {
        const result = await searchBooks(query, searchType, newPage);
        if (newPage === 1) {
          setBooks(result.docs);
        } else {
          setBooks((prevBooks) => [...prevBooks, ...result.docs]);
        }
        setPage(newPage);
        setHasMore(result.docs.length > 0 && newPage * 100 < result.numFound);
      } catch (err) {
        setError(err.message || "An unknown error occurred");
        setBooks([]);
      } finally {
        setIsLoading(false);
        setSearched(true);
      }
    },
    [query, searchType]
  );

  const onSearchSubmit = (e) => {
    e.preventDefault();
    handleSearch(1);
  };

  const onLoadMore = () => {
    if (hasMore && !isLoading) handleSearch(page + 1);
  };

  const WelcomeMessage = () => (
    <div className="text-center p-8 mt-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Welcome to Book Finder
      </h2>
      <p className="text-gray-500 max-w-xl mx-auto">
        Your personal gateway to the world of literature. Search for books by
        title, author, or a general query to start your journey.
      </p>
    </div>
  );

  const NoResultsMessage = () => (
    <div className="text-center p-8 mt-16">
      <svg
        className="mx-auto h-12 w-12 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z"
        />
      </svg>
      <h3 className="mt-2 text-xl font-semibold text-gray-800">
        No books found
      </h3>
      <p className="mt-1 text-gray-500">
        We couldn't find any books matching your search. Please try a different
        query.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen min-w-screen bg-white text-gray-800 font-sans flex flex-col">
      {/* ✅ Sticky Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-indigo-800"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 0114.5 16c1.255 0 2.443-.29 3.5-.804v-10A7.968 7.968 0 0014.5 4z" />
              </svg>
              <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
                Book Finder
              </h1>
            </div>

            {/* 🔍 Search Bar */}
            <SearchBar
              query={query}
              setQuery={setQuery}
              searchType={searchType}
              setSearchType={setSearchType}
              onSearch={onSearchSubmit}
              isLoading={isLoading}
            />
          </div>
        </div>
      </header>

      {/* ✅ Main content fills remaining screen space */}
      <main className="flex-grow max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col">
        {error && (
          <p className="text-center text-red-500 bg-red-100 p-4 rounded-md">
            {error}
          </p>
        )}

        {!searched && <WelcomeMessage />}

        {searched && !isLoading && books.length === 0 && !error && (
          <NoResultsMessage />
        )}

        <BookGrid books={books} />

        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <Loader />
          </div>
        )}

        {hasMore && !isLoading && (
          <div className="text-center mt-8 mb-12">
            <button
              onClick={onLoadMore}
              className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </main>

      {/* ✅ Optional footer to make bottom padding balanced */}
      <footer className="bg-white border-t text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Book Finder. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
