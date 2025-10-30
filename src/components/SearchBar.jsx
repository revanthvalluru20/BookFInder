import React from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { Loader } from './Loader';

const searchTypes = [
    { id: 'title', label: 'Title' },
    { id: 'author', label: 'Author' },
    { id: 'q', label: 'General' },
    ];

    export const SearchBar = ({
    query,
    setQuery,
    searchType,
    setSearchType,
    onSearch,
    isLoading,
    }) => {
    return (
        <form onSubmit={onSearch} className="w-full max-w-2xl">
        <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-slate-400" />
            </div>
            <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search by ${searchType}...`}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
            />
            </div>
            <div className="flex items-center justify-center gap-2">
            {searchTypes.map((type) => (
                <button
                key={type.id}
                type="button"
                onClick={() => setSearchType(type.id)}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                    searchType === type.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                }`}
                >
                {type.label}
                </button>
            ))}
            <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
                {isLoading ? <Loader size="sm" /> : <SearchIcon className="h-5 w-5" />}
            </button>
            </div>
        </div>
        </form>
    );
};
