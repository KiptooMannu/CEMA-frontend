import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getClients, createClient, getClientProfile, updateClient} from '../api/clients';

export const fetchClients = createAsyncThunk(
  'clients/fetchAll',
  async (search = '', { rejectWithValue }) => {
    try {
      const response = await getClients(search);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch clients');
    }
  }
);

export const addClient = createAsyncThunk(
  'clients/add',
  async (clientData, { rejectWithValue }) => {
    try {
      const response = await createClient(clientData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to create client');
    }
  }
);

export const fetchClientProfile = createAsyncThunk(
  'clients/fetchProfile',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getClientProfile(id);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch client profile');
    }
  }
);

export const updateClientProfile = createAsyncThunk(
  'clients/update',
  async ({ id, clientData }, { rejectWithValue }) => {
    try {
      const response = await updateClient(id, clientData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to update client');
    }
  }
);

const clientSlice = createSlice({
  name: 'clients',
  initialState: {
    items: [],
    currentProfile: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearCurrentProfile: (state) => {
      state.currentProfile = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addClient.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(fetchClientProfile.fulfilled, (state, action) => {
        state.currentProfile = action.payload;
      })
      .addCase(updateClientProfile.fulfilled, (state, action) => {
        const index = state.items.findIndex(client => client.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.currentProfile = action.payload;
      });
  }
});

export const { clearCurrentProfile } = clientSlice.actions;
export default clientSlice.reducer;