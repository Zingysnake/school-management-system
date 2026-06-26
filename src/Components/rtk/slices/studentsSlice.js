import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const res = await fetch("http://localhost:8000/students");
    const data = await res.json();
    return data;
  },
);

export const addStudent = createAsyncThunk(
  "students/addStudent",
  async (studentData) => {
    const res = await fetch("http://localhost:8000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...studentData,
        totalFees: 15000,
        paidAmount: 0
      }),
    });
    const data = await res.json();
    return data;
  },
);

export const deleteStudent = createAsyncThunk(
  "students/deleteStudent",
  async (studentId) => {
    await fetch(`http://localhost:8000/students/${studentId}`, {
      method: "DELETE",
    });
    return studentId;
  },
);

export const editStudent = createAsyncThunk(
  "students/editStudent",
  async (studentData) => {
    const res = await fetch(`http://localhost:8000/students/${studentData.id}`, {
      method: "PATCH", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData),
    });
    const data = await res.json();
    return data;
  }
);
const studentsSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.students = action.payload;
      })

      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter(
          (student) => student.id !== action.payload,
        );
      });
  },
});

export default studentsSlice.reducer;
