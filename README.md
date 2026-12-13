# 🎬 Movie Watchlist

A responsive React web application for browsing movies, filtering by genre, and managing a personal watchlist. Built with React functional components, Hooks (`useState`, `useEffect`), Axios, and plain CSS.

## Features

- **Movie Catalog (`MovieCard`)**: Displays each movie's title, genre badge, release year, and rating out of 10.
- **Add to Watchlist & Duplicate Prevention**: Clicking **Add to Watchlist** adds the movie immutably to the watchlist and disables the button as **Added** so duplicates cannot be added.
- **Personal Watchlist (`Watchlist`)**: Shows the live movie count (e.g., `My Watchlist (3)`), lists each added movie, and lets you remove items with **Remove**, which re-enables the movie's **Add to Watchlist** button in the main grid.
- **Loading Spinner & Error Handling**: Fetches `public/movies.json` on mount using Axios inside `useEffect` with a ~1-second artificial delay so the CSS-only loading spinner (`Loading movies...`) is visible. Displays a friendly error message if fetching fails.
- **Dynamic Genre Filter & Empty State**: Generates genre filter buttons dynamically from the movie data (`All`, `Action`, `Comedy`, `Drama`, `Sci-Fi`, `Horror`, `Romance`) and shows a centered **No movies found** message when a filter has no matches.
  - **How to trigger "No movies found"**: Click the **Documentary** filter button in the genre bar (included as a demo genre with zero matching movies in `public/movies.json`).

## Tech Stack

- **React 19** (functional components + hooks)
- **Vite** (build tool & dev server)
- **Axios** (HTTP client for fetching `/movies.json`)
- **Plain CSS** (`src/index.css` and `src/App.css`, CSS Grid & Flexbox)

## How to Run

1. Navigate to the project folder:
   ```bash
   cd movie-watchlist
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

## Screenshots

- **Main Movie Grid & Genre Filter**: _[Add screenshot here]_
- **Loading Spinner State**: _[Add screenshot here]_
- **Watchlist Sidebar & Mobile View**: _[Add screenshot here]_
- **"No movies found" Empty Filter State**: _[Add screenshot here]_
