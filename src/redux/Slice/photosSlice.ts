import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCarPhotosAPI, type CarPhoto } from "../../services/api";

interface PhotosState {
  byTitle: Record<string, CarPhoto>;
  status: "idle" | "loading" | "done" | "error";
}

const initialState: PhotosState = { byTitle: {}, status: "idle" };

export const fetchCarPhotos = createAsyncThunk(
  "photos/fetchCarPhotos",
  async (titles: string[]) => fetchCarPhotosAPI(titles)
);

const photosSlice = createSlice({
  name: "photos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCarPhotos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCarPhotos.fulfilled, (state, action) => {
        state.byTitle = action.payload;
        state.status = "done";
      })
      .addCase(fetchCarPhotos.rejected, (state) => {
        state.status = "error";
      });
  },
});

export default photosSlice.reducer;
