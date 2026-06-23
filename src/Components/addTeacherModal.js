import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTeacher, fetchTeachers } from "./rtk/slices/teachersSlice";

function AddTeacherModal(props) {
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
    dispatch(addTeacher(credentials));
    Swal.fire({
          title: "Good job!",
          text: "The teacher added successfully!",
          icon: "success",
          timer: "1500",
          timerProgressBar: true,
          showConfirmButton: false,
        }).then((result) => {
          console.log('Navigate', result)
          dispatch(fetchTeachers())
          props.handleClose();
          setValidated(false);
          // }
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
          <i className="fa-solid fa-plus"></i> Add Teacher
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Teacher name</Form.Label>
            <Form.Control
              required
              name="name"
              type="text"
              placeholder="Enter teacher's name"
            />
            <Form.Control.Feedback type="invalid">
              Please enter name correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Subject</Form.Label>
            <Form.Control
              required
              name="subject"
              type="text"
              placeholder="Enter subject"
            />
            <Form.Control.Feedback type="invalid">
              Please enter subject correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone number</Form.Label>
            <Form.Control
              required
              name="phone"
              type="text"
              placeholder="Enter phone number"
            />
            <Form.Control.Feedback type="invalid">
              Please enter phone correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              name="email"
              type="email"
              placeholder="Enter email"
            />
            <Form.Control.Feedback type="invalid">
              Please enter email correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              required
              name="status"
              aria-label="Default select example"
            >
              <option>Select teacher's status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please select status
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">
            <i className="fa-solid fa-plus"></i> Add
          </Button>
        </Form>
      </Modal.Body>
      {/* <Modal.Footer>
          <Button variant="primary">Understood</Button>
        </Modal.Footer> */}
    </Modal>
  );
}

export default AddTeacherModal;
