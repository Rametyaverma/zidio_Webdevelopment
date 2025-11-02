import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/uploads";

// 🔹 Fetch uploads for logged-in user
export const fetchUploads = createAsyncThunk(
  "uploads/fetchUploads",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { error: "Failed to fetch uploads" }
      );
    }
  }
);

// 🔹 Upload or update a file/chart metadata
export const uploadFile = createAsyncThunk(
  "uploads/uploadFile",
  async (fileData, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      let res;

      // fileData is already FormData
      res = await axios.post(API_URL, fileData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { error: "File upload failed" }
      );
    }
  }
);

const uploadSlice = createSlice({
  name: "uploads",
  initialState: {
    items: [],
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearUploadStatus: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch uploads
      .addCase(fetchUploads.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUploads.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        state.error = null;
      })
      .addCase(fetchUploads.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.error || action.error?.message || "Error fetching uploads";
      })

      // Upload file
      .addCase(uploadFile.pending, (state) => {
        state.loading = true;
        state.success = null;
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [action.payload, ...state.items];
        state.success = "File uploaded successfully!";
        state.error = null;
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.error || action.error?.message || "File upload failed";
      });
  },
});

export const { clearUploadStatus } = uploadSlice.actions;
export default uploadSlice.reducer;
