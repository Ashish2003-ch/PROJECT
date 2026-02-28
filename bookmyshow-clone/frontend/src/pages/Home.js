import { useEffect, useState } from "react";
import { Container, Row, Col, Alert, Spinner } from "react-bootstrap";
import MovieCard from "../components/MovieCard";
import { fetchPopularMovies } from "../utils/api";

const Home = ({ search }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const data = await fetchPopularMovies();
        setMovies(data);
      } catch (err) {
        console.log(err);
        setError("Failed to fetch movies. Try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  if (loading)
    return (
      <div className="mt-5 text-center">
        <Spinner animation="border" variant="danger" />
      </div>
    );

  if (error)
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );

  return (
    <Container className="mt-4">
      <Row>
        {movies
          .filter((m) =>
            search ? m.title.toLowerCase().startsWith(search.toLowerCase()) : true
          )
          .map((movie) => (
            <Col md={3} key={movie.id} className="mb-4">
              <MovieCard movie={movie} />
            </Col>
          ))}
      </Row>
    </Container>
  );
};

export default Home;