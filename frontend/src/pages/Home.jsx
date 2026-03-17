import axios from 'axios';
import { Button, Card } from 'react-bootstrap';
import { useEffect, useState } from 'react';

function Home() {

  const [user, setUser] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {

    axios.get("http://127.0.0.1:8000/ProfileView", {
      headers: {
        Authorization: `Token ${token}`
      }
    })
      .then(res => {
        console.log(res.data);
        setUser(res.data);
      })
      .catch(err => {
        console.log(err);
      });

  }, []);

  return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{user.username}</Card.Title>
        <Card.Text>
          Email: {user.email}
        </Card.Text>
        <Card.Text>
          Customer: {user.is_customer ? "Yes" : "No"}
        </Card.Text>
        <Button variant="primary">Profile</Button>
      </Card.Body>
    </Card>
  )
}

export default Home