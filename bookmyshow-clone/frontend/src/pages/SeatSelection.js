import { Container, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const seatRows = ["A", "B", "C", "D", "E"];
const seatsPerRow = 8;
const SEAT_PRICE = 150;

const SeatSelection = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);

  if (!state) {
    return <p className="mt-5 text-center">No theatre selected!</p>;
  }

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "100vh",
        paddingTop: "40px",
        color: "#fff"
      }}
    >
      <Container className="text-center">

        {/* Header */}
        <h3 style={{ fontWeight: "600" }}>{state.theatre}</h3>
        <p style={{ color: "#aaa" }}>Show Time: {state.time}</p>

        {/* Screen */}
        <div
          style={{
            margin: "30px auto 10px",
            width: "80%",
            height: "25px",
            background: "linear-gradient(to right, #444, #888, #444)",
            borderRadius: "0 0 40px 40px",
            color: "#000",
            fontSize: "12px",
            lineHeight: "25px"
          }}
        >
          SCREEN
        </div>

        {/* Seats */}
        <div style={{ marginTop: "25px" }}>
          {seatRows.map((row) => (
            <div
              key={row}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span
                style={{
                  width: "25px",
                  color: "#aaa",
                  fontWeight: "600"
                }}
              >
                {row}
              </span>

              {Array.from({ length: seatsPerRow }).map((_, i) => {
                const seat = `${row}${i + 1}`;
                const selected = selectedSeats.includes(seat);

                return (
                  <Button
                    key={seat}
                    onClick={() => toggleSeat(seat)}
                    style={{
                      width: "38px",
                      height: "38px",
                      margin: "5px",
                      fontSize: "13px",
                      backgroundColor: selected ? "#ff3d3d" : "transparent",
                      border: selected
                        ? "1px solid #ff3d3d"
                        : "1px solid #555",
                      color: selected ? "#fff" : "#bbb",
                      transition: "0.2s"
                    }}
                  >
                    {i + 1}
                  </Button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "25px",
            fontSize: "14px"
          }}
        >
          <span style={{ color: "#bbb" }}>⬜ Available</span>
          <span style={{ color: "#ff3d3d" }}>⬜ Selected</span>
        </div>

        {/* Summary */}
        {selectedSeats.length > 0 && (
          <div
            style={{
              marginTop: "30px",
              padding: "15px",
              backgroundColor: "#1e1e1e",
              borderRadius: "8px"
            }}
          >
            <p style={{ marginBottom: "6px" }}>
              Seats:{" "}
              <span style={{ color: "#00d1ff" }}>
                {selectedSeats.join(", ")}
              </span>
            </p>
            <p style={{ marginBottom: "0", fontWeight: "600" }}>
              Total: ₹{selectedSeats.length * SEAT_PRICE}
            </p>
          </div>
        )}

        {/* Proceed */}
        <Button
          variant="danger"
          disabled={selectedSeats.length === 0}
          style={{
            marginTop: "25px",
            padding: "10px 30px",
            fontWeight: "500"
          }}
          onClick={() =>
            navigate("/summary", {
              state: {
                ...state,
                seats: selectedSeats,
                price: selectedSeats.length * SEAT_PRICE
              }
            })
          }
        >
          Proceed to Summary
        </Button>

      </Container>
    </div>
  );
};

export default SeatSelection;