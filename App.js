import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getData() {
      const response = await fetch("/api/movies");
      const payload = await response.json();

      setMovies(payload);
    }

    getData();
  }, []);

  return (
    <div className="App">
      <h1>Movies List</h1>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <h3>{movie.title}</h3>

            <p>{movie.tagline}</p>

            <p>Rating: {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;