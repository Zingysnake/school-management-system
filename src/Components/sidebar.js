import { Link } from "react-router";


function SideBar() {
  return (
    <ul className="list-unstyled">
      <li>
        <Link to="/home/dashboard"><i className="fa-solid fa-house"></i> Dashboard</Link>
      </li>
      <li>
        <Link to="/home/students"><i className="fa-solid fa-graduation-cap"></i> Students</Link>
      </li>
      <li>
        <Link to="/home/teachers"><i className="fa-solid fa-chalkboard-user"></i> Teachers</Link>
      </li>
      <li>
        <Link to="/home/attendance"><i className="fa-solid fa-calendar"></i>Attendance</Link>
      </li>
      <li>
        <Link to="/home/fees"><i className="fa-solid fa-money-bill"></i> Fees</Link>
      </li>
      <li>
        <Link to="/home/reports"><i className="fa-solid fa-file-alt"></i> Reports</Link>
      </li>
      <li>
        <Link to=""><i className="fa-solid fa-cog"></i> Settings</Link>
      </li>
    </ul>
  );
}
export default SideBar;

/* 
    Dashboard
    Students
    Teachers
    Attendance
    Fees
    Reports
    Settings
*/
