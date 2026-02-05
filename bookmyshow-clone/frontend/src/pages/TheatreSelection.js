import { Container, Card, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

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

  return (
    <Container className="mt-5">
      <h3>Select Theatre</h3>

      {theatres.map((theatre) => (
        <Card key={theatre.id} className="mb-3 shadow-sm">
          <Card.Body>
            <h5>{theatre.name}</h5>
            <p>{theatre.location}</p>

            {theatre.times.map((time, index) => (
              <Button
                key={index}
                variant="outline-danger"
                className="me-2 mb-2"
                onClick={() =>
                  navigate(`/seats/${id}`, {
                    state: {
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
  );
};

export default TheatreSelection;
