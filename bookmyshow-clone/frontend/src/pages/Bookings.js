import { useEffect, useState } from "react";
import backendApi from "../utils/backendApi";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBookings = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await backendApi.get("/api/bookings/my-bookings", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    try {
      await backendApi.put(
        `/api/bookings/cancel/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBookings((prev) =>
        prev.map((b) =>
          b._id === id ? { ...b, status: "CANCELLED" } : b
        )
      );
    } catch (error) {
      alert("Cancel failed");
    }
  };

  if (!token) {
    return <h3 className="text-center mt-5">Please login</h3>;
  }

  if (loading) {
    return <h3 className="text-center mt-5">Loading bookings...</h3>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🎟 My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b) => (
          <div key={b._id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <h4>{b.movie}</h4>
              <p><strong>Theatre:</strong> {b.theatre}</p>
              <p><strong>Show Time:</strong> {b.showTime}</p>
              <p><strong>Seats:</strong> {b.seats.join(", ")}</p>
              <p><strong>Total:</strong> ₹{b.totalPrice}</p>

              {b.status === "CANCELLED" ? (
                <span className="badge bg-secondary">Cancelled</span>
              ) : (
                <button
                  className="btn btn-outline-danger btn-sm mt-2"
                  onClick={() => handleCancel(b._id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Bookings;