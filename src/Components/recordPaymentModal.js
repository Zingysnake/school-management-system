import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchStudents } from "./rtk/slices/studentsSlice"; 

function RecordPaymentModal(props) {
  const [validated, setValidated] = useState(false);
  const dispatch = useDispatch();

  const totalFees = Number(props.student?.totalFees) || 0;
  const paidAmount = Number(props.student?.paidAmount) || 0;
  const remaining = totalFees - paidAmount;


  const handleSubmit = async (event) => {
    if (event) event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    

    const updatedPaidAmount = Number(paidAmount) + Number(data.amountPaidNow);

    try {

      const response = await fetch(`http://localhost:8000/students/${props.student?.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paidAmount: updatedPaidAmount }),
      });

      if (response.ok) {
        dispatch(fetchStudents());
        await Swal.fire({
          title: "Good job!",
          text: "The Payment recorded successfully!",
          icon: "success",
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false,
        });

        props.handleClose();
        setValidated(false);
      } else {
        Swal.fire("Error", "Failed to update payment on server", "error");
      }

    } catch (error) {
      console.error("Error updated payment:", error);
      Swal.fire("Error", "Something went wrong!", "error");
    }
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
          <i className="fa-solid fa-money-check-dollar me-2"></i> Record Payment
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="alert alert-secondary mb-4">
          <h5>Student: <strong>{props.student?.name}</strong></h5>
          <hr />
          <div className="row">
            <div className="col-6">Total Fees: {totalFees} EGP</div>
            <div className="col-6">Paid: {paidAmount} EGP</div>
          </div>
          <div className="row mt-2">
            <div className="col-12 text-danger fw-bold">Remaining: {remaining} EGP</div>
          </div>
        </div>

        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Amount to Pay Now (EGP)</Form.Label>
            <Form.Control
              required
              name="amountPaidNow"
              type="number"
              min="1"
              max={remaining}
              placeholder="Enter amount"
            />
            <Form.Control.Feedback type="invalid">
              Please enter a valid amount (maximum {remaining} EGP)
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="secondary" onClick={props.handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="success">
              Save Payment
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default RecordPaymentModal;