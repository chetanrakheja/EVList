import mongoose from 'mongoose';
import User from '../models/User';
import Charger from '../models/Charger';
import Booking from '../models/Booking';
import bcrypt from 'bcryptjs';

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/evlist');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Charger.deleteMany({});
    await Booking.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create dummy users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const user1 = await User.create({
      email: 'john.doe@example.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+91-9876543210',
      userType: 'user',
      isVerified: true,
      address: {
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        country: 'India',
        coordinates: {
          lat: 19.0760,
          lng: 72.8777
        }
      },
      rating: 4.5,
      totalReviews: 12
    });

    const host1 = await User.create({
      email: 'sarah.host@example.com',
      password: hashedPassword,
      firstName: 'Sarah',
      lastName: 'Johnson',
      phone: '+91-9876543211',
      userType: 'host',
      isVerified: true,
      address: {
        street: '456 Park Avenue',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400002',
        country: 'India',
        coordinates: {
          lat: 19.0760,
          lng: 72.8777
        }
      },
      rating: 4.8,
      totalReviews: 25
    });

    const admin1 = await User.create({
      email: 'admin@evlist.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      phone: '+91-9876543212',
      userType: 'admin',
      isVerified: true,
      address: {
        street: '789 Admin Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400003',
        country: 'India',
        coordinates: {
          lat: 19.0760,
          lng: 72.8777
        }
      },
      rating: 5.0,
      totalReviews: 50
    });

    console.log('👥 Created dummy users');

    // Create dummy chargers
    const charger1 = await Charger.create({
      host: host1._id,
      name: 'Fast Charging Station - Bandra',
      description: 'High-speed EV charging station located in the heart of Bandra. Perfect for quick charging during shopping or dining.',
      chargerType: 'Type 2',
      powerOutput: 22,
      connectorType: ['Type 2', 'CCS'],
      pricePerHour: 150,
      pricePerKWh: 25,
      isAvailable: true,
      location: {
        address: 'Bandra West, Near Bandra Station',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400050',
        country: 'India',
        coordinates: {
          lat: 19.0596,
          lng: 72.8295
        }
      },
      photos: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400',
        'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400'
      ],
      amenities: ['Parking', 'Restroom', 'Coffee Shop', 'WiFi'],
      operatingHours: {
        open: '06:00',
        close: '22:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      rating: 4.7,
      totalReviews: 18,
      totalBookings: 45
    });

    const charger2 = await Charger.create({
      host: host1._id,
      name: 'Premium Charger - Andheri',
      description: 'Premium EV charging experience with fast charging capabilities. Located in a secure parking area.',
      chargerType: 'CCS',
      powerOutput: 50,
      connectorType: ['CCS', 'CHAdeMO'],
      pricePerHour: 200,
      pricePerKWh: 30,
      isAvailable: true,
      location: {
        address: 'Andheri West, Metro Station Parking',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400058',
        country: 'India',
        coordinates: {
          lat: 19.1197,
          lng: 72.8464
        }
      },
      photos: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400'
      ],
      amenities: ['Secure Parking', '24/7 Access', 'Security Guard'],
      operatingHours: {
        open: '00:00',
        close: '23:59',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      rating: 4.9,
      totalReviews: 32,
      totalBookings: 78
    });

    const charger3 = await Charger.create({
      host: admin1._id,
      name: 'Tesla Supercharger - Juhu',
      description: 'Tesla Supercharger station with ultra-fast charging. Compatible with all Tesla models.',
      chargerType: 'Tesla',
      powerOutput: 150,
      connectorType: ['Tesla'],
      pricePerHour: 300,
      pricePerKWh: 40,
      isAvailable: true,
      location: {
        address: 'Juhu Beach Road, Near JW Marriott',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400049',
        country: 'India',
        coordinates: {
          lat: 19.0996,
          lng: 72.8347
        }
      },
      photos: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400'
      ],
      amenities: ['Beach View', 'Restaurant', 'Valet Parking'],
      operatingHours: {
        open: '07:00',
        close: '23:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      rating: 4.8,
      totalReviews: 28,
      totalBookings: 65
    });

    console.log('🔌 Created dummy chargers');

    // Create dummy bookings
    const booking1 = await Booking.create({
      user: user1._id,
      charger: charger1._id,
      host: host1._id,
      startTime: new Date('2024-01-15T10:00:00Z'),
      endTime: new Date('2024-01-15T12:00:00Z'),
      duration: 2,
      totalAmount: 300,
      commission: 45,
      hostAmount: 255,
      status: 'completed',
      paymentStatus: 'completed',
      razorpayOrderId: 'order_dummy_1',
      razorpayPaymentId: 'pay_dummy_1',
      rating: 5,
      review: 'Excellent charging station! Very fast and convenient location.'
    });

    const booking2 = await Booking.create({
      user: user1._id,
      charger: charger2._id,
      host: host1._id,
      startTime: new Date('2024-01-20T14:00:00Z'),
      endTime: new Date('2024-01-20T15:00:00Z'),
      duration: 1,
      totalAmount: 200,
      commission: 30,
      hostAmount: 170,
      status: 'confirmed',
      paymentStatus: 'completed',
      razorpayOrderId: 'order_dummy_2',
      razorpayPaymentId: 'pay_dummy_2'
    });

    console.log('📅 Created dummy bookings');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Dummy Data Summary:');
    console.log(`👥 Users: ${await User.countDocuments()}`);
    console.log(`🔌 Chargers: ${await Charger.countDocuments()}`);
    console.log(`📅 Bookings: ${await Booking.countDocuments()}`);
    
    console.log('\n🔑 Test Credentials:');
    console.log('User: john.doe@example.com / password123');
    console.log('Host: sarah.host@example.com / password123');
    console.log('Admin: admin@evlist.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData();
