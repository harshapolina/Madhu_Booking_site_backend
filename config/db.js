const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.error(`\n======================================================`);
    console.error(`🚨 CRITICAL ERROR: NO MONGODB RUNNING!`);
    console.error(`You are trying to connect to 'localhost:27017' but MongoDB is not installed or running on your machine.`);
    console.error(`To fix this instantly:`);
    console.error(`1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.`);
    console.error(`2. Create a Free Cluster and click 'Connect'.`);
    console.error(`3. Copy the Connection String (URI).`);
    console.error(`4. Paste it into backend/.env as MONGODB_URI=your_connection_string`);
    console.error(`5. Restart this server.`);
    console.error(`======================================================\n`);
    process.exit(1);
  }
};

module.exports = connectDB;
