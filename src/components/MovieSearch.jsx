
import React, { useState } from "react";
import './MovieSearch.css'

function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    if (!searchTerm.trim()) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
      return;
    }

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${searchTerm}&apikey=99eb9fd1`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError("Invalid movie name. Please try again.");
      }
    } catch (err) {
      setMovies([]);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div>
      <h1>Movie Search</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button onClick={searchMovies}>Search</button>

      {error && <p className="error">{error}</p>}

      <div className="movie-list">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/200x300?text=No+Poster"
              }
              alt={movie.Title}
              width="150"
            />

            <h3>{movie.Title}</h3>
            <p>Year: {movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSearch;
