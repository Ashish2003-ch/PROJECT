import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MovieDetails from "../pages/MovieDetails";
import TheatreSelection from "../pages/TheatreSelection";
import SeatSelection from "../pages/SeatSelection";
import BookingSummary from "../pages/BookingSummary";
import Payment from "../pages/Payment";
import Success from "../pages/Success";
import PrivateRoute from "../components/PrivateRoute";

const AppRoutes = ({ search }) => {
  return (
    <Routes>
      <Route path="/" element={<Home search={search} />} />

      <Route path="/movie/:id" element={<MovieDetails />} />

      <Route
        path="/theatres/:id"
        element={
          <PrivateRoute>
            <TheatreSelection />
          </PrivateRoute>
        }
      />

      <Route
        path="/seats/:id"
        element={
          <PrivateRoute>
            <SeatSelection />
          </PrivateRoute>
        }
      />

      <Route
        path="/summary"
        element={
          <PrivateRoute>
            <BookingSummary />
          </PrivateRoute>
        }
      />

      <Route
        path="/payment"
        element={
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        }
      />

      <Route
        path="/success"
        element={
          <PrivateRoute>
            <Success />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
