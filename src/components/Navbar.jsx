
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {

    const watchlist = useSelector(
        (state) => state.movies.watchlist
    );

    return (
        <nav className="navbar">
            <h2>🎬 Movie Watchlist</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>

                <Link to="/watchlist">
                    Watchlist ({watchlist.length})
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
