import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../utils/api";
import { Container, Row, Col, Button, Spinner } from "react-bootstrap";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const data = await fetchMovieDetails(id);
        console.log("MOVIE DETAILS:", data); // 🔥 DEBUG
        setMovie(data);
      } catch (err) {
        console.error("Error loading movie", err);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  // 🔴 LOADING STATE
  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="danger" />
        <p>Loading movie details...</p>
      </div>
    );
  }

  // 🔴 SAFETY CHECK
  if (!movie || movie.success === false) {
    return <p className="text-center mt-5">Movie not found</p>;
  }

  return (
    <Container className="mt-5">
      <Row>
        <Col md={4}>
          {movie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              className="img-fluid rounded"
              alt={movie.title}
            />
          )}
        </Col>

        <Col md={8}>
          <h2>{movie.title}</h2>
          <p>{movie.overview}</p>
          <p>⭐ Rating: {movie.vote_average}</p>
          <p>Release: {movie.release_date}</p>

          <Button
            variant="danger"
            onClick={() => navigate(`/theatres/${movie.id}`)}
          >
            Book Tickets
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetails;
