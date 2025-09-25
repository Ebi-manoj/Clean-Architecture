import mongoose from 'mongoose';

export async function connectDB(uri: string) {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MONGODB');
  } catch (error) {
    console.log('Error in connecting MONGODB');
    process.exit(1);
  }
}
