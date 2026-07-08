import BookCard from './BookCard'

function BookGrid({ books, onSelectBook }) {
  if (books.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
      {books.map((book) => (
        <BookCard key={book.key} book={book} onSelect={onSelectBook} />
      ))}
    </div>
  )
}

export default BookGrid