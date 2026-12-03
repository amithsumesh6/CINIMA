
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchMovies } from '../features/movies/movieSlice';
import MovieCard from '../components/MovieCard';

function Home() {

    const [search, setSearch] = useState('');

    const dispatch = useDispatch();

    const { moviesList, loading, error } = useSelector(
        (state) => state.movies
    );

    const handleSearch = () => {
        if (search.trim()) {
            dispatch(fetchMovies(search));
        }
    };

    return (
        <div className="home-container">

            <h1>Search Movies 🎬</h1>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Enter movie name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={handleSearch}>
                    Search
                </button>

            </div>

            {loading && <h3>Loading movies...</h3>}

            {error && <h3>{error}</h3>}

            <div className="movie-container">

                {moviesList.map((movie) => (
                    <MovieCard
                        key={movie.imdbID}
                        movie={movie}
                    />
                ))}

            </div>

        </div>
    );
}

export default Home;
