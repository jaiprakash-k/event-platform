const jwt = require('jsonwebtoken');
const Attendee = require('../models/Attendee');

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new Error();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const attendee = await Attendee.findOne({ _id: decoded.id });

    if (!attendee) {
      throw new Error();
    }

    req.attendee = attendee;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Please authenticate' });
  }
};

const isAdmin = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new Error();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const attendee = await Attendee.findOne({ _id: decoded.id });

    if (!attendee || !attendee.isAdmin) {
      throw new Error();
    }

    req.attendee = attendee;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Access denied' });
  }
};

module.exports = {
  isAuthenticated,
  isAdmin
};
