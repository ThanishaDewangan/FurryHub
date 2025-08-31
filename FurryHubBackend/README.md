# FurryHub Backend

Pet Service Booking Platform Backend built with Spring Boot.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Pet Management**: CRUD operations for pet profiles
- **Service Catalog**: Management of available pet services
- **Booking System**: Complete booking lifecycle management
- **AI Chatbot**: Intelligent responses for pet care queries
- **RESTful API**: Clean REST endpoints with proper error handling

## Technology Stack

- Java 11
- Spring Boot 2.7.14
- Spring Security with JWT
- Spring Data JPA
- H2 Database (for development)
- Maven

## API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

### Services
- `GET /api/services` - Get all active services
- `GET /api/services/{id}` - Get service by ID
- `GET /api/services/category/{category}` - Get services by category

### Pets (Authenticated)
- `GET /api/pets` - Get user's pets
- `POST /api/pets` - Add new pet
- `GET /api/pets/{id}` - Get pet details
- `PUT /api/pets/{id}` - Update pet
- `DELETE /api/pets/{id}` - Delete pet

### Bookings (Authenticated)
- `GET /api/bookings` - Get user's bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/{id}` - Get booking details
- `PUT /api/bookings/{id}/cancel` - Cancel booking

### Chatbot
- `POST /api/chatbot/chat` - Get chatbot response

## Running the Application

1. Clone the repository
2. Navigate to the project directory
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
4. The application will start on `http://localhost:8080`

## Database

The application uses H2 in-memory database for development. You can access the H2 console at:
`http://localhost:8080/h2-console`

- JDBC URL: `jdbc:h2:mem:furryhub`
- Username: `sa`
- Password: `password`

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Default Data

The application comes with pre-loaded services:
- Pet Grooming ($50)
- Vet on Call ($80)
- Pet Training ($60)
- Pet Adoption (Free)
