import { Modal, Button, Form, Alert, Nav, Spinner } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import backendApi from "../utils/backendApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginModal = ({ show, handleClose, onLogin }) => { // 🔹 onLogin added
  const navigate = useNavigate();

  const [tab, setTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Reset when modal opens
  useEffect(() => {
    if (show) {
      setEmail("");
      setPassword("");
      setName("");
      setError("");
      setTab("login");
    }
  }, [show]);

  const login = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await backendApi.post("/api/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (onLogin) onLogin(); // 🔹 Notify parent navbar

      toast.success("Login successful");
      handleClose();
      navigate("/");
    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.msg || "Login failed");
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await backendApi.post("/api/auth/register", { name, email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (onLogin) onLogin(); // 🔹 Notify parent navbar

      toast.success("Registered successfully");
      handleClose();
      navigate("/");
    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.msg || "Register failed");
      toast.error("Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{tab === "login" ? "Sign In" : "Register"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Nav variant="tabs" activeKey={tab} className="mb-3">
          <Nav.Item>
            <Nav.Link eventKey="login" onClick={() => setTab("login")}>
              Login
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="register" onClick={() => setTab("register")}>
              Register
            </Nav.Link>
          </Nav.Item>
        </Nav>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form>
          {tab === "register" && (
            <Form.Group className="mb-3">
              <Form.Control
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Control
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="danger"
          className="w-100"
          onClick={tab === "login" ? login : register}
          disabled={loading}
        >
          {loading ? <Spinner size="sm" /> : tab === "login" ? "Login" : "Register"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoginModal;