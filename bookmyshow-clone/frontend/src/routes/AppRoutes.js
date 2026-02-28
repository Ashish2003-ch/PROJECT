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
import Bookings from "../pages/Bookings";

const AppRoutes = ({ search }) => {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home search={search} />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/theatres/:id" element={<TheatreSelection />} />
      <Route path="/seats/:id" element={<SeatSelection />} />







      <Route
  path="/my-bookings"
  element={
    <PrivateRoute>
      <Bookings />
    </PrivateRoute>
  }
/>

      {/* BookingSummary is now private */}
      <Route
        path="/summary"
        element={
          <PrivateRoute>
            <BookingSummary />
          </PrivateRoute>
        }
      />

      {/* Payment page remains private */}
      <Route
        path="/payment"
        element={
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        }
      />

      {/* Success page */}
      <Route
        path="/success"
        element={
          <PrivateRoute>
            <Success />
          </PrivateRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Home search={search} />} />
    </Routes>
  );
};

export default AppRoutes;