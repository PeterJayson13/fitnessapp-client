import { useState, useContext, useEffect } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import UserContext from '../UserContext';

export default function AddWorkout() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setIsActive(name.trim() !== '' && duration.trim() !== '');
  }, [name, duration]);

  const createWorkout = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    fetch('https://fitnessapi-ce9g.onrender.com/workouts/addWorkout', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ name: name.trim(), duration: duration.trim() })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          Swal.fire({
            icon: "error",
            title: "Failed to Add Workout",
            text: data.message || 'Please try again.'
          });
        } else {
          Swal.fire({ icon: "success", title: "Workout Added" });
          setName('');
          setDuration('');
          navigate("/workouts");
        }
      })
      .catch(err => {
        console.error("AddWorkout error:", err);
        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Something went wrong."
        });
      })
      .finally(() => setIsSubmitting(false));
  };

  if (!user.id) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <h1 className="my-5 text-center">Add Workout</h1>
      <Form onSubmit={createWorkout}>
        <Form.Group className="mb-3">
          <Form.Label>Workout Name:</Form.Label>
          <Form.Control
            type="text"
            placeholder="e.g. Leg Day"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Duration:</Form.Label>
          <Form.Control
            type="text"
            placeholder="e.g. 45 mins"
            value={duration}
            onChange={e => setDuration(e.target.value)}
            required
          />
        </Form.Group>

        <Button
          variant="primary"
          type="submit"
          className="mt-3"
          disabled={!isActive || isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />{" "}
              Submitting...
            </>
          ) : (
            'Submit'
          )}
        </Button>
      </Form>
    </>
  );
}
