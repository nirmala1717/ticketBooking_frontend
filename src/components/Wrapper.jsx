import React from "react";
import { Link } from "react-router-dom";

const Wrapper = ({ token, handleLogout, children }) => {

  const logout = () => {
    handleLogout();
  };

  return (
    <div>

      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between">

        <h1 className="font-bold text-lg">
          Bus Booking
        </h1>

        <div className="flex gap-4">

          {/* Home / Buses */}
          <Link to="/">Buses</Link>

          {token ? (
            <>
              <Link to="/my-bookings">My Bookings</Link>

              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="bg-green-500 px-3 py-1 rounded">
                Login
              </button>
            </Link>
          )}

        </div>

      </nav>

      {/* Page content */}
      <main className="p-6">
        {children}
      </main>

    </div>
  );
};

export default Wrapper;
