# EVList - EV Charger Sharing Platform

A comprehensive marketplace platform that connects EV charger hosts with EV owners, enabling private charger sharing for a fee.

## 🚗 Features

### For Hosts (Charger Owners)
- **List Chargers**: Add private EV chargers with detailed specifications
- **Manage Bookings**: Handle reservations, availability, and pricing
- **Earn Money**: Generate income from your charging infrastructure
- **Dashboard**: Monitor usage, earnings, and charger status

### For Users (EV Owners)
- **Find Chargers**: Discover nearby chargers with real-time availability
- **Book & Pay**: Reserve time slots and pay securely through the platform
- **Rate & Review**: Share experiences and build community trust
- **Map Integration**: Visual location-based search and navigation

### Platform Features
- **Commission System**: Platform earns from each transaction
- **Secure Payments**: Stripe integration for safe transactions
- **Real-time Updates**: Live availability and booking management
- **User Verification**: Trust and safety measures for all users

## 🏗️ Architecture

- **Frontend**: React + TypeScript with Material-UI
- **Backend**: Node.js + Express + MongoDB
- **Payment**: Razorpay integration
- **Maps**: Leaflet for location services
- **Authentication**: JWT-based user management

## 📁 Project Structure

```
EVList/
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
├── docs/             # API documentation and schemas
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB
- Razorpay account

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Configure environment variables
npm run dev           # Start development server
```

### Frontend Setup
```bash
cd frontend
npm install
npm start             # Start React development server
```

## 🔧 Environment Variables

Create `.env` files in both frontend and backend directories:

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/evlist
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## 📱 Core Pages

1. **Landing Page** - Platform overview and search
2. **Authentication** - Login/Register for hosts and users
3. **Host Dashboard** - Manage chargers and bookings
4. **Search & Map** - Find available chargers
5. **Charger Details** - View specs, photos, and book
6. **User Profile** - Manage bookings and preferences
7. **Admin Panel** - Platform management and analytics

## 💰 Business Model

- **Commission**: Platform takes 10-15% of each transaction
- **Subscription**: Optional premium features for hosts
- **Verification**: Paid verification services for enhanced trust

## 🔒 Security Features

- JWT authentication
- Password encryption
- Input validation
- Rate limiting
- Secure payment processing

## 🚀 Deployment

The application can be deployed to:
- **Frontend**: Vercel, Netlify, or AWS S3
- **Backend**: Heroku, AWS EC2, or DigitalOcean
- **Database**: MongoDB Atlas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

For support and questions, please open an issue in the repository.
