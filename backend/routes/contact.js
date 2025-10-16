const express = require("express");
const Agent = require("../models/Agent");
const Contact = require("../models/Contact");
const auth = require('../middleware/auth');

const router = express.Router();

// ✅ Dashboard Route — show agents and their distributed contacts
router.get("/dashboard", async (req, res) => {
  try {
    const agents = await Agent.find();
    const data = [];

    for (let agent of agents) {
      const contacts = await Contact.find({ agent: agent._id });
      data.push({
        agentId: agent._id,
        name: agent.name,
        email: agent.email,
        totalContacts: contacts.length,
        contacts,
      });
    }

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching dashboard data" });
  }
});

//Delete contact
router.delete("/:id", auth, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});
module.exports = router;
