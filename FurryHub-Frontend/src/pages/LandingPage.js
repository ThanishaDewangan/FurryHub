import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import serviceService from '../services/serviceService';
import ServiceCard from '../components/ServiceCard';

const LandingPage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await serviceService.getServices();
      setServices(response.data);
    } catch (error) {
      console.error('Error loading services:', error);
    }
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "FurryHub made booking my dog's grooming appointment so easy! The service was professional and Max looks amazing.",
      rating: 5,
      service: "Grooming"
    },
    {
      name: "Mike Chen", 
      text: "The vet on call service was a lifesaver when Bella wasn't feeling well. Quick response and excellent care!",
      rating: 5,
      service: "Vet on Call"
    },
    {
      name: "Emily Rodriguez",
      text: "Found my perfect companion through FurryHub's adoption service. The process was smooth and supportive.",
      rating: 5,
      service: "Adoption"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" style={{ marginTop: '76px' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="hero-title">The Furry Friend Ultimate Hub</h1>
              <p className="hero-subtitle">
                Your one-stop platform for all pet services - Grooming, Vet on Call, 
                Training, Adoption, and more!
              </p>
              <div>
                <Button 
                  as={Link} 
                  to="/register" 
                  variant="light" 
                  size="lg" 
                  className="me-3"
                >
                  Get Started
                </Button>
                <Button 
                  as={Link} 
                  to="/login" 
                  variant="outline-light" 
                  size="lg"
                >
                  Sign In
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div style={{ fontSize: '15rem', color: 'rgba(255,255,255,0.1)' }}>
                <i className="fas fa-paw"></i>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2>Our Services</h2>
              <p className="text-muted">Everything your pet needs, all in one place</p>
            </Col>
          </Row>

          <Row>
            {services.map(service => (
              <Col lg={3} md={6} className="mb-4" key={service.id}>
                <ServiceCard 
                  service={service} 
                  onClick={() => {}} 
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2>Why Choose FurryHub?</h2>
            </Col>
          </Row>

          <Row>
            <Col lg={4} className="mb-4">
              <Card className="text-center border-0 h-100">
                <Card.Body>
                  <div className="service-icon">
                    <i className="fas fa-clock text-success"></i>
                  </div>
                  <Card.Title>24/7 Availability</Card.Title>
                  <Card.Text>
                    Book services anytime, anywhere. Our platform is always available 
                    for your convenience.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} className="mb-4">
              <Card className="text-center border-0 h-100">
                <Card.Body>
                  <div className="service-icon">
                    <i className="fas fa-shield-alt text-info"></i>
                  </div>
                  <Card.Title>Trusted Professionals</Card.Title>
                  <Card.Text>
                    All our service providers are verified, licensed, and experienced 
                    professionals.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} className="mb-4">
              <Card className="text-center border-0 h-100">
                <Card.Body>
                  <div className="service-icon">
                    <i className="fas fa-robot text-warning"></i>
                  </div>
                  <Card.Title>AI Assistant</Card.Title>
                  <Card.Text>
                    Get instant pet care advice from our AI-powered chatbot, 
                    available 24/7.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2>What Our Customers Say</h2>
            </Col>
          </Row>

          <Row>
            {testimonials.map((testimonial, index) => (
              <Col lg={4} className="mb-4" key={index}>
                <Card className="h-100">
                  <Card.Body>
                    <div className="mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="fas fa-star text-warning"></i>
                      ))}
                    </div>
                    <Card.Text>"{testimonial.text}"</Card.Text>
                    <div className="mt-auto">
                      <strong>{testimonial.name}</strong>
                      <br />
                      <small className="text-muted">{testimonial.service}</small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <Container>
          <Row className="text-center">
            <Col>
              <h2>Ready to Get Started?</h2>
              <p className="lead">Join thousands of happy pet parents today!</p>
              <Button 
                as={Link} 
                to="/register" 
                variant="light" 
                size="lg"
              >
                Create Your Account
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default LandingPage;
