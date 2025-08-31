# FurryHub Frontend

React.js frontend for the FurryHub Pet Service Booking Platform.

## Features

- **Modern React 18** with functional components and hooks
- **Authentication System** with JWT token management
- **Pet Management** - Add, edit, delete pets
- **Service Booking** - Book various pet services
- **Booking History** - View and manage bookings
- **AI Chatbot** - Get pet care advice
- **Responsive Design** - Works on all devices
- **Dark Mode** - Toggle between light and dark themes

## Technology Stack

- React 18.2.0
- React Router 6.14.1
- Bootstrap 5.3.0
- React Bootstrap 2.8.0
- Axios 1.4.0
- React Toastify 9.1.3

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js
│   ├── ProtectedRoute.js
│   ├── Chatbot.js
│   ├── Loading.js
│   ├── ServiceCard.js
│   └── PetCard.js
├── pages/               # Page components
│   ├── LandingPage.js
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── Dashboard.js
│   ├── PetManagement.js
│   ├── ServiceBooking.js
│   └── BookingHistory.js
├── services/            # API services
│   ├── api.js
│   ├── authService.js
│   ├── petService.js
│   ├── serviceService.js
│   ├── bookingService.js
│   └── chatbotService.js
├── context/             # React context
│   └── AuthContext.js
├── App.js              # Main app component
├── App.css             # Global styles
└── index.js            # Entry point
```

## API Configuration

The frontend is configured to connect to the Spring Boot backend at `http://localhost:8080/api`.

To change the API base URL, update the `API_BASE_URL` constant in `src/services/api.js`.

## Features Overview

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Automatic token refresh

### Pet Management
- Add new pets with detailed information
- Edit existing pet profiles
- Delete pets
- View all pets in dashboard

### Service Booking
- Browse available services
- Book services for specific pets
- Select date and time
- Add special instructions

### Booking Management
- View all bookings
- Filter by status
- Cancel upcoming bookings
- Track booking history

### AI Chatbot
- 24/7 pet care assistance
- Contextual responses
- Floating chat widget
- Message history

## Styling

The application uses Bootstrap 5 for UI components and custom CSS for styling. The design features:

- Modern, clean interface
- Responsive design
- Consistent color scheme
- Smooth animations
- Professional appearance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
