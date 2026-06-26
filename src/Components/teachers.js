import ActionButton from "./button";
import DataTable from "datatables.net-react";
import DT from "datatables.net-bs5";
import Swal from "sweetalert2";

import { deleteTeacher, fetchTeachers } from "./rtk/slices/teachersSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import "../Components/students.css";
import AddTeacherModal from "./addTeacherModal";
import EditTeacherModal from "./editTeacherModal";

DataTable.use(DT);

function Teachers() {
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const dispatch = useDispatch();
  const { teachers } = useSelector((state) => state.teachers);

  useEffect(() => {
    dispatch(fetchTeachers());
  }, [dispatch]);

  window.handleDeleteTeacher = (id) => {
    Swal.fire({
      title: `Do you want to delete this teacher ?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        dispatch(deleteTeacher(id));
        Swal.fire("Deleted!", `the teacher has been deleted.`, "success");
        dispatch(fetchTeachers());
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire("Cancelled", "Your teacher is safe ", "info");
      }
    });
  };

  window.handleEditTeacher = (id) => {
    const teacher = teachers.find((t) => t.id === id);
    if (teacher) {
      setSelectedTeacher(teacher);
      setShowEdit(true);
    }
  };

  const tableOptions = {
    lengthMenu: [5, 10, 15, 20],
  };

  const columns = [
    { title: "Name", data: "name" },
    { title: "Subject", data: "subject" },
    { title: "Phone", data: "phone" },
    { title: "Email", data: "email" },
    { title: "Status", data: "status" },
    {
      title: "Actions",
      data: null,
      render: (data, type, row) => {
        return `
      <div class="d-flex gap-2">
        <button 
          class="btn btn-sm btn-warning" 
          onclick="window.handleEditTeacher('${row.id}')"
        >
          Edit
        </button>
        <button 
          class="btn btn-sm btn-danger" 
          onclick="window.handleDeleteTeacher('${row.id}')"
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
      <h1 className="m-3">Teachers Management</h1>
      <ActionButton title="Add Teacher" onClick={() => setShowAdd(true)} />
      <div className="students-table">
        <DataTable
          data={teachers}
          columns={columns}
          options={tableOptions}
          className="display table table-striped table-bordered"
          style={{ width: "100%" }}
        />
      </div>
      <AddTeacherModal show={showAdd} handleClose={() => setShowAdd(false)} />
      <EditTeacherModal 
        show={showEdit} 
        handleClose={() => {
          setShowEdit(false);
          setSelectedTeacher(null);
        }} 
        teacher={selectedTeacher}
      />
    </>
  );
}

export default Teachers;