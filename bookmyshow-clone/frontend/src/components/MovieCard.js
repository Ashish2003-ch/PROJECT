import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {
  // Optional genre display
  const genreText =
    movie.genre || (movie.genres?.length ? movie.genres.map((g) => g.name).join(", ") : "");

  return (
    <Card
      className="shadow-sm hover-shadow bg-dark text-light"
      style={{ width: "100%", border: "none", borderRadius: "10px" }}
    >
      <Link to={`/movie/${movie.id}`} style={{ position: "relative" }}>
        <Card.Img
          variant="top"
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          style={{ height: "300px", objectFit: "cover", borderRadius: "10px" }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            minHeight: "70px",
            background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
            borderRadius: "0 0 10px 10px",
            padding: "5px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {/* Bold title */}
          {movie.title && (
            <Card.Title
              style={{
                color: "#fff",
                fontSize: "1rem",
                fontWeight: "bold",
                marginBottom: "2px",
              }}
            >
              {movie.title}
            </Card.Title>
          )}

          {/* Optional genre */}
          {genreText && (
            <span style={{ color: "#ccc", fontSize: "0.85rem" }}>{genreText}</span>
          )}
        </div>
      </Link>

      <Card.Body className="p-2">
        <div
          className="d-flex justify-content-between align-items-center mt-2"
          style={{ fontSize: "0.9rem" }}
        >
          {movie.vote_average && <span>⭐ {movie.vote_average.toFixed(1)}</span>}
        </div>
        <Link to={`/movie/${movie.id}`}>
          <Button
            variant="danger"
            size="sm"
            className="mt-2 w-100"
            style={{ borderRadius: "5px" }}
          >
            Book Now
          </Button>
        </Link>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;