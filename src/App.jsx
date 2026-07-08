import { useState, useEffect } from 'react'
import useDebounce from './hooks/useDebounce'
import SearchBar from './components/SearchBar'
import BookGrid from './components/BookGrid'
import BookDetail from './components/BookDetail'
import LoadingSpinner from './components/LoadingSpinner'
import ShowMoreButton from './components/ShowMoreButton'

const PAGE_SIZE = 20

function App() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [selectedBook, setSelectedBook] = useState(null)

  const debouncedQuery = useDebounce(query, 500)

  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setBooks([])
      setTotalResults(0)
      setPage(1)
      return
    }

    const fetchBooks = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(debouncedQuery)}&page=1&limit=${PAGE_SIZE}`
        )

        if (!response.ok) {
          throw new Error('Something went wrong fetching books.')
        }

        const data = await response.json()
        setBooks(data.docs)
        setTotalResults(data.numFound)
        setPage(1)
      } catch (err) {
        setError(err.message)
        setBooks([])
        setTotalResults(0)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [debouncedQuery])

  const handleShowMore = async () => {
    const nextPage = page + 1
    setLoadingMore(true)

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(debouncedQuery)}&page=${nextPage}&limit=${PAGE_SIZE}`
      )

      if (!response.ok) {
        throw new Error('Something went wrong fetching books.')
      }

      const data = await response.json()
      setBooks((prev) => [...prev, ...data.docs])
      setPage(nextPage)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingMore(false)
    }
  }

  const hasMore = books.length < totalResults

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Finder</h1>
        <p className="text-gray-500 mb-6">Search millions of books via Open Library</p>

        <SearchBar
          query={query}
          setQuery={setQuery}
          suggestions={books.slice(0, 5)}
          onSelectSuggestion={(book) => {
            setQuery(book.title)
            setSelectedBook(book)
          }}
        />

        <div className="mt-8">
          {loading && <LoadingSpinner />}
          {error && (
            <p className="text-red-500 text-center">{error}</p>
          )}
          {!loading && !error && debouncedQuery.trim() !== '' && books.length === 0 && (
            <p className="text-gray-400 text-center">No books found. Try a different search.</p>
          )}
          {!loading && !error && (
            <BookGrid books={books} onSelectBook={setSelectedBook} />
          )}
          {!loading && !error && hasMore && (
            <ShowMoreButton onClick={handleShowMore} loading={loadingMore} />
          )}
        </div>

        {selectedBook && (
          <BookDetail book={selectedBook} onClose={() => setSelectedBook(null)} />
        )}
      </div>
    </div>
  )
}

export default App
