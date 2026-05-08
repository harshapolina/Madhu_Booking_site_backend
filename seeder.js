const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Expert = require('./models/Expert');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Booking.deleteMany();
    await Expert.deleteMany();

    const experts = [
      {
        name: 'Dr. Alice Smith',
        category: 'Medical',
        experience: 10,
        rating: 4.8,
        bio: 'Experienced general physician with over 10 years of practice.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
        availableSlots: [
          { date: '2026-05-10', slots: ['09:00 AM', '10:00 AM', '11:00 AM'] },
          { date: '2026-05-11', slots: ['10:00 AM', '02:00 PM'] },
        ]
      },
      {
        name: 'John Doe',
        category: 'Technology',
        experience: 8,
        rating: 4.9,
        bio: 'Senior Software Engineer specializing in React and Node.js.',
        image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=300&h=300',
        availableSlots: [
          { date: '2026-05-10', slots: ['01:00 PM', '03:00 PM', '05:00 PM'] },
          { date: '2026-05-12', slots: ['09:00 AM', '11:00 AM'] },
        ]
      },
      {
        name: 'Sarah Johnson',
        category: 'Business',
        experience: 15,
        rating: 4.7,
        bio: 'Startup advisor and business strategy consultant.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300',
        availableSlots: [
          { date: '2026-05-10', slots: ['10:00 AM', '11:30 AM'] },
          { date: '2026-05-13', slots: ['02:00 PM', '04:00 PM'] },
        ]
      },
      {
        name: 'Michael Chen',
        category: 'Design',
        experience: 6,
        rating: 4.6,
        bio: 'UI/UX Designer helping companies build beautiful products.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300',
        availableSlots: [
          { date: '2026-05-11', slots: ['10:00 AM', '01:00 PM'] },
          { date: '2026-05-14', slots: ['03:00 PM', '05:00 PM'] },
        ]
      }
    ];

    await Expert.insertMany(experts);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();
