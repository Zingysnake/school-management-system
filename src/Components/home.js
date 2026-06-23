import { Routes, Route } from "react-router";

import NavBar from "../Components/navbar";
import SideBar from "./sidebar";
import Dashboard from "./dashboard";
import Students from "./students";
import Teachers from "./teachers";
import Attendance from "./attendance";
import Fees from "./fees";
import Reports from "./reports";

import "../Components/sidebar.css";

function Home() {
  return (
    <>
      <NavBar />
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-2 sidebar">
            <SideBar />
          </div>
          <div className="col-sm-10 main-content">
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="teachers" element={<Teachers />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="fees" element={<Fees />} />
              <Route path="reports" element={<Reports />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
