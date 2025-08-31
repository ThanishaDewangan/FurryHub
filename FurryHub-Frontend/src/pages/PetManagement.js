import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Modal, Form, Alert } from 'react-bootstrap';
import petService from '../services/petService';
import PetCard from '../components/PetCard';
import Loading from '../components/Loading';
import { toast } from 'react-toastify';

const PetManagement = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Dog',
    breed: '',
    age: '',
    weight: '',
    gender: 'Male',
    medicalHistory: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const petTypes = ['Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Hamster', 'Guinea Pig', 'Other'];
  const breeds = {
    Dog: ['Labrador', 'Golden Retriever', 'German Shepherd', 'Bulldog', 'Poodle', 'Beagle', 'Mixed Breed'],
    Cat: ['Persian', 'Siamese', 'Maine Coon', 'British Shorthair', 'Russian Blue', 'Mixed Breed'],
    Bird: ['Parrot', 'Canary', 'Cockatiel', 'Budgie', 'Finch'],
    Other: ['Mixed', 'Unknown']
  };

  useEffect(() => {
    loadPets();
  }, []);

  const loadPets = async () => {
    try {
      const response = await petService.getPets();
      setPets(response.data);
    } catch (error) {
      console.error('Error loading pets:', error);
      toast.error('Failed to load pets');
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (pet = null) => {
    if (pet) {
      setEditingPet(pet);
      setFormData({
        name: pet.name || '',
        type: pet.type || 'Dog',
        breed: pet.breed || '',
        age: pet.age || '',
        weight: pet.weight || '',
        gender: pet.gender || 'Male',
        medicalHistory: pet.medicalHistory || '',
        notes: pet.notes || ''
      });
    } else {
      setEditingPet(null);
      setFormData({
        name: '',
        type: 'Dog',
        breed: '',
        age: '',
        weight: '',
        gender: 'Male',
        medicalHistory: '',
        notes: ''
      });
    }
    setError('');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPet(null);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const petData = {
        ...formData,
        age: formData.age ? parseInt(formData.age) : null,
        weight: formData.weight ? parseFloat(formData.weight) : null
      };

      if (editingPet) {
        await petService.updatePet(editingPet.id, petData);
        toast.success('Pet updated successfully!');
      } else {
        await petService.createPet(petData);
        toast.success('Pet added successfully!');
      }

      handleCloseModal();
      loadPets();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save pet');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (petId) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      try {
        await petService.deletePet(petId);
        toast.success('Pet deleted successfully!');
        loadPets();
      } catch (error) {
        toast.error('Failed to delete pet');
      }
    }
  };

  if (loading) return <Loading message="Loading your pets..." />;

  return (
    <Container style={{ marginTop: '100px' }}>
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h1>My Pets</h1>
            <Button variant="primary" onClick={() => handleShowModal()}>
              <i className="fas fa-plus me-2"></i>
              Add New Pet
            </Button>
          </div>
        </Col>
      </Row>

      {pets.length > 0 ? (
        <Row>
          {pets.map(pet => (
            <Col lg={4} md={6} className="mb-4" key={pet.id}>
              <PetCard 
                pet={pet}
                onEdit={handleShowModal}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      ) : (
        <Row>
          <Col className="text-center py-5">
            <i className="fas fa-paw fa-4x text-muted mb-3"></i>
            <h3 className="text-muted">No pets added yet</h3>
            <p className="text-muted">Add your first pet to get started with FurryHub services.</p>
            <Button variant="primary" onClick={() => handleShowModal()}>
              Add Your First Pet
            </Button>
          </Col>
        </Row>
      )}

      {/* Add/Edit Pet Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingPet ? 'Edit Pet' : 'Add New Pet'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Pet Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter pet name"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Type *</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                  >
                    {petTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Breed</Form.Label>
                  <Form.Select
                    name="breed"
                    value={formData.breed}
                    onChange={handleChange}
                  >
                    <option value="">Select breed</option>
                    {(breeds[formData.type] || breeds.Other).map(breed => (
                      <option key={breed} value={breed}>{breed}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <Form.Select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Age (years)</Form.Label>
                  <Form.Control
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="0"
                    placeholder="Enter age"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Weight (lbs)</Form.Label>
                  <Form.Control
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    min="0"
                    step="0.1"
                    placeholder="Enter weight"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Medical History</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleChange}
                placeholder="Any medical conditions, allergies, or treatments..."
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes about your pet..."
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  {editingPet ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                editingPet ? 'Update Pet' : 'Add Pet'
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default PetManagement;
