import { Navbar, Container, Form, Button } from "react-bootstrap";
import { useState } from "react";
import LoginModal from "./LoginModal";

const MyNavbar = ({ setSearch }) => {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  
const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "/";
};


  return (
    <>
      <Navbar bg="dark" variant="dark" fixed="top" className="py-3 shadow">
        <Container>
          <Navbar.Brand className="fw-bold text-danger fs-4">
            BookMyShow
          </Navbar.Brand>

          <Form className="d-flex w-50">
            <Form.Control
              placeholder="Search movies..."
              value={value}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form>

          {token ? (
            <>
              <span
                className="text-light me-3"
                style={{ cursor: "pointer" }}
                onClick={() => (window.location.href = "/profile")}
              >
                Hi, {user?.name}
              </span>

              <Button variant="outline-light" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <Button variant="danger" onClick={() => setShow(true)}>
              Sign In
            </Button>
          )}
        </Container>
      </Navbar>

      <LoginModal show={show} handleClose={() => setShow(false)} />
    </>
  );
};

export default MyNavbar;
