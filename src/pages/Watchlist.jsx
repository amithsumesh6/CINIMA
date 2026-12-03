
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    removeFromWatchlist,
    clearWatchlist
} from '../features/movies/movieSlice';

function Watchlist() {

    const [search, setSearch] = useState('');

    const dispatch = useDispatch();

    const watchlist = useSelector(
        (state) => state.movies.watchlist
    );

    const filteredMovies = watchlist.filter((movie) =>
        movie.Title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="watchlist-container">

            <h1>My Watchlist ❤️</h1>

            <input
                type="text"
                placeholder="Search saved movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <button
                onClick={() => dispatch(clearWatchlist())}
            >
                Clear All
            </button>

            <div className="movie-container">

                {filteredMovies.map((movie) => (

                    <div className="movie-card" key={movie.imdbID}>

                        <img
                            src={
                                movie.Poster !== 'N/A'
                                    ? movie.Poster
                                    : 'https://placehold.co/300x450?text=No+Poster'
                            }
                            alt={movie.Title}
                        />

                        <div className="movie-info">

                            <h3>{movie.Title}</h3>

                            <p>Year: {movie.Year}</p>

                            <button
                                onClick={() =>
                                    dispatch(removeFromWatchlist(movie.imdbID))
                                }
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {watchlist.length === 0 && (
                <h3>Your watchlist is empty!</h3>
            )}

            {watchlist.length > 0 && filteredMovies.length === 0 && (
                <h3>No movies found!</h3>
            )}

        </div>
    );
}

export default Watchlist;
