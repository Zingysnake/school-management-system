import ActionButton from "./button";
import DataTable from "datatables.net-react";
import DT from "datatables.net-bs5";
import Swal from "sweetalert2";

import {
  deleteStudent,
  fetchStudents,
} from "../Components/rtk/slices/studentsSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import "../Components/students.css";
import AddStudentModal from "./addStudentModal";

DataTable.use(DT);

function Students() {
  //Modal Variables
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  //Student Slice
  const dispatch = useDispatch();
  const { students } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  window.handleDeleteStudent = (id) => {
    Swal.fire({
      title: `Do you want to delete this student ?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        dispatch(deleteStudent(id));
        Swal.fire("Deleted!", `the student has been deleted.`, "success");
        dispatch(fetchStudents());
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire("Cancelled", "Your student is safe ", "info");
      }
    });
  };

  window.handleEditStudent = (id) => {
    console.log("Edit student ID:", id);
  };

  //Datatable
  const tableOptions = {
    lengthMenu: [5, 10, 15, 20],
  };

  const columns = [
    { title: "Name", data: "name" },
    { title: "Grade", data: "grade" },
    { title: "Class", data: "class" },
    { title: "Parent Phone", data: "parentPhone" },
    { title: "Status", data: "status" },
    {
      title: "Actions",
      data: null,
      render: (data, type, row) => {
        return `
      <div class="d-flex gap-2">
        <button 
          class="btn btn-sm btn-warning" 
          onclick="window.handleEditStudent('${row.id}')"
        >
          Edit
        </button>
        <button 
          class="btn btn-sm btn-danger" 
          onclick="window.handleDeleteStudent('${row.id}')"
        >
          Delete
        </button>
      </div>
    `;
      },
    },
  ];
  return (
    <>
      <h1 className="m-3">Students Management</h1>
      <ActionButton title="Add Student" onClick={handleShow} />
      <div className="students-table">
        <DataTable
          data={students}
          columns={columns}
          options={tableOptions}
          className="display table table-striped table-bordered"
          style={{ width: "100%" }}
        />
      </div>
      <AddStudentModal show={show} handleClose={handleClose} />
    </>
  );
}

export default Students;
