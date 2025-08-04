import { Card, Modal, Button, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { useState } from 'react';

export default function WorkoutCard({ workout, onUpdate }) {
  const { _id, name, duration, status } = workout;

  const [showModal, setShowModal] = useState(false);
  const [updatedName, setUpdatedName] = useState(name);
  const [updatedDuration, setUpdatedDuration] = useState(duration);

  function markComplete(id) {
    fetch(`https://fitnessapi-ce9g.onrender.com/workouts/completeWorkoutStatus/${id}`, {
      method: 'PATCH',
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(() => {
        Swal.fire({ icon: "success", title: "Workout Completed" });
        onUpdate();
      })
      .catch(err => console.error("Complete error:", err));
  }

  function deleteWorkout(id) {
    fetch(`https://fitnessapi-ce9g.onrender.com/workouts/deleteWorkout/${id}`, {
      method: 'DELETE',
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(() => {
        Swal.fire({ icon: "success", title: "Workout Deleted" });
        onUpdate();
      })
      .catch(err => console.error("Delete error:", err));
  }

  function updateWorkout(e) {
    e.preventDefault();
    fetch(`https://fitnessapi-ce9g.onrender.com/workouts/updateWorkout/${_id}`, {
      method: 'PATCH',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({
        name: updatedName,
        duration: updatedDuration
      })
    })
      .then(res => res.json())
      .then(() => {
        Swal.fire({ icon: "success", title: "Workout Updated" });
        setShowModal(false);
        onUpdate();
      })
      .catch(err => console.error("Update error:", err));
  }

  return (
    <>
      <Card>
        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Text><strong>Duration:</strong> {duration}</Card.Text>
          <Card.Text><strong>Status:</strong> {status || "Not Completed"}</Card.Text>
        </Card.Body>
        <Card.Footer className="d-flex justify-content-between">
          <button className="btn btn-success btn-sm" onClick={() => markComplete(_id)}>Mark Complete</button>
          <button className="btn btn-warning btn-sm" onClick={() => setShowModal(true)}>Edit</button>
          <button className="btn btn-danger btn-sm" onClick={() => deleteWorkout(_id)}>Delete</button>
        </Card.Footer>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Workout</Modal.Title>
        </Modal.Header>
        <Form onSubmit={updateWorkout}>
          <Modal.Body>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" value={updatedName} onChange={e => setUpdatedName(e.target.value)} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Duration</Form.Label>
              <Form.Control type="text" value={updatedDuration} onChange={e => setUpdatedDuration(e.target.value)} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Save Changes</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
