import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getEnrollments, createEnrollment, updateEnrollment } from '../api/enrollments';

export const fetchEnrollments = createAsyncThunk(
  'enrollments/fetchAll',
  async (clientId, { rejectWithValue }) => {
    try {
      const response = await getEnrollments(clientId);
      return { clientId, data: response.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch enrollments');
    }
  }
);

export const addEnrollment = createAsyncThunk(
  'enrollments/add',
  async (enrollmentData, { rejectWithValue }) => {
    try {
      const response = await createEnrollment(enrollmentData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to create enrollment');
    }
  }
);

export const updateEnrollmentStatus = createAsyncThunk(
  'enrollments/update',
  async ({ id, updateData }, { rejectWithValue }) => {
    try {
      const response = await updateEnrollment(id, updateData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to update enrollment');
    }
  }
);

const enrollmentSlice = createSlice({
  name: 'enrollments',
  initialState: {
    items: [],
    byClientId: {},
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnrollments.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchEnrollments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.byClientId[action.payload.clientId] = action.payload.data;
      })
      .addCase(fetchEnrollments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addEnrollment.fulfilled, (state, action) => {
        const clientId = action.payload.clientId;
        if (!state.byClientId[clientId]) {
          state.byClientId[clientId] = [];
        }
        state.byClientId[clientId].push(action.payload);
      })
      .addCase(updateEnrollmentStatus.fulfilled, (state, action) => {
        const clientId = action.payload.clientId;
        if (state.byClientId[clientId]) {
          const index = state.byClientId[clientId].findIndex(
            e => e.id === action.payload.id
          );
          if (index !== -1) {
            state.byClientId[clientId][index] = action.payload;
          }
        }
      });
  }
});

export default enrollmentSlice.reducer;