import Button from "react-bootstrap/Button";
import DataTable from "datatables.net-react";
import DT from "datatables.net-bs5";
import Swal from "sweetalert2";

import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../Components/rtk/slices/studentsSlice";
import { useEffect, useState } from "react";

DataTable.use(DT);

function Attendance() {
  const date = new Date();
  const dateWithoutTime = date.toLocaleDateString();
  const [attendance, setAttendance] = useState({});

  const dispatch = useDispatch();
  const { students } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  window.handleAttendanceChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = async () => {
    if (Object.keys(attendance).length === 0) {
      Swal.fire(
        "Attention",
        "Please mark attendance for at least one student!",
        "warning",
      );
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: dateWithoutTime,
          records: attendance,
        }),
      });

      if (response.ok) {
        Swal.fire(
          "Saved!",
          "Attendance has been saved successfully.",
          "success",
        ).then(() => {
          setAttendance({});
        });
      }
    } catch (error) {
      console.error("Error saving attendance:", error);
      Swal.fire("Error", "Something went wrong while saving.", "error");
    }
  };

  //Data Table
  const tableOptions = {
    lengthMenu: [5, 10, 15, 20],
  };

  const columns = [
    { title: "Name", data: "name" },
    { title: "Grade", data: "grade" },
    { title: "Class", data: "class" },
    {
      title: "Mark Attendance",
      data: null,
      render: (data, type, row) => {
        const currentStatus = attendance[row.id] || "";

        return `
          <select 
            class="form-select form-select-sm" 
            onchange="window.handleAttendanceChange('${row.id}', this.value)"
          >
            <option value="" ${currentStatus === "" ? "selected" : ""}>Select Status</option>
            <option value="Present" ${currentStatus === "Present" ? "selected" : ""}>Present</option>
            <option value="Absent" ${currentStatus === "Absent" ? "selected" : ""}>Absent</option>
            <option value="Late" ${currentStatus === "Late" ? "selected" : ""}>Late</option>
          </select>
        `;
      },
    },
  ];

  return (
    <>
      <h1 className="m-3">Attendance</h1>
      <p className="m-3">Today's date: {dateWithoutTime}</p>
      <div className="students-table m-3">
        <DataTable
          data={students}
          columns={columns}
          options={tableOptions}
          className="display table table-striped table-bordered"
          style={{ width: "100%" }}
        />
      </div>
      <Button
        variant="primary"
        className="mt-4 m-3"
        onClick={handleSaveAttendance}
      >
        <i className="fa-solid fa-floppy-disk me-2"></i> Save Attendance
      </Button>
    </>
  );
}

export default Attendance;
