
import { useDispatch } from 'react-redux';
import { addToWatchlist } from '../features/movies/movieSlice';

function MovieCard({ movie }) {

    const dispatch = useDispatch();

    return (
        <div className="movie-card">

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

                <p>Type: {movie.Type}</p>

                <button
                    onClick={() => dispatch(addToWatchlist(movie))}
                >
                    Add to Watchlist
                </button>

            </div>

        </div>
    );
}

export default MovieCard;
