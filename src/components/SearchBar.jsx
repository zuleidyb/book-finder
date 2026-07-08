import { useState } from 'react'

function SearchBar({ query, setQuery, suggestions, onSelectSuggestion }) {
  const [isFocused, setIsFocused] = useState(false)

  const showDropdown = isFocused && query.trim() !== '' && suggestions.length > 0

  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 150)}
        placeholder="Search for a book title, author... e.g. Harry Potter"
        className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-10 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={() => setQuery('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" clipRule="evenodd" />
          </svg>
        </button>
      )}

      {showDropdown && (
        <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-xl mt-1 shadow-md overflow-hidden">
          {suggestions.map((book) => (
            <li key={book.key}>
              <button
                onMouseDown={() => onSelectSuggestion(book)}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 flex flex-col"
              >
                <span className="text-sm font-medium text-gray-800 line-clamp-1">
                  {book.title}
                </span>
                <span className="text-xs text-gray-400">
                  {book.author_name ? book.author_name.join(', ') : 'Unknown author'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SearchBar