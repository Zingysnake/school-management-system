import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTeachers = createAsyncThunk(
  "teachers/fetchTeachers",
  async () => {
    const res = await fetch("http://localhost:8000/teachers");
    const data = await res.json();
    return data;
  },
);

export const addTeacher = createAsyncThunk(
  "teachers/addTeacher",
  async (teacherData) => {
    const res = await fetch("http://localhost:8000/teachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(teacherData),
    });
    const data = await res.json();
    return data;
  },
);

export const deleteTeacher = createAsyncThunk(
  "teachers/deleteTeacher",
  async (teacherId) => {
    await fetch(`http://localhost:8000/teachers/${teacherId}`, {
      method: "DELETE",
    });
    return teacherId;
  },
);

export const editTeacher = createAsyncThunk(
  "teachers/editTeacher",
  async (teacherData) => {
    const res = await fetch(`http://localhost:8000/teachers/${teacherData.id}`, {
      method: "PATCH", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(teacherData),
    });
    const data = await res.json();
    return data;
  }
);

const teachersSlice = createSlice({
  name: "teachers",
  initialState: {
    teachers: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.teachers = action.payload;
      })
      .addCase(deleteTeacher.fulfilled, (state, action) => {
        state.teachers = state.teachers.filter(
          (teacher) => teacher.id !== action.payload,
        );
      });
  },
});

export default teachersSlice.reducer;
