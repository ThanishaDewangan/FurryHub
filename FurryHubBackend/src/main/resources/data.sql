INSERT INTO roles(name) VALUES('ROLE_USER');
INSERT INTO roles(name) VALUES('ROLE_ADMIN');

INSERT INTO services(name, description, price, duration, category, icon, active, created_at, updated_at) VALUES
('Pet Grooming', 'Professional grooming services including bathing, haircut, nail trimming, and ear cleaning', 50.00, '2 hours', 'grooming', 'fas fa-cut', true, NOW(), NOW()),
('Vet on Call', 'Professional veterinary consultation and health check-up at your home', 80.00, '1 hour', 'veterinary', 'fas fa-stethoscope', true, NOW(), NOW()),
('Pet Training', 'Behavioral training and obedience classes for your pet', 60.00, '1.5 hours', 'training', 'fas fa-graduation-cap', true, NOW(), NOW()),
('Pet Adoption', 'Find your perfect companion from our adoption center', 0.00, 'N/A', 'adoption', 'fas fa-heart', true, NOW(), NOW());
