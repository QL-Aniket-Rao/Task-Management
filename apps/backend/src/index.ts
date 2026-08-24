import express from 'express';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Prisma Client
const prisma = new PrismaClient();

// Middleware
app.use(express.json());

// Basic Root Route
app.get('/', (req, res) => {
  res.status(200).json({ message: "Welcome to the Backend API!" });
});

// Health Check / Database Connection Test Route
app.get('/health', async (req, res) => {
  try {
    // Attempt a simple query to verify connection
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: "ok", database: "connected successfully" });
  } catch (error) {
    console.error("Database connection failed:", error);
    res.status(500).json({ status: "error", message: "Could not connect to the database" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
