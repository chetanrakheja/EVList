# EVList Setup Instructions

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend

# Create environment file
cp env.example .env

# Edit .env file with your values:
# - Set a strong JWT_SECRET (at least 32 characters)
# - Add your Razorpay keys (or use dummy values for now)

# Install dependencies
npm install

# Test database connection
npm run test-connection

# If connection works, seed the database with dummy data
npm run seed

# Start the backend
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend

# Create environment file
cp env.example .env

# Edit .env file:
# - Set REACT_APP_API_URL=http://localhost:5000/api
# - Add your Razorpay key

# Install dependencies
npm install

# Start the frontend
npm start
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/evlist
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## 🗄️ Database Setup

Make sure MongoDB is running:
```bash
# Start MongoDB (if not running as a service)
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

## 🧪 Testing

1. **Backend Health Check**: http://localhost:5000/api/health
2. **Frontend**: http://localhost:3000
3. **Connection Test**: Use the test component on the home page
4. **Login**: Use test credentials from the seed data

## 🔑 Test Credentials

After running `npm run seed`:

```
User: john.doe@example.com / password123
Host: sarah.host@example.com / password123
Admin: admin@evlist.com / password123
```

## 📱 Features to Test

1. **Authentication**: Login/Register
2. **Charger Listing**: View dummy chargers
3. **Charger Management**: Add/edit chargers (as host)
4. **Booking System**: Create and manage bookings
5. **Payment Integration**: Razorpay integration (when keys are set)

## 🚨 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env

2. **Port Already in Use**
   - Change PORT in backend .env
   - Update REACT_APP_API_URL in frontend .env

3. **CORS Errors**
   - Backend should handle CORS automatically
   - Check if backend is running on correct port

4. **Authentication Errors**
   - Verify JWT_SECRET is set
   - Check if token is being sent in headers

### Debug Steps:

1. Check browser console for errors
2. Check backend terminal for errors
3. Use the ConnectionTest component to isolate issues
4. Verify environment variables are loaded correctly

## 🎯 Next Steps

1. **Set up Razorpay account** and add real keys
2. **Deploy to production** (Heroku, AWS, etc.)
3. **Add real payment processing**
4. **Implement email notifications**
5. **Add admin dashboard features**
