import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTeacher, fetchTeachers } from "./rtk/slices/teachersSlice";

function EditTeacherModal(props) {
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
    
    dispatch(editTeacher(credentials));
    Swal.fire({
      title: "Good job!",
      text: "The teacher edited successfully!",
      icon: "success",
      timer: "1500",
      timerProgressBar: true,
      showConfirmButton: false,
    }).then(() => {
      dispatch(fetchTeachers());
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
          <i className="fa-solid fa-pen-to-square"></i> Edit Teacher
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <input type="hidden" name="id" defaultValue={props.teacher?.id || ""} />

          <Form.Group className="mb-3">
            <Form.Label>Teacher name</Form.Label>
            <Form.Control
              required
              name="name"
              type="text"
              placeholder="Enter teacher's name"
              defaultValue={props.teacher?.name || ""}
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
              defaultValue={props.teacher?.subject || ""}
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
              defaultValue={props.teacher?.phone || ""}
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
              defaultValue={props.teacher?.email || ""}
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
              defaultValue={props.teacher?.status || ""}
            >
              <option value="">Select teacher's status</option>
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

export default EditTeacherModal;