const mongoose = require("mongoose");

const SpeakerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    required: true
  },
  photo: {
    type: String // URL to photo
  },
  expertise: [{
    type: String
  }],
  socialMedia: {
    linkedin: String,
    twitter: String,
    website: String
  },
  events: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Speaker", SpeakerSchema);
