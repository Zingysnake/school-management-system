import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../Components/rtk/slices/authSlice";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";

import "../Components/login.css";

function Login() {
  const dispatch = useDispatch();
  // const navigate = useNavigate();

  const { currentUser, error } = useSelector((state) => state.users);
  const [validated, setValidated] = useState(false);
  // const [cookies, setCookie] = useState([]);

  useEffect(() => {
    if (currentUser) {
      
    }
  }, [currentUser]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);

    const formData = new FormData(form);
    const credentials = Object.fromEntries(formData.entries());

    dispatch(loginUser(credentials));
  };

  return (
    <div className="main">
      <div className="form">
        <h1>EduTrack</h1>
        <p className="slogan">
          Simplifying school management, one dashboard at a time.
        </p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form noValidate validated={validated} onSubmit={handleSubmit}>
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

          <Button type="submit">Login</Button>
          <p>
            Don't have account ? <Link to="/register">Register</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Login;
