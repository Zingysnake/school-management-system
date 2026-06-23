import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import "../Components/navbar.css";

function NavBar() {
    return (
    <Navbar
      bg="light"
      data-bs-theme="light"
      className="rounded-bottom-4 border-bottom shadow-box"
    >
      <div className="container-fluid">
        <Navbar.Brand>EduTrack</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link><i className="fa-solid fa-user"></i>  Omar Elalfy</Nav.Link>
          <Nav.Link><i className="fa-solid fa-school"></i>  El Jazeera Language School</Nav.Link>
          <Nav.Link><i className="fa-solid fa-arrow-right-from-bracket"></i> Logout</Nav.Link>
        </Nav>
      </div>
    </Navbar>
  );
}
 
export default NavBar;
