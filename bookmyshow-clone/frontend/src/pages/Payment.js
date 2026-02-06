import { Container, Button, Card } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useLocation();   // 👈 summary se aa raha data

  const handlePayment = async () => {
    const res = await loadRazorpay();
    if (!res) {
      alert("Razorpay SDK failed");
      return;
    }

    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag",
      amount: state.price * 100,   // ✅ dynamic amount
      currency: "INR",
      name: "BookMyShow Clone",
      description: "Movie Ticket",

      handler: function () {
        navigate("/success", { state });   // ✅ success ko bhi data bhej
      },

      theme: { color: "#dc3545" },
    };

    new window.Razorpay(options).open();
  };

  return (
    <Container className="mt-5 pt-5 d-flex justify-content-center">
      <Card className="p-4 shadow text-center" style={{ width: "350px" }}>
        <h4>Total Amount</h4>

        {/* ✅ Dynamic price */}
        <h2 className="text-danger">₹{state.price}</h2>

        <Button variant="danger" onClick={handlePayment}>
          Pay Now
        </Button>
      </Card>
    </Container>
  );
};

export default Payment;
