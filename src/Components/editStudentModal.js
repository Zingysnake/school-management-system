import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { editStudent, fetchStudents } from "./rtk/slices/studentsSlice";

function EditStudentModal(props) {
  const [validated, setValidated] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    if (event) event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }
    setValidated(true);
    const formData = new FormData(form);
    const credentials = Object.fromEntries(formData.entries());
    
    dispatch(editStudent(credentials));
    Swal.fire({
      title: "Good job!",
      text: "The Student edited successfully!",
      icon: "success",
      timer: "1500",
      timerProgressBar: true,
      showConfirmButton: false,
    }).then(() => {
      dispatch(fetchStudents());
      props.handleClose();
      setValidated(false);
    });
  };

  return (
    <Modal
      show={props.show}
      onHide={props.handleClose}
      backdrop="static"
      keyboard={false}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fa-solid fa-graduation-cap"></i> Edit Student
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <input type="hidden" name="id" defaultValue={props.student?.id || ""} />

          <Form.Group className="mb-3">
            <Form.Label>Student name</Form.Label>
            <Form.Control
              required
              name="name"
              type="text"
              placeholder="Enter student's name"
              defaultValue={props.student?.name || ""}
            />
            <Form.Control.Feedback type="invalid">
              Please enter name correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Student grade</Form.Label>
            <Form.Select
              required
              name="grade"
              defaultValue={props.student?.grade || ""}
            >
              <option value="">Select student's grade</option>
              <option value="1st Grade">1st Grade</option>
              <option value="2nd Grade">2nd Grade</option>
              <option value="3rd Grade">3rd Grade</option>
              <option value="4th Grade">4th Grade</option>
              <option value="5th Grade">5th Grade</option>
              <option value="6th Grade">6th Grade</option>
              <option value="7th Grade">7th Grade</option>
              <option value="8th Grade">8th Grade</option>
              <option value="9th Grade">9th Grade</option>
              <option value="10th Grade">10th Grade</option>
              <option value="11th Grade">11th Grade</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please select grade
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Student class</Form.Label>
            <Form.Select
              required
              name="class"
              defaultValue={props.student?.class || ""}
            >
              <option value="">Select student's class</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please select a class
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Parent phone</Form.Label>
            <Form.Control
              required
              name="parentPhone"
              type="text"
              placeholder="Enter parent phone"
              defaultValue={props.student?.parentPhone || ""}
            />
            <Form.Control.Feedback type="invalid">
              Please enter phone correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              required
              name="status"
              defaultValue={props.student?.status || ""}
            >
              <option value="">Select student's status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please select status
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">
            <i className="fa-solid fa-floppy-disk"></i> Save
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default EditStudentModal;