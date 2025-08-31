const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  attendee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attendee',
    required: true
  },
  ticketType: {
    type: String,
    enum: ['Early Bird', 'Regular', 'VIP', 'Student'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  paymentId: String,
  purchaseDate: {
    type: Date,
    default: Date.now
  },
  qrCode: String,
  checkIn: {
    status: {
      type: Boolean,
      default: false
    },
    timestamp: Date
  }
});

module.exports = mongoose.model("Ticket", TicketSchema);
