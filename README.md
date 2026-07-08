# Book Finder

A fast, responsive book search app that lets you explore millions of titles from the [Open Library](https://openlibrary.org/) catalog. Search by title or author, browse results in a clean grid, and dive into full book details — all without an API key or backend.

## Features

- **Live search with debouncing** — results update as you type, with a 500ms debounce to avoid firing a request on every keystroke.
- **Autocomplete suggestions** — a dropdown of top matches appears while typing, letting you jump straight to a book.
- **Infinite results via pagination** — a "Show more" button loads additional pages of results on demand.
- **Book detail view** — click any result to open a modal with the cover, author(s), first publish year, and a fetched description.
- **Graceful empty/error/loading states** — spinners, "no results" messaging, and error handling for failed requests.
- **Responsive grid layout** — adapts from 2 to 4 columns depending on viewport size.

## Tech Stack

- **[React 19](https://react.dev/)** — component-based UI, built with function components and hooks (`useState`, `useEffect`, and a custom `useDebounce` hook)
- **[Vite](https://vite.dev/)** — dev server and build tooling with HMR
- **[Tailwind CSS 4](https://tailwindcss.com/)** — utility-first styling via the official `@tailwindcss/vite` plugin
- **[Open Library API](https://openlibrary.org/developers/api)** — search and book/work data, consumed directly with the Fetch API (no backend required)
- **ESLint** — code linting with React Hooks and React Refresh plugins

## Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx       # Input field + autocomplete suggestions dropdown
│   ├── BookGrid.jsx        # Responsive grid of search results
│   ├── BookCard.jsx        # Individual book cover/title/author card
│   ├── BookDetail.jsx      # Modal with full book info and description
│   ├── ShowMoreButton.jsx  # Pagination control
│   └── LoadingSpinner.jsx  # Loading indicator
├── hooks/
│   └── useDebounce.js      # Generic debounce hook for the search input
└── App.jsx                 # App state, data fetching, and layout
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## How It Works

Typing in the search bar updates local state immediately (for a responsive UI) while a debounced copy of the query drives the actual API call, preventing excessive requests. Results are fetched from `openlibrary.org/search.json`, and clicking a book fetches its full record (`/works/{id}.json`) for an extended description shown in the detail modal. Book covers are loaded directly from Open Library's cover CDN based on each book's cover ID.
