import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../services/api";

export const fetchMedicines = createAsyncThunk(
  "medicines/fetchMedicines",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/api/medicines");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to load medicines."
      );
    }
  }
);

export const searchMedicines = createAsyncThunk(
  "medicines/searchMedicines",
  async (keyword, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `/api/medicines/search/${encodeURIComponent(keyword)}`
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Medicine search failed."
      );
    }
  }
);

const initialState = {
  medicines: [],
  selectedMedicine: null,
  loading: false,
  error: null,
};

const medicineSlice = createSlice({
  name: "medicines",

  initialState,

  reducers: {
    setSelectedMedicine: (state, action) => {
      state.selectedMedicine = action.payload;
    },

    clearSelectedMedicine: (state) => {
      state.selectedMedicine = null;
    },

    clearMedicines: (state) => {
      state.medicines = [];
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch all medicines
      .addCase(fetchMedicines.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMedicines.fulfilled, (state, action) => {
        state.loading = false;
        state.medicines = action.payload;
      })

      .addCase(fetchMedicines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Search medicines
      .addCase(searchMedicines.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(searchMedicines.fulfilled, (state, action) => {
        state.loading = false;
        state.medicines = action.payload;
      })

      .addCase(searchMedicines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedMedicine,
  clearSelectedMedicine,
  clearMedicines,
} = medicineSlice.actions;

export default medicineSlice.reducer;