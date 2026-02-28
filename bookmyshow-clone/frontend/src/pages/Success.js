import { Container, Card, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="mt-5 text-center" style={{ color: "#fff" }}>
        <h3>No Booking Found</h3>
        <Button variant="danger" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#121212", minHeight: "100vh", paddingTop: "60px", paddingBottom: "60px" }}>
      <Container style={{ maxWidth: "500px" }}>
        <Card className="p-4 shadow bg-dark text-light text-center" style={{ borderRadius: "10px" }}>
          <h2 className="text-success mb-3">🎉 Booking Successful</h2>

          <p><strong>Seats:</strong> <span style={{ color: "#00d1ff" }}>{state.seats.join(", ")}</span></p>
          <p><strong>Show Time:</strong> <span style={{ color: "#ffc107" }}>{state.time}</span></p>
          <p><strong>Total Paid:</strong> <span style={{ color: "#28a745", fontWeight: "600" }}>₹{state.price}</span></p>

          <Button
            variant="danger"
            className="mt-4 w-100"
            onClick={() => navigate("/")}
            style={{ borderRadius: "5px", fontWeight: "500", letterSpacing: "0.5px" }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = 0.85)}
            onMouseOut={(e) => (e.currentTarget.style.opacity = 1)}
          >
            Go to Home
          </Button>
        </Card>
      </Container>
    </div>
  );
};

export default Success;