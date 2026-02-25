import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const fetchProfile = async () => {
    const token = localStorage.getItem("myToken");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const res = await axios.get(
        "http://localhost:7000/api/user/profile",
        {
          headers: {
            "auth-token": token,
          },
        }
      );

      if (res.data.success) {
        setUser(res.data.data);
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to fetch profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("myToken");
    navigate("/login");
  };

  return (
    <div>
      <h2>My Profile</h2>

      {!user ? (
        <p>Loading profile...</p>
      ) : (
        <div>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p>
            <strong>Joined:</strong>{" "}
            {user?.createdAt
              ? new Date(user.createdAt).toDateString()
              : "N/A"}
          </p>

          <div>
            <button onClick={() => navigate("/tweets")}>
              Go to Tweets
            </button>

            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}