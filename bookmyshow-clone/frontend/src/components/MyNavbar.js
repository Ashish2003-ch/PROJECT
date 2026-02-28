import React, { useState, useEffect } from "react";
import { Navbar, Container, Nav, Button, FormControl, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal";

const MyNavbar = ({ setSearch }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null);

  // 🔹 Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // 🔹 Called from LoginModal after login/register
  const handleLogin = () => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="py-3 shadow-sm">
        <Container>
          {/* Brand Name */}
          <Navbar.Brand
            as={Link}
            to="/"
            style={{ fontWeight: "bold", fontSize: "1.7rem", color: "#ff3d3d" }}
          >
            BookMyShow
          </Navbar.Brand>

          {/* Search Bar */}
          <Form className="d-flex ms-auto me-3" style={{ maxWidth: "300px" }}>
            <FormControl
              type="search"
              placeholder="Search movies..."
              className="me-2"
              onChange={(e) => {
                setSearch(e.target.value);
                navigate("/");
              }}
            />
          </Form>

          {/* User Section */}
          <Nav className="align-items-center">
            {!user && (
              <Button
                variant="danger"
                onClick={handleShowModal}
                className="me-2"
                style={{ borderRadius: "25px", fontWeight: "500", padding: "6px 18px" }}
              >
                Sign Up / Login
              </Button>
            )}

            {user && (
              <div className="d-flex align-items-center gap-2">
                {/* Username Pill */}
                <span
                  className="text-light"
                  style={{
                    fontWeight: "500",
                    fontSize: "1rem",
                    padding: "6px 16px",
                    borderRadius: "25px",
                    backgroundColor: "#2a2a2a",
                    border: "1px solid #444",
                  }}
                >
                  {user.name}
                </span>

                {/* Logout */}
                <Button
                  variant="outline-light"
                  onClick={handleLogout}
                  style={{ borderRadius: "25px", fontWeight: "500", padding: "6px 16px" }}
                >
                  Logout
                </Button>

                {/* My Bookings */}
                <Button
                  variant="danger"
                  onClick={() => navigate("/my-bookings")}
                  style={{ borderRadius: "25px", fontWeight: "500", padding: "6px 16px" }}
                >
                  My Bookings
                </Button>
              </div>
            )}
          </Nav>
        </Container>
      </Navbar>

      {/* 🔹 Pass handleLogin to LoginModal */}
      <LoginModal show={showModal} handleClose={handleCloseModal} onLogin={handleLogin} />
    </>
  );
};

export default MyNavbar;