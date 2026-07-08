function ShowMoreButton({ onClick, loading }) {
  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={onClick}
        disabled={loading}
        className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
      >
        {loading ? 'Loading...' : 'Show more'}
      </button>
    </div>
  )
}

export default ShowMoreButton
