import { Container, Card, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

const BookingSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "70vh",
          backgroundColor: "#121212",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h3>No Booking Data Found</h3>
        <p>Please select your seats first.</p>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 25px",
            backgroundColor: "#ff3d3d",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "20px",
            fontWeight: "500",
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "100vh",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      <Container style={{ maxWidth: "600px" }}>
        <Card
          className="p-4 shadow-sm bg-dark text-light"
          style={{ borderRadius: "10px" }}
        >
          <h3 className="mb-4">Booking Summary</h3>
          
          <p>
            <strong>Theatre:</strong>{" "}
            <span style={{ color: "#ff3d3d" }}>{state.theatre}</span>
          </p>
          <p>
            <strong>Show Time:</strong>{" "}
            <span style={{ color: "#ffc107" }}>{state.time}</span>
          </p>
          <p>
            <strong>Seats:</strong>{" "}
            <span style={{ color: "#00d1ff" }}>{state.seats.join(", ")}</span>
          </p>
          <p>
            <strong>Total Price:</strong>{" "}
            <span style={{ fontWeight: "600", color: "#28a745" }}>₹{state.price}</span>
          </p>

          <Button
            variant="danger"
            className="mt-4 w-100"
            style={{
              borderRadius: "5px",
              fontWeight: "500",
              letterSpacing: "0.5px",
            }}
            onClick={() => navigate("/payment", { state })}
            onMouseOver={(e) => (e.currentTarget.style.opacity = 0.85)}
            onMouseOut={(e) => (e.currentTarget.style.opacity = 1)}
          >
            Confirm Booking
          </Button>
        </Card>
      </Container>
    </div>
  );
};

export default BookingSummary;