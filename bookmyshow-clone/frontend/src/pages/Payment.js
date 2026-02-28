import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Container, Card, Spinner } from "react-bootstrap";
import { useState } from "react";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!state) return <p className="text-center mt-5">No Booking Data</p>;

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first");
        return;
      }

      setLoading(true);

      const bookingData = {
        movie: state.movie,
        theatre: state.theatre,
        showTime: state.time,
        seats: state.seats,
        totalPrice: state.price
      };

      await axios.post(
        "http://localhost:5000/api/bookings",
        bookingData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      navigate("/success", { state });
    } catch (error) {
      alert("Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Container style={{ maxWidth: "450px" }}>
        <Card
          className="p-4 shadow-lg"
          style={{
            borderRadius: "14px",
            backgroundColor: "#121212",
            color: "#fff"
          }}
        >
          <h3 className="text-center mb-3">💳 Payment</h3>

          <div
            style={{
              backgroundColor: "#1e1e1e",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "20px"
            }}
          >
            <p><strong>🎬 Movie:</strong> {state.movie}</p>
            <p><strong>🏢 Theatre:</strong> {state.theatre}</p>
            <p><strong>⏰ Show Time:</strong> {state.time}</p>
            <p><strong>💺 Seats:</strong> {state.seats.join(", ")}</p>

            <hr style={{ borderColor: "#333" }} />

            <h4 className="text-success text-center">
              Total ₹{state.price}
            </h4>
          </div>

          <Button
            variant="success"
            className="w-100"
            style={{
              padding: "12px",
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "8px"
            }}
            disabled={loading}
            onClick={handlePayment}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              "Pay Securely"
            )}
          </Button>

          <p
            className="text-center mt-3"
            style={{ fontSize: "12px", color: "#aaa" }}
          >
            🔒 100% Secure Payment
          </p>
        </Card>
      </Container>
    </div>
  );
};

export default Payment;