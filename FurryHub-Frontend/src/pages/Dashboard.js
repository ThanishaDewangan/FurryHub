import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import petService from '../services/petService';
import bookingService from '../services/bookingService';
import Loading from '../components/Loading';

const Dashboard = () => {
  const [pets, setPets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [petsResponse, bookingsResponse] = await Promise.all([
        petService.getPets(),
        bookingService.getBookings()
      ]);

      setPets(petsResponse.data);
      setBookings(bookingsResponse.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="Loading your dashboard..." />;

  const upcomingBookings = bookings.filter(booking => 
    new Date(booking.bookingDate) > new Date() && booking.status !== 'CANCELLED'
  ).slice(0, 3);

  return (
    <Container style={{ marginTop: '100px' }}>
      <Row className="mb-4">
        <Col>
          <h1>Welcome to your Dashboard!</h1>
          <p className="text-muted">Manage your pets and bookings all in one place.</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col lg={3} md={6} className="mb-3">
          <Card className="stats-card text-white">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div>
                  <div className="stats-number">{pets.length}</div>
                  <div>My Pets</div>
                </div>
                <div className="ms-auto">
                  <i className="fas fa-paw fa-2x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="bg-success text-white">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div>
                  <div className="stats-number">{bookings.length}</div>
                  <div>Total Bookings</div>
                </div>
                <div className="ms-auto">
                  <i className="fas fa-calendar fa-2x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="bg-warning text-white">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div>
                  <div className="stats-number">{upcomingBookings.length}</div>
                  <div>Upcoming</div>
                </div>
                <div className="ms-auto">
                  <i className="fas fa-clock fa-2x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={3} md={6} className="mb-3">
          <Card className="bg-info text-white">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div>
                  <div className="stats-number">
                    {bookings.filter(b => b.status === 'COMPLETED').length}
                  </div>
                  <div>Completed</div>
                </div>
                <div className="ms-auto">
                  <i className="fas fa-check fa-2x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Quick Actions */}
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button as={Link} to="/pets" variant="primary">
                  <i className="fas fa-plus me-2"></i>
                  Add New Pet
                </Button>
                <Button as={Link} to="/booking" variant="success">
                  <i className="fas fa-calendar-plus me-2"></i>
                  Book Service
                </Button>
                <Button as={Link} to="/bookings" variant="info">
                  <i className="fas fa-history me-2"></i>
                  View All Bookings
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* My Pets */}
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">My Pets</h5>
              <Button as={Link} to="/pets" variant="outline-primary" size="sm">
                View All
              </Button>
            </Card.Header>
            <Card.Body>
              {pets.length > 0 ? (
                <div>
                  {pets.slice(0, 3).map(pet => (
                    <div key={pet.id} className="d-flex align-items-center mb-3 pb-2 border-bottom">
                      <div className="me-3">
                        <div 
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                          style={{ width: '40px', height: '40px' }}
                        >
                          <i className="fas fa-paw"></i>
                        </div>
                      </div>
                      <div>
                        <div className="fw-bold">{pet.name}</div>
                        <small className="text-muted">{pet.type} • {pet.breed}</small>
                      </div>
                    </div>
                  ))}
                  {pets.length > 3 && (
                    <small className="text-muted">And {pets.length - 3} more...</small>
                  )}
                </div>
              ) : (
                <div className="text-center text-muted">
                  <i className="fas fa-paw fa-2x mb-2"></i>
                  <p>No pets added yet</p>
                  <Button as={Link} to="/pets" variant="outline-primary" size="sm">
                    Add Your First Pet
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Upcoming Bookings */}
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Upcoming Bookings</h5>
              <Button as={Link} to="/bookings" variant="outline-primary" size="sm">
                View All
              </Button>
            </Card.Header>
            <Card.Body>
              {upcomingBookings.length > 0 ? (
                <div>
                  {upcomingBookings.map(booking => (
                    <div key={booking.id} className="mb-3 pb-2 border-bottom">
                      <div className="fw-bold">{booking.service?.name}</div>
                      <small className="text-muted">
                        {booking.pet?.name} • {new Date(booking.bookingDate).toLocaleDateString()}
                      </small>
                      <div>
                        <span className={`badge bg-${booking.status === 'CONFIRMED' ? 'success' : 'warning'}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted">
                  <i className="fas fa-calendar fa-2x mb-2"></i>
                  <p>No upcoming bookings</p>
                  <Button as={Link} to="/booking" variant="outline-primary" size="sm">
                    Book a Service
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
