const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const QRCode = require('qrcode');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/eventPlatform', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// Schema
const EventSchema = new mongoose.Schema({
  name: String,
  date: String,
  venue: String,
  qrCode: String,
});

const Event = mongoose.model("Event", EventSchema);

// Routes
app.post("/events", async (req, res) => {
  try {
    const { name, date, venue } = req.body;
    const qrCode = await QRCode.toDataURL(`${name}-${date}-${venue}`);
    const event = new Event({ name, date, venue, qrCode });
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/events", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Start server
app.listen(4000, () => console.log("✅ Backend running on port 4000"));
