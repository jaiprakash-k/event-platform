const express = require("express");
const router = express.Router();
const Event = require('../models/Event');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// GET /api/events
router.get("/", async (req, res) => {
  try {
    const { 
      category,
      startDate,
      endDate,
      location,
      status = 'published'
    } = req.query;

    let query = { status };

    if (category) {
      query.category = category;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (location) {
      query['venue.city'] = { $regex: location, $options: 'i' };
    }

    const events = await Event.find(query)
      .populate('agenda.speaker', 'name bio photo')
      .sort({ date: 1 });

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/:id
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('agenda.speaker', 'name bio photo expertise socialMedia');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events (Admin only)
router.post("/", isAdmin, async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/events/:id (Admin only)
router.put("/:id", isAdmin, async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/events/:id (Admin only)
router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events/:id/register
router.post("/:id/register", isAuthenticated, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const { ticketType } = req.body;
    const ticketConfig = event.tickets.find(t => t.type === ticketType);
    
    if (!ticketConfig) {
      return res.status(400).json({ error: 'Invalid ticket type' });
    }

    if (ticketConfig.available === 0) {
      return res.status(400).json({ error: 'Tickets sold out' });
    }

    // Create ticket registration logic here
    // This would typically involve:
    // 1. Creating a new Ticket document
    // 2. Processing payment
    // 3. Updating ticket availability
    // 4. Sending confirmation email
    
    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/:id/attendees (Admin only)
router.get("/:id/attendees", isAdmin, async (req, res) => {
  try {
    const tickets = await Ticket.find({ event: req.params.id })
      .populate('attendee', 'name email phone')
      .select('ticketType status checkIn purchaseDate');
    
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;