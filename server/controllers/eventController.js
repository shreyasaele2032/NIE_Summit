const Event = require("../models/Event");

// CREATE EVENT
exports.createEvent = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // 🔥 DEBUG

    const event = await Event.create({
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      participants: req.body.participants,
      club: req.body.club,
      googleFormLink: req.body.googleFormLink, // 🔥 IMPORTANT
      createdBy: req.user.id,
    });

    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating event" });
  }
};

// GET EVENTS
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events" });
  }
};