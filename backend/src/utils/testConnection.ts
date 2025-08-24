import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB } from '../config/database';

// Load environment variables
dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔍 Testing backend connection...');
    
    // Test database connection
    await connectDB();
    console.log('✅ Database connection successful');
    
    // Test basic operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📚 Available collections:', collections.map(c => c.name));
    
    const port = process.env.PORT || 5000;
    const baseUrl = `http://localhost:${port}`;
    
    console.log('\n🎉 Backend is ready!');
    console.log(`📱 API will be available at: ${baseUrl}/api`);
    console.log(`🏥 Health check: ${baseUrl}/api/health`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection test failed:', error);
    process.exit(1);
  }
};

testConnection();
