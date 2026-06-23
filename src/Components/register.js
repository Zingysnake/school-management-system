import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { registerUser } from "../Components/rtk/slices/authSlice";
import Swal from "sweetalert2";

function Register() {
  const [validated, setValidated] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget; // el satr dah by3ml eh ? bygeb el form element elly 3amel submit, w ben3ml check validity 3aleh w bengeb el data bta3to kaman
    // console.log(form);

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);

    const formData = new FormData(form);
    const userData = Object.fromEntries(formData.entries());

    dispatch(registerUser(userData)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        //res.meta.requestStatus deh bygeb el status bta3 el request, w lw fulfiled yani en el registration نجح
        Swal.fire({
          title: "Welcome to EduTrack Family!",
          text: "Your account has been created successfully.",
          icon: "success",
        });
        navigate("/"); // lw 4elt el import bta3 useNavigate hal el satr dah hy4taghal ? aywa, deh byn2l el user l saf7et el login ba3d ma yregister bنجاح
      }
    });
  };

  return (
    <div className="main">
      <div className="form">
        <h1>EduTrack</h1>
        <p className="slogan">Start managing your school smarter today.</p>
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>School name</Form.Label>
            <Form.Control
              required
              name="schoolName"
              type="text"
              placeholder="Enter school name"
            />
            <Form.Control.Feedback type="invalid">
              Please enter school name
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Owner name</Form.Label>
            <Form.Control
              required
              name="ownerName"
              type="text"
              placeholder="Enter owner name"
            />
            <Form.Control.Feedback type="invalid">
              Please enter owner name
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              name="email"
              type="email"
              placeholder="Enter Email"
            />
            <Form.Control.Feedback type="invalid">
              Please enter email correctly
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              required
              name="password"
              type="password"
              placeholder="Enter Password"
            />
            <Form.Control.Feedback type="invalid">
              Please enter a valid password
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">Register</Button>
          <p>
            Already have account ? <Link to="/">Login</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Register;
