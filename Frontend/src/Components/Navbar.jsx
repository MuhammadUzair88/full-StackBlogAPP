// Code by Uzair ✨ - Fully Responsive Navbar
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BaseUrl, post } from "../services/Endpoint";
import { removeUser } from "../redux/AuthSlice";
import toast from "react-hot-toast";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = async () => {
    try {
      const response = await post("/auth/logout");
      if (response.status === 200) {
        dispatch(removeUser());
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid px-4">
        <Link to="/" className="navbar-brand fs-3 fw-bold">
          Code by Uzair
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navCollapse"
          aria-controls="navCollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navCollapse"
        >
          {!user ? (
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link
                  to="/login"
                  className="btn btn-outline-light ms-lg-3 mt-2 mt-lg-0"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          ) : (
            <ul className="navbar-nav align-items-center">
              <li className="nav-item dropdown">
                <div
                  className="nav-link dropdown-toggle p-0 ms-lg-3"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div
                    className="rounded-circle overflow-hidden bg-info"
                    style={{ width: "40px", height: "40px", cursor: "pointer" }}
                  >
                    <img
                      src={`${BaseUrl}/images/${user.profile}`}
                      alt="Profile"
                      className="img-fluid w-100 h-100"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark mt-2">
                  {user.role === "admin" && (
                    <li>
                      <Link className="dropdown-item" to="/dashboard">
                        Dashboard
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link className="dropdown-item" to={`/profile/${user._id}`}>
                      Profile
                    </Link>
                  </li>
                  <li>
                    <span
                      className="dropdown-item"
                      style={{ cursor: "pointer" }}
                      onClick={handleLogout}
                    >
                      Sign Out
                    </span>
                  </li>
                </ul>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
