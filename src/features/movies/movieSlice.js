
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = '57aeed84';

// Fetch Movies from OMDb API
export const fetchMovies = createAsyncThunk(
    'movies/fetchMovies',
    async (movieName, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&apikey=${API_KEY}`
            );

            if (response.data.Response === 'False') {
                return rejectWithValue(response.data.Error);
            }

            return response.data.Search || [];

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.Error || error.message
            );
        }
    }
);

const movieSlice = createSlice({
    name: 'movies',

    initialState: {
        moviesList: [],
        watchlist: [],
        loading: false,
        error: null
    },

    reducers: {
        addToWatchlist: (state, action) => {
            const exists = state.watchlist.find(
                (movie) => movie.imdbID === action.payload.imdbID
            );

            if (!exists) {
                state.watchlist.push(action.payload);
            }
        },

        removeFromWatchlist: (state, action) => {
            state.watchlist = state.watchlist.filter(
                (movie) => movie.imdbID !== action.payload
            );
        },

        clearWatchlist: (state) => {
            state.watchlist = [];
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchMovies.fulfilled, (state, action) => {
                state.loading = false;
                state.moviesList = action.payload;
            })

            .addCase(fetchMovies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.moviesList = [];
            });
    }
});

export const {
    addToWatchlist,
    removeFromWatchlist,
    clearWatchlist
} = movieSlice.actions;

export default movieSlice.reducer;
