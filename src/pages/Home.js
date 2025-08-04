import { Button, Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="vh-100 d-flex align-items-center bg-gradient">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8} className="text-center">
            <h1 className="display-4 fw-bold mb-4 text-primary">Welcome to FitTrack</h1>
            <p className="lead mb-5 text-muted">
              Track your workouts, monitor your progress, and stay consistent with your fitness journey. 
              Everything you need to manage your goals is right here.
            </p>

            <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
              <Link to="/workouts" className="btn btn-primary btn-lg px-4 py-2">
                View Workouts
              </Link>
              <Link to="/addWorkout" className="btn btn-outline-dark btn-lg px-4 py-2">
                Add New Workout
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
