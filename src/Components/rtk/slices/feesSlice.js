import { createSlice } from "@reduxjs/toolkit";
import { fetchStudents } from "./studentsSlice";

const initialState = {
  totalFeesSum: 0,
  collectedSum: 0,
  remainingSum: 0,
  unpaidStudentsCount: 0,
};

const feesSlice = createSlice({
  name: "fees",
  initialState,
  reducers: {

  },
  extraReducers: (builder) => {

    builder.addCase(fetchStudents.fulfilled, (state, action) => {
      const students = action.payload || [];

      state.totalFeesSum = students.reduce((sum, s) => sum + (Number(s.totalFees) || 0), 0);
      state.collectedSum = students.reduce((sum, s) => sum + (Number(s.paidAmount) || 0), 0);
      state.remainingSum = state.totalFeesSum - state.collectedSum;

      state.unpaidStudentsCount = students.filter(
        (s) => (Number(s.paidAmount) || 0) === 0 && (Number(s.totalFees) || 0) > 0
      ).length;
    });
  },
});

export default feesSlice.reducer;