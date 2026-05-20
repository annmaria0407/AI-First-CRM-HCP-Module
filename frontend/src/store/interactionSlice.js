import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import client from '../api/client';

export const fetchInteractions = createAsyncThunk('interaction/fetchInteractions', async () => {
  const response = await client.get('/api/interactions');
  return response.data;
});

export const logInteraction = createAsyncThunk('interaction/logInteraction', async (data) => {
  const response = await client.post('/api/interactions', data);
  return response.data;
});

const interactionSlice = createSlice({
  name: 'interaction',
  initialState: {
    history: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false;
        state.history = action.payload;
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.history.unshift(action.payload);
      });
  },
});

export default interactionSlice.reducer;
