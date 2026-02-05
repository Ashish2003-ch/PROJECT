import { Container, Card, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card className="p-4 shadow text-center">
        <h2 className="text-success">🎉 Booking Successful</h2>

        <p className="mt-3">
          <strong>Seats:</strong> {state?.seats.join(", ")}
        </p>
        <p>
          <strong>Show Time:</strong> {state?.time}
        </p>
        <p>
          <strong>Total Paid:</strong> ₹{state?.price}
        </p>

        <Button
          variant="primary"
          className="mt-3"
          onClick={() => navigate("/")}
        >
          Go to Home
        </Button>
      </Card>
    </Container>
  );
};

export default Success;
