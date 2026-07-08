import { useState, useEffect } from 'react'

function BookDetail({ book, onClose }) {
  const [description, setDescription] = useState(null)
  const [loadingDescription, setLoadingDescription] = useState(false)

  useEffect(() => {
    const fetchDescription = async () => {
      setLoadingDescription(true)
      try {
        const response = await fetch(`https://openlibrary.org${book.key}.json`)
        const data = await response.json()

        if (typeof data.description === 'string') {
          setDescription(data.description)
        } else if (data.description?.value) {
          setDescription(data.description.value)
        } else {
          setDescription('No description available.')
        }
      } catch {
        setDescription('Could not load description.')
      } finally {
        setLoadingDescription(false)
      }
    }

    fetchDescription()
  }, [book.key])

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex gap-6 flex-col sm:flex-row">
          <div className="bg-gray-100 rounded-lg w-full sm:w-40 h-56 flex-shrink-0 flex items-center justify-center overflow-hidden">
            {coverUrl ? (
              <img src={coverUrl} alt={`Cover of ${book.title}`} className="h-full w-full object-cover" />
            ) : (
              <span className="text-gray-400 text-sm">No cover</span>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">{book.title}</h2>
            <p className="text-gray-500 mt-1">
              {book.author_name ? book.author_name.join(', ') : 'Unknown author'}
            </p>
            {book.first_publish_year && (
              <p className="text-sm text-gray-400 mt-1">First published {book.first_publish_year}</p>
            )}

            <div className="mt-4">
              {loadingDescription ? (
                <p className="text-sm text-gray-400">Loading description...</p>
              ) : (
                <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetail