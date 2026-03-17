import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Profile = () => {

  const [profile, setProfile] = useState({});
  const navigate = useNavigate();

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token = localStorage.getItem("token");
        console.log("Token:", token);
        // console.log("Name:", username);

        const response = await axios.get(
          "http://127.0.0.1:8000/ProfileView",
          {
            headers: {
              Authorization: `Token ${token}`
            }
          }
        );

        setProfile(response.data);

      } catch (error) {
        console.log(error.response?.data);
      }

    };

    fetchProfile();

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Container className="vh-100 d-flex justify-content-center align-items-center">

      <Card style={{ width: "25rem" }}>

        <Card.Body>

          <Card.Title className="text-center mb-4">
            Customer Profile
          </Card.Title>

          <Card.Text>
            <strong>Username:</strong> {profile?.username ?? 'name'}
          </Card.Text>

          <Card.Text>
            <strong>Email:</strong> {profile?.email}
          </Card.Text>

          <Button
            variant="danger"
            className="w-100 mt-3"
            onClick={handleLogout}
          >
            Logout
          </Button>

        </Card.Body>

      </Card>

    </Container>
  );
};

export default Profile;