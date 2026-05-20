import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export interface HCP {
  id: number;
  name: string;
  specialty: string;
  institution: string;
  email: string;
  phone: string;
  territory: string;
  tier: string;
}

interface HCPState {
  hcps: HCP[];
  selectedHCP: HCP | null;
  loading: boolean;
  error: string | null;
}

const initialState: HCPState = {
  hcps: [],
  selectedHCP: null,
  loading: false,
  error: null,
};

export const fetchHCPs = createAsyncThunk('hcp/fetchHCPs', async () => {
  const response = await api.get('/hcps');
  return response.data;
});

export const fetchHCPById = createAsyncThunk('hcp/fetchHCPById', async (id: number) => {
  const response = await api.get(`/hcps/${id}`);
  return response.data;
});

const hcpSlice = createSlice({
  name: 'hcp',
  initialState,
  reducers: {
    setSelectedHCP: (state, action) => {
      state.selectedHCP = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHCPs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.loading = false;
        state.hcps = action.payload;
      })
      .addCase(fetchHCPs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch HCPs';
      })
      .addCase(fetchHCPById.fulfilled, (state, action) => {
        state.selectedHCP = action.payload;
      });
  },
});

export const { setSelectedHCP } = hcpSlice.actions;
export default hcpSlice.reducer;
