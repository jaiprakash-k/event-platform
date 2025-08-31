const mongoose = require("mongoose");

const attendeeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  phone: {
    type: String
  },
  password: {
    type: String,
    required: true
  },
  profile: {
    organization: String,
    jobTitle: String,
    bio: String,
    photo: String,
    dietaryRequirements: String,
    specialNeeds: String
  },
  socialMedia: {
    linkedin: String,
    twitter: String
  },
  events: [{
    event: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Event" 
    },
    status: {
      type: String,
      enum: ['registered', 'attended', 'cancelled'],
      default: 'registered'
    },
    registrationDate: {
      type: Date,
      default: Date.now
    }
  }],
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    categories: [{
      type: String,
      enum: ['Conference', 'Workshop', 'Seminar', 'Networking', 'Other']
    }]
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
attendeeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Attendee", attendeeSchema);