import React from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>
        <p>⭐ {movie.vote_average}</p>

        <Button
          variant="danger"
          className="mt-auto"
          onClick={() => navigate(`/movie/${movie.id}`)}
        >
          Book Tickets
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
