import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "../components/MovieCard";
import { fetchPopularMovies } from "../utils/api";

const Home = ({ search }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchPopularMovies().then((data) => {
      setMovies(data);
    });
  }, []);

  return (
    <Container className="mt-4">
      <Row>
        {movies
          .filter((m) => {
            if (!search) return true;

            return m.title
              .toLowerCase()
              .startsWith(search.toLowerCase());
          })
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

