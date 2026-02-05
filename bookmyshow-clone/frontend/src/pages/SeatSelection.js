import { Container, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const seatRows = ["A", "B", "C", "D", "E"];
const seatsPerRow = 8;

const SeatSelection = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  return (
    <Container className="mt-5 text-center">
      <h4>{state?.theatre}</h4>
      <p>Show Time: {state?.time}</p>

      {seatRows.map((row) => (
        <div key={row} className="mb-2">
          <strong className="me-2">{row}</strong>

          {Array.from({ length: seatsPerRow }).map((_, i) => {
            const seat = `${row}${i + 1}`;
            return (
              <Button
                key={seat}
                className="m-1"
                variant={
                  selectedSeats.includes(seat)
                    ? "danger"
                    : "outline-secondary"
                }
                onClick={() => toggleSeat(seat)}
              >
                {i + 1}
              </Button>
            );
          })}
        </div>
      ))}

      <Button
        variant="success"
        className="mt-4"
        disabled={selectedSeats.length === 0}
        onClick={() =>
          navigate("/summary", {
            state: {
              ...state,
              seats: selectedSeats,
              price: selectedSeats.length * 150
            }
          })
        }
      >
        Proceed to Summary
      </Button>
    </Container>
  );
};

export default SeatSelection;
