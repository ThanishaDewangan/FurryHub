FurryHub - Pet Service Booking Platform

Quick Setup
Prerequisites
Java 11+

Node.js 16+

Maven 3.6+

1. Start Backend
bash
cd FurryHubBackend
mvn spring-boot:run
Backend running at: http://localhost:8080

2. Start Frontend
bash
cd FurryHub-Frontend
npm install
npm start
Frontend running at: http://localhost:3000

3. Test Application
Open http://localhost:3000

Register new account or use demo: demo@furryhub.com / demo123

Add pets, book services, try AI chatbot

 Features
User Authentication - JWT-based login/register

Pet Management - Add, edit, delete pet profiles

Service Booking - Book grooming, vet, training services

Booking History - View and manage all bookings

AI Chatbot - Get pet care advice

Responsive Design - Works on all devices

Dark Mode - Toggle theme

API Access
Main API: http://localhost:8080/api

Database Console: http://localhost:8080/h2-console

URL: jdbc:h2:mem:furryhub

User: sa | Pass: password

Tech Stack
Frontend: React 18, Bootstrap 5, Axios, JWT
Backend: Spring Boot, Spring Security, JPA, H2
Features: AI Chatbot, Dark Mode, Responsive UI

Key Functionality
Register/Login → JWT authentication

Add Pets → Manage pet profiles

Book Services → Choose service, pet, date/time

View Bookings → Track booking history

AI Chat → Get pet care tips

Dark Mode → Toggle theme

Troubleshooting
Backend issues:

bash
# Check Java version
java -version

# Kill port 8080 process
lsof -ti:8080 | xargs kill -9

# Clean rebuild
mvn clean install
Frontend issues:

bash
# Check Node version  
node --version

# Clean install
rm -rf node_modules && npm install
Demo Flow
Open http://localhost:3000

Click "Register" → Create account

Add a pet (Dashboard → Add New Pet)

Book a service (Book Service → Select service → Choose pet)

View booking (My Bookings)

Try AI chatbot (bottom-right icon)

vedio link : https://drive.google.com/file/d/1RYmTsOTbHt55GG0F6SJBYYJ7u5LnYBcv/view?usp=sharing
