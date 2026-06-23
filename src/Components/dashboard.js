import "../Components/dashboard.css";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import Cards from "./cards";
import ActionButton from "./button";
import AddStudentModal from "./addStudentModal";
import { fetchStudents } from "./rtk/slices/studentsSlice";
import { fetchTeachers } from "./rtk/slices/teachersSlice";

import ListGroup from "react-bootstrap/ListGroup";
import AddTeacherModal from "./addTeacherModal";

function Dashboard() {
  const [cards, setCards] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const dispatch = useDispatch();

  const [showStudent, setShowStudent] = useState(false);
  const [showTeacher, setShowTeacher] = useState(false);

  const fetchDashboard = () => {
    fetch("http://localhost:8000/dashboardData")
      .then((response) => response.json())
      .then((data) => {
        setCards(data);
      });
  };

  const fetchRecentActivities = () => {
    fetch("http://localhost:8000/recentActivities")
      .then((response) => response.json())
      .then((data) => {
        setRecentActivities(data);
      });
  };
  
  useEffect(() => {
    fetchDashboard();
    fetchRecentActivities();
    dispatch(fetchStudents());
    dispatch(fetchTeachers());
  }, [dispatch]);

  return (
    <>
      <h1 className="m-3">Dashboard</h1>
      <div className="dashboard-cards-container">
        {cards.map((card) => (
          <Cards key={card.title} card={card} />
        ))}
      </div>
      <h3 className="m-3">Recent Activities</h3>
      <ListGroup className="scrollable-list" as="ol" numbered>
        {recentActivities.map((activity) => (
          <ListGroup.Item key={activity.id} as="li">
            {activity.activity}
            <br /> Date & Time: {activity.timestamp}
          </ListGroup.Item>
        ))}
      </ListGroup>
      <div className="quick-actions">
        <ActionButton
          title="Add Student"
          onClick={() => setShowStudent(true)}
        />
        <ActionButton
          title="Add Teacher"
          onClick={() => setShowTeacher(true)}
        />
        <ActionButton title="Record Attendance" />
        <ActionButton title="Record Payment" />
      </div>
      <AddStudentModal show={showStudent} handleClose={() => setShowStudent(false)} />
      <AddTeacherModal show={showTeacher} handleClose={() => setShowTeacher(false)} />
    </>
  );
}

export default Dashboard;
