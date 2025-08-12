import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  isLoading: false,
  isError: false,
  footballMatches: [],
  favorites: [],
};

export const fetchMatches = createAsyncThunk(
  'football/fetchMatches',
  async () => {
    const res = await axios.get(
      'https://jsonmock.hackerrank.com/api/football_matches?page=2'
    );
    return res.data.data;
  }
);

const footballSlice = createSlice({
  name: 'football',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.find(m => m.match_id === action.payload.match_id)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        m => m.match_id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.isLoading = false;
        state.footballMatches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export const { addFavorite, removeFavorite } = footballSlice.actions;
export default footballSlice.reducer;
