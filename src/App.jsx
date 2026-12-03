
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Watchlist from './pages/Watchlist';

function App() {

    return (
        <div>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/watchlist" element={<Watchlist />} />

            </Routes>

        </div>
    );
}

export default App;
