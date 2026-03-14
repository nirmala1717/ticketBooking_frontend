import React, { useState, useEffect } from "react";
import axios from "axios";

const UserBookings = ({ token, userId }) => {

  const [bookings, setBookings] = useState([]);
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {

    const fetchBookings = async () => {

      if (!token || !userId) return;

      try {

        const response = await axios.get(
          `http://localhost:8000/api/user/${userId}/bookings/`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        setBookings(response.data);

      } catch (error) {

        setBookingError(
          error.response?.data?.message || "Failed to fetch bookings"
        );

      }
    };

    fetchBookings();

  }, [userId, token]);

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 p-8">

      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        🎫 My Bookings
      </h2>

      {bookingError && (
        <p className="text-red-500 text-center mb-6">{bookingError}</p>
      )}

      {bookings.length === 0 ? (

        <div className="text-center text-gray-600 text-lg">
          🚫 No bookings found
        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {bookings.map((item) => (

            <div
              key={item.id}
              className="bg-white shadow-lg rounded-2xl p-6 transform transition duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl"
            >

              <h3 className="text-xl font-bold text-blue-600 mb-4">
                🚌 Bus Booking
              </h3>

              <p className="text-gray-700">
                <span className="font-semibold">👤 User:</span> {item.user}
              </p>

              <p className="text-gray-700">
                <span className="font-semibold">🚌 Bus:</span> {item.bus}
              </p>

              <p className="text-gray-700">
                <span className="font-semibold">💺 Seat:</span> {item.seat}
              </p>

              <p className="text-gray-700">
                <span className="font-semibold">⏰ Booking Time:</span>{" "}
                {new Date(item.booking_time).toLocaleString()}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  );
};

export default UserBookings;


