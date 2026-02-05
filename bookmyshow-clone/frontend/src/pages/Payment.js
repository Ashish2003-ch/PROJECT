import { Container, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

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

  const handlePayment = async () => {
    const res = await loadRazorpay();

    if (!res) {
      alert("Razorpay SDK failed");
      return;
    }

    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag",
      amount: 30000,
      currency: "INR",
      name: "BookMyShow Clone",
      description: "Movie Ticket",

      handler: function () {
        navigate("/success");
      },

      theme: {
        color: "#dc3545",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <Container className="mt-5 pt-5 d-flex justify-content-center">
      <Card className="p-4 shadow text-center" style={{ width: "350px" }}>
        <h4>Total Amount</h4>
        <h2 className="text-danger">₹300</h2>

        <Button variant="danger" onClick={handlePayment}>
          Pay Now
        </Button>
      </Card>
    </Container>
  );
};

export default Payment;
