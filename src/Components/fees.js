import Cards from "./cards";
import DataTable from "datatables.net-react";
import DT from "datatables.net-bs5";
import RecordPaymentModal from "./recordPaymentModal";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "./rtk/slices/studentsSlice";

import "../Components/dashboard.css";

DataTable.use(DT);
function Fees() {
  // Modal Variables
  const [show, setShow] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedStudent(null);
  };

  window.handleShowRecordPayment = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      setSelectedStudent(student); 
      setShow(true); 
    }
  };

  // Redux
  const dispatch = useDispatch();
  const { students } = useSelector((state) => state.students);
  const { totalFeesSum, collectedSum, remainingSum, unpaidStudentsCount } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const getFeeStatus = (totalFees, paidAmount) => {
    const total = Number(totalFees) || 0;
    const paid = Number(paidAmount) || 0;
    const remaining = total - paid;

    if (remaining <= 0) {
      return { text: "Paid", color: "bg-success" };
    } else if (paid > 0 && remaining < total) {
      return { text: "Partial", color: "bg-warning text-dark" };
    } else {
      return { text: "Unpaid", color: "bg-danger" };
    }
  };

  // Datatable
  const tableOptions = {
    lengthMenu: [5, 10, 15, 20],
  };

  const columns = [
    { title: "Name", data: "name" },
    { title: "Grade", data: "grade" },
    { title: "Total Fees", data: "totalFees" },
    { title: "Paid", data: "paidAmount" },
    {
      title: "Remaining",
      data: null,
      render: (data, type, row) => {
        const total = Number(row.totalFees) || 0;
        const paid = Number(row.paidAmount) || 0;
        return `${total - paid} `;
      },
    },
    {
      title: "Status",
      data: null,
      render: (data, type, row) => {
        const status = getFeeStatus(row.totalFees, row.paidAmount);
        return `<span class="badge ${status.color}">${status.text}</span>`;
      },
    },
    {
      title: "Action",
      data: null,
      render: (data, type, row) => {
        return `
         <button 
            class="btn btn-sm btn-outline-primary" 
            onclick="window.handleShowRecordPayment('${row.id}')"
          >
            <i class="fa-solid fa-plus"></i> Record payment
          </button>
        `;
      },
    },
  ];

  const payments = [
    { title: "Total Fees", value: `${totalFeesSum.toLocaleString()} EGP` },
    { title: "Collected", value: `${collectedSum.toLocaleString()} EGP` },
    { title: "Remaining", value: `${remainingSum.toLocaleString()} EGP` },
    { title: "Unpaid st", value: unpaidStudentsCount.toString() },
  ];

  return (
    <>
      <h1 className="m-3">Fees</h1>
      <div className="dashboard-cards-container">
        {payments.map((payment) => (
          <Cards key={payment.title} card={payment} />
        ))}
      </div>
      <div className="students-table">
        <DataTable
          data={students}
          columns={columns}
          options={tableOptions}
          className="display table table-striped table-bordered"
          style={{ width: "100%" }}
        />
      </div>

      <RecordPaymentModal 
        show={show} 
        handleClose={handleClose} 
        student={selectedStudent} 
      />
    </>
  );
}

export default Fees;