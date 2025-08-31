import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import serviceService from '../services/serviceService';
import petService from '../services/petService';
import bookingService from '../services/bookingService';
import ServiceCard from '../components/ServiceCard';
import Loading from '../components/Loading';
import { toast } from 'react-toastify';

const ServiceBooking = () => {
  const [services, setServices] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    petId: '',
    serviceId: '',
    bookingDate: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [servicesResponse, petsResponse] = await Promise.all([
        serviceService.getServices(),
        petService.getPets()
      ]);

      setServices(servicesResponse.data);
      setPets(petsResponse.data);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setBookingData({
      ...bookingData,
      serviceId: service.id
    });
    setShowBookingModal(true);
  };

  const handleCloseModal = () => {
    setShowBookingModal(false);
    setSelectedService(null);
    setError('');
    setBookingData({
      petId: '',
      serviceId: '',
      bookingDate: '',
      notes: ''
    });
  };

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (pets.length === 0) {
      setError('Please add a pet first before booking a service.');
      setSubmitting(false);
      return;
    }

    try {
      const bookingPayload = {
        ...bookingData,
        petId: parseInt(bookingData.petId),
        serviceId: parseInt(bookingData.serviceId),
        bookingDate: new Date(bookingData.bookingDate).toISOString()
      };

      await bookingService.createBooking(bookingPayload);
      toast.success('Service booked successfully!');
      handleCloseModal();
      navigate('/bookings');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to book service');
    } finally {
      setSubmitting(false);
    }
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (loading) return <Loading message="Loading services..." />;

  return (
    <Container style={{ marginTop: '100px' }}>
      <Row className="mb-4">
        <Col>
          <h1>Book a Service</h1>
          <p className="text-muted">Choose from our range of professional pet services.</p>
        </Col>
      </Row>

      {pets.length === 0 ? (
        <Row>
          <Col>
            <Alert variant="warning">
              <Alert.Heading>No Pets Found</Alert.Heading>
              <p>You need to add at least one pet before booking a service.</p>
              <Button variant="primary" onClick={() => navigate('/pets')}>
                Add Your Pet
              </Button>
            </Alert>
          </Col>
        </Row>
      ) : (
        <Row>
          {services.map(service => (
            <Col lg={3} md={6} className="mb-4" key={service.id}>
              <ServiceCard 
                service={service} 
                onClick={handleServiceSelect}
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            Book {selectedService?.name}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {selectedService && (
              <Card className="mb-4">
                <Card.Body>
                  <Row>
                    <Col md={8}>
                      <h5>{selectedService.name}</h5>
                      <p className="text-muted mb-2">{selectedService.description}</p>
                      <p className="mb-0">
                        <strong>Duration:</strong> {selectedService.duration}
                      </p>
                    </Col>
                    <Col md={4} className="text-end">
                      <h4 className="text-primary">
                        {selectedService.price > 0 ? `$${selectedService.price}` : 'Free'}
                      </h4>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            <Form.Group className="mb-3">
              <Form.Label>Select Pet *</Form.Label>
              <Form.Select
                name="petId"
                value={bookingData.petId}
                onChange={handleChange}
                required
              >
                <option value="">Choose your pet</option>
                {pets.map(pet => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name} ({pet.type} - {pet.breed})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Preferred Date & Time *</Form.Label>
              <Form.Control
                type="datetime-local"
                name="bookingDate"
                value={bookingData.bookingDate}
                onChange={handleChange}
                min={getMinDate()}
                required
              />
              <Form.Text className="text-muted">
                Select your preferred date and time for the service.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Special Instructions</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={bookingData.notes}
                onChange={handleChange}
                placeholder="Any special requirements or instructions for the service provider..."
              />
            </Form.Group>

            {selectedService && selectedService.price > 0 && (
              <Alert variant="info">
                <strong>Total Cost:</strong> ${selectedService.price}
                <br />
                <small>Payment will be collected at the time of service.</small>
              </Alert>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Booking...
                </>
              ) : (
                'Confirm Booking'
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default ServiceBooking;
