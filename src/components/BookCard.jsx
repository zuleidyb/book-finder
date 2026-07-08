function BookCard({ book, onSelect }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null

  return (
    <button
      onClick={() => onSelect(book)}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition text-left flex flex-col"
    >
      <div className="bg-gray-100 h-56 flex items-center justify-center">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm">No cover available</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 line-clamp-2">{book.title}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {book.author_name ? book.author_name.join(', ') : 'Unknown author'}
        </p>
        {book.first_publish_year && (
          <p className="text-xs text-gray-400 mt-1">{book.first_publish_year}</p>
        )}
      </div>
    </button>
  )
}

export default BookCard