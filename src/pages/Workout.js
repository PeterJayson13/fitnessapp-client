import { useEffect, useState, useContext } from 'react';
import WorkoutCard from '../components/WorkoutCard';
import UserContext from '../UserContext';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Workouts() {
  const { user } = useContext(UserContext);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    fetch('https://fitnessapi-ce9g.onrender.com/workouts/getMyWorkouts', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setWorkouts(Array.isArray(data.workouts) ? data.workouts : []);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setWorkouts([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    fetchData();
  }, []);

  if (!user || !user.id) {
    return (
      <>
        <h1 className="text-center mt-5">You are not logged in</h1>
        <div className="text-center">
          <Link className="btn btn-primary" to="/login">
            Login to View
          </Link>
        </div>
      </>
    );
  }

  if (loading) return <h2 className="text-center mt-5">Loading workouts...</h2>;

  return (
    <>
      <h1 className="text-center mt-5">Your Workouts</h1>
      {workouts.length > 0 ? (
        <Row>
          {workouts.map(workout => (
            <Col key={workout._id} md={4} className="mb-4">
              <WorkoutCard workout={workout} onUpdate={fetchData} />
            </Col>
          ))}
        </Row>
      ) : (
        <h2 className="text-center">No workouts found</h2>
      )}
    </>
  );
}
