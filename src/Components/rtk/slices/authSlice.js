import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData) => {
    const res = await fetch("http://localhost:8000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    return data;
  },
);
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials) => {
    const res = await fetch(
      `http://localhost:8000/users?email=${credentials.email}&password=${credentials.password}`,
    );
    const data = await res.json();

    if (data.length > 0) {
      return data[0]; //3shan el backend byrg3 array 7ata lw 7aga wa7da, fa benakhod awl element feh
    } else {
      throw new Error("Invalid email or password");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: null,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.currentUser = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(loginUser.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        state.error = null;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.currentUser = null;
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
