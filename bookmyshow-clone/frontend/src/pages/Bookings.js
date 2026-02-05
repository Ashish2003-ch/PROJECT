import { Container } from "react-bootstrap";

const Bookings = () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  return (
    <Container className="mt-5 pt-5">
      <h3>Your Bookings</h3>

      {bookings.length === 0 && <p>No bookings yet</p>}

      {bookings.map((b, i) => (
        <div key={i} className="border p-3 mb-2">
          {b.movie}
        </div>
      ))}
    </Container>
  );
};

export default Bookings;
