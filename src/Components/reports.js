import { useEffect, useState } from "react";
import Cards from "./cards";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "./rtk/slices/studentsSlice";
import { fetchTeachers } from "./rtk/slices/teachersSlice";
import Table from "react-bootstrap/Table";
import ListGroup from "react-bootstrap/ListGroup";
import ProgressBar from "react-bootstrap/ProgressBar";
import Carousel from "react-bootstrap/Carousel";
import "../Components/reports.css";

function Reports() {
  const dispatch = useDispatch();

  const { students } = useSelector((state) => state.students);
  const { remainingSum } = useSelector((state) => state.fees);

  const [cards, setCards] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const fetchDashboard = () => {
    fetch("http://localhost:8000/dashboardData")
      .then((response) => response.json())
      .then((data) => setCards(data));
  };

  const fetchAllAttendance = () => {
    fetch("http://localhost:8000/attendance")
      .then((response) => response.json())
      .then((data) => setAttendanceData(data));
  };

  useEffect(() => {
    fetchDashboard();
    fetchAllAttendance();
    dispatch(fetchStudents());
    dispatch(fetchTeachers());
  }, [dispatch]);

  const studentsWithPendingFees = students.filter((s) => {
    const total = Number(s.totalFees) || 0;
    const paid = Number(s.paidAmount) || 0;
    return total - paid > 0;
  });

  const absentCounter = {};
  attendanceData.forEach((day) => {
    if (day.records) {
      Object.entries(day.records).forEach(([studentId, status]) => {
        if (status === "Absent") {
          absentCounter[studentId] = (absentCounter[studentId] || 0) + 1;
        }
      });
    }
  });

  const mostAbsentStudents = Object.entries(absentCounter)
    .map(([studentId, count]) => {
      const studentObj = students.find((s) => s.id === studentId);
      return {
        id: studentId,
        name: studentObj ? studentObj.name : "Unknown Student",
        grade: studentObj ? studentObj.grade : "-",
        absentDays: count,
      };
    })
    .sort((a, b) => b.absentDays - a.absentDays)
    .slice(0, 5);

  let totalRecordsCount = 0;
  let totalPresentCount = 0;
  let totalAbsentCount = 0;
  let totalLateCount = 0;

  attendanceData.forEach((day) => {
    if (day.records) {
      Object.values(day.records).forEach((status) => {
        totalRecordsCount++;
        if (status === "Present") totalPresentCount++;
        if (status === "Absent") totalAbsentCount++;
        if (status === "Late") totalLateCount++;
      });
    }
  });

  const presentPercentage = totalRecordsCount
    ? Math.round((totalPresentCount / totalRecordsCount) * 100)
    : 0;
  const absentPercentage = totalRecordsCount
    ? Math.round((totalAbsentCount / totalRecordsCount) * 100)
    : 0;
  const latePercentage = totalRecordsCount
    ? Math.round((totalLateCount / totalRecordsCount) * 100)
    : 0;

  const payments = [
    {
      title: "Remaining Fees Total",
      value: `${remainingSum.toLocaleString()} EGP`,
    },
  ];

  return (
    <div
      className="p-3 d-flex flex-column"
      style={{ height: "85vh", overflow: "hidden" }}
    >
      <h1 className="mb-2 fs-4 flex-shrink-0">Reports & Analytics</h1>

      <div className="dashboard-cards-container mb-2 flex-shrink-0">
        {cards.map((card) => (
          <Cards key={card.title} card={card} />
        ))}
        {payments.map((payment) => (
          <Cards key={payment.title} card={payment} />
        ))}
      </div>

      <hr className="my-2 flex-shrink-0" />

      <div
        className="flex-grow-1 d-flex align-items-center"
        style={{ minHeight: 0, overflow: "hidden" }}
      >
        <Carousel
          activeIndex={index}
          onSelect={handleSelect}
          variant="dark"
          interval={null}
          indicators={false}
          className="w-100 custom-report-carousel"
          style={{ padding: "0 45px" }}
        >
          <Carousel.Item>
            <div
              className="card shadow-sm mx-auto"
              style={{ maxWidth: "850px" }}
            >
              <div className="card-header bg-danger text-white fw-bold py-2">
                <i className="fa-solid fa-file-invoice-dollar me-2"></i> Section
                2: Students With Pending Fees
              </div>
              <div
                className="card-body p-2"
                style={{ maxHeight: "260px", overflowY: "auto" }}
              >
                <Table
                  striped
                  bordered
                  hover
                  responsive
                  size="sm"
                  className="m-0"
                >
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Grade</th>
                      <th>Total</th>
                      <th>Paid</th>
                      <th>Remaining</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentsWithPendingFees.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No pending fees!
                        </td>
                      </tr>
                    ) : (
                      studentsWithPendingFees.map((s) => {
                        const rem =
                          (Number(s.totalFees) || 0) -
                          (Number(s.paidAmount) || 0);
                        return (
                          <tr key={s.id}>
                            <td>{s.name}</td>
                            <td>{s.grade}</td>
                            <td>{s.totalFees}</td>
                            <td>{s.paidAmount}</td>
                            <td className="text-danger fw-bold">{rem} EGP</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div
              className="card shadow-sm mx-auto"
              style={{ maxWidth: "650px" }}
            >
              <div className="card-header bg-warning text-dark fw-bold py-2">
                <i className="fa-solid fa-user-clock me-2"></i> Section 3: Top
                Absent Students (Top 5)
              </div>
              <div
                className="card-body p-2"
                style={{ maxHeight: "260px", overflowY: "auto" }}
              >
                <ListGroup variant="flush">
                  {mostAbsentStudents.length === 0 ? (
                    <p className="text-center text-muted my-2">
                      No absences recorded yet!
                    </p>
                  ) : (
                    mostAbsentStudents.map((s) => (
                      <ListGroup.Item
                        key={s.id}
                        className="d-flex justify-content-between align-items-center py-2 px-3"
                      >
                        <div>
                          <strong className="d-block">{s.name}</strong>
                          <small className="text-muted">{s.grade}</small>
                        </div>
                        <span className="badge bg-danger rounded-pill fs-6">
                          {s.absentDays} Days Absent
                        </span>
                      </ListGroup.Item>
                    ))
                  )}
                </ListGroup>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div
              className="card shadow-sm mx-auto"
              style={{ maxWidth: "850px" }}
            >
              <div className="card-header bg-primary text-white fw-bold py-2">
                <i className="fa-solid fa-chart-pie me-2"></i> Section 4:
                Overall Attendance Summary
              </div>
              <div
                className="card-body py-3"
                style={{ maxHeight: "260px", overflowY: "auto" }}
              >
                <div className="row align-items-center g-2">
                  <div className="col-md-4 text-center border-end">
                    <h3 className="display-6 fw-bold text-secondary m-0">
                      {totalRecordsCount}
                    </h3>
                    <p className="text-muted small m-0">
                      Total Checked Attendance
                    </p>
                  </div>
                  <div className="col-md-8 px-3">
                    <div className="mb-2">
                      <div className="d-flex justify-content-between mb-1 small fw-semibold text-success">
                        <span>Present ({totalPresentCount})</span>
                        <span>{presentPercentage}%</span>
                      </div>
                      <ProgressBar
                        variant="success"
                        now={presentPercentage}
                        animated
                        style={{ height: "8px" }}
                      />
                    </div>

                    <div className="mb-2">
                      <div className="d-flex justify-content-between mb-1 small fw-semibold text-danger">
                        <span>Absent ({totalAbsentCount})</span>
                        <span>{absentPercentage}%</span>
                      </div>
                      <ProgressBar
                        variant="danger"
                        now={absentPercentage}
                        animated
                        style={{ height: "8px" }}
                      />
                    </div>

                    <div className="mb-1">
                      <div className="d-flex justify-content-between mb-1 small fw-semibold text-warning text-dark">
                        <span>Late ({totalLateCount})</span>
                        <span>{latePercentage}%</span>
                      </div>
                      <ProgressBar
                        variant="warning"
                        now={latePercentage}
                        animated
                        style={{ height: "8px" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default Reports;
