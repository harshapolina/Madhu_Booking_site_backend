const Booking = require('../models/Booking');
const Expert = require('../models/Expert');
const asyncHandler = require('../middleware/asyncHandler');

const createBooking = asyncHandler(async (req, res) => {
  const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

  if (!expertId || !name || !email || !phone || !date || !timeSlot) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  // Find expert to ensure valid ID and slot availability
  const expert = await Expert.findById(expertId);
  if (!expert) {
    res.status(404);
    throw new Error('Expert not found');
  }

  // Check if the slot actually exists in the expert's availableSlots
  const dateObj = expert.availableSlots.find(slot => slot.date === date);
  if (!dateObj || !dateObj.slots.includes(timeSlot)) {
    res.status(400);
    throw new Error('Selected time slot is not available');
  }

  // Create booking. This will throw an error if compound index (expertId, date, timeSlot) is violated
  const booking = await Booking.create({
    expertId,
    name,
    email,
    phone,
    date,
    timeSlot,
    notes,
  });

  // Remove the booked slot from the expert's availableSlots
  dateObj.slots = dateObj.slots.filter(s => s !== timeSlot);
  await expert.save();

  // Emit socket event to notify clients of slot change
  if (req.io) {
    req.io.emit('slotBooked', {
      expertId,
      date,
      timeSlot,
    });
  }

  res.status(201).json(booking);
});

const getBookings = asyncHandler(async (req, res) => {
  const { email } = req.query;

  const query = email ? { email } : {};

  const bookings = await Booking.find(query)
    .populate('expertId', 'name image category')
    .sort({ createdAt: -1 });

  res.json(bookings);
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!['Pending', 'Confirmed', 'Completed'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status');
  }

  const booking = await Booking.findById(req.params.id);

  if (booking) {
    booking.status = status;
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
});

module.exports = { createBooking, getBookings, updateBookingStatus };
