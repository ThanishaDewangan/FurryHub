import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import bookingService from '../services/bookingService';
import Loading from '../components/Loading';
import { toast } from 'react-toastify';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await bookingService.getBookings();
      setBookings(response.data);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingService.cancelBooking(bookingId);
        toast.success('Booking cancelled successfully!');
        loadBookings();
      } catch (error) {
        toast.error('Failed to cancel booking');
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      PENDING: { variant: 'warning', text: 'Pending' },
      CONFIRMED: { variant: 'success', text: 'Confirmed' },
      COMPLETED: { variant: 'primary', text: 'Completed' },
      CANCELLED: { variant: 'danger', text: 'Cancelled' }
    };

    const config = statusConfig[status] || { variant: 'secondary', text: status };
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const canCancelBooking = (booking) => {
    const bookingDate = new Date(booking.bookingDate);
    const now = new Date();
    return bookingDate > now && booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED';
  };

  if (loading) return <Loading message="Loading your bookings..." />;

  return (
    <Container style={{ marginTop: '100px' }}>
      <Row className="mb-4">
        <Col>
          <h1>My Bookings</h1>
          <p className="text-muted">View and manage all your service bookings.</p>
        </Col>
      </Row>

      {bookings.length > 0 ? (
        <Row>
          <Col>
            <div className="booking-timeline">
              {bookings.map(booking => (
                <Card key={booking.id} className="booking-item mb-4">
                  <Card.Body>
                    <Row>
                      <Col md={8}>
                        <div className="d-flex align-items-start mb-2">
                          <div className="me-3">
                            <i className={booking.service?.icon || 'fas fa-paw'} style={{ fontSize: '2rem', color: '#2563eb' }}></i>
                          </div>
                          <div>
                            <h5 className="mb-1">{booking.service?.name}</h5>
                            <p className="text-muted mb-2">{booking.service?.description}</p>
                            <div className="mb-2">
                              <strong>Pet:</strong> {booking.pet?.name} ({booking.pet?.type})
                            </div>
                            <div className="mb-2">
                              <strong>Date & Time:</strong> {formatDate(booking.bookingDate)}
                            </div>
                            {booking.notes && (
                              <div className="mb-2">
                                <strong>Notes:</strong> {booking.notes}
                              </div>
                            )}
                          </div>
                        </div>
                      </Col>
                      <Col md={4} className="text-end">
                        <div className="mb-2">
                          {getStatusBadge(booking.status)}
                        </div>
                        <div className="mb-3">
                          <h5 className="text-primary">
                            {booking.totalPrice > 0 ? `$${booking.totalPrice}` : 'Free'}
                          </h5>
                        </div>
                        {canCancelBooking(booking) && (
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            Cancel Booking
                          </Button>
                        )}
                      </Col>
                    </Row>
                  </Card.Body>
                  <Card.Footer className="text-muted">
                    <small>
                      Booked on {formatDate(booking.createdAt)}
                    </small>
                  </Card.Footer>
                </Card>
              ))}
            </div>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col className="text-center py-5">
            <i className="fas fa-calendar fa-4x text-muted mb-3"></i>
            <h3 className="text-muted">No bookings yet</h3>
            <p className="text-muted">Book your first service to see it here.</p>
            <Button variant="primary" href="/booking">
              Book a Service
            </Button>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default BookingHistory;
