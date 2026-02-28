import { Container, Card, Button, Spinner } from "react-bootstrap";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../utils/api";

const theatres = [
  {
    id: 1,
    name: "PVR Cinemas",
    location: "City Mall",
    times: ["10:00 AM", "1:30 PM", "6:00 PM"]
  },
  {
    id: 2,
    name: "INOX",
    location: "Main Market",
    times: ["11:00 AM", "3:00 PM", "9:00 PM"]
  },
  {
    id: 3,
    name: "Carnival Cinemas",
    location: "Highway Plaza",
    times: ["9:30 AM", "2:00 PM", "7:30 PM"]
  }
];

const TheatreSelection = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // movie id
  const { state } = useLocation();

  const [movieName, setMovieName] = useState(state?.movie || "");
  const [loading, setLoading] = useState(false);

  // 🔥 fallback: state nahi aayi toh movie id se fetch
  useEffect(() => {
    if (!movieName) {
      setLoading(true);
      fetchMovieDetails(id)
        .then((data) => {
          setMovieName(data?.title || "");
        })
        .finally(() => setLoading(false));
    }
  }, [id, movieName]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="danger" />
      </div>
    );
  }

  if (!movieName) {
    return <p className="text-center mt-5 text-light">Movie not found</p>;
  }

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "100vh",
        paddingTop: "20px",
        paddingBottom: "40px"
      }}
    >
      <Container>
        <h3 className="text-light mb-4">
          Select Theatre & Showtime
        </h3>
        <h5 className="text-danger mb-4">{movieName}</h5>

        {theatres.map((theatre) => (
          <Card
            key={theatre.id}
            className="mb-3 shadow-sm bg-dark text-light"
            style={{ borderRadius: "10px", border: "none" }}
          >
            <Card.Body>
              <h5>{theatre.name}</h5>
              <p style={{ color: "#ccc" }}>{theatre.location}</p>

              {theatre.times.map((time) => (
                <Button
                  key={time}
                  variant="outline-danger"
                  className="me-2 mb-2"
                  onClick={() =>
                    navigate(`/seats/${id}`, {
                      state: {
                        movie: movieName,
                        theatre: theatre.name,
                        time
                      }
                    })
                  }
                >
                  {time}
                </Button>
              ))}
            </Card.Body>
          </Card>
        ))}
      </Container>
    </div>
  );
};

export default TheatreSelection;