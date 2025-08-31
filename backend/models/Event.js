const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Conference', 'Workshop', 'Seminar', 'Networking', 'Other'],
    required: true
  },
  agenda: [{
    time: Date,
    title: String,
    description: String,
    speaker: { type: mongoose.Schema.Types.ObjectId, ref: 'Speaker' }
  }],
  venue: {
    name: String,
    address: String,
    city: String,
    country: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  tickets: [{
    type: {
      type: String,
      enum: ['Early Bird', 'Regular', 'VIP', 'Student'],
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    available: {
      type: Number,
      required: true
    }
  }],
  sponsors: [{
    name: String,
    logo: String,
    level: {
      type: String,
      enum: ['Platinum', 'Gold', 'Silver', 'Bronze']
    }
  }],
  gallery: [{
    type: String, // URL to image/video
    mediaType: {
      type: String,
      enum: ['image', 'video']
    }
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled', 'completed'],
    default: 'draft'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save
EventSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Event", EventSchema);