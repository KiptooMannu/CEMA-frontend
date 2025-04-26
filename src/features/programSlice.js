import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPrograms, createProgram, updateProgram, deleteProgram } from '../api/programs';

export const fetchPrograms = createAsyncThunk(
  'programs/fetchAll',
  async (search = '', { rejectWithValue }) => {
    try {
      const response = await getPrograms(search);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch programs');
    }
  }
);

export const addProgram = createAsyncThunk(
  'programs/add',
  async (programData, { rejectWithValue }) => {
    try {
      const response = await createProgram(programData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to create program');
    }
  }
);

export const updateProgramDetails = createAsyncThunk(
  'programs/update',
  async ({ id, programData }, { rejectWithValue }) => {
    try {
      const response = await updateProgram(id, programData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to update program');
    }
  }
);

export const removeProgram = createAsyncThunk(
  'programs/delete',
  async (id, { rejectWithValue }) => {
    try {
      await deleteProgram(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to delete program');
    }
  }
);

const programSlice = createSlice({
  name: 'programs',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrograms.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPrograms.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPrograms.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addProgram.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateProgramDetails.fulfilled, (state, action) => {
        const index = state.items.findIndex(program => program.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(removeProgram.fulfilled, (state, action) => {
        state.items = state.items.filter(program => program.id !== action.payload);
      });
  }
});

export default programSlice.reducer;