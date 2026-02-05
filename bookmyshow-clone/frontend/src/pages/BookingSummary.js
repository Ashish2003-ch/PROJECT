import { Container, Card, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

const BookingSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <p>No booking data found</p>;

  return (
    <Container className="mt-5">
      <Card className="p-4 shadow">
        <h3>Booking Summary</h3>
        <p><strong>Theatre:</strong> {state.theatre}</p>
        <p><strong>Show Time:</strong> {state.time}</p>
        <p><strong>Seats:</strong> {state.seats.join(", ")}</p>
        <p><strong>Total Price:</strong> ₹{state.price}</p>

        <Button
          variant="danger"
          className="mt-3"
          onClick={() =>
            navigate("/payment", { state })
          }
        >
          Confirm Booking
        </Button>
      </Card>
    </Container>
  );
};

export default BookingSummary;
