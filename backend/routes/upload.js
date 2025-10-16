const express = require('express');
const router = express.Router();
const multer = require('multer');
const {parse} = require('csv-parse');
const xlsx = require('xlsx');
const fs = require('fs');
const Contact = require('../models/Contact');
const Agent = require('../models/Agent');
const auth = require('../middleware/auth');

// configure multer (memory storage)
const upload = multer({ storage: multer.memoryStorage() });

function parseCsv(buffer) {
  return new Promise((resolve, reject) => {
    parse(buffer.toString(), { columns: true, trim: true }, (err, records) => {
      if (err) return reject(err);
      resolve(records);
    });
  });
}

router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const mimetype = req.file.mimetype;
    const originalName = req.file.originalname.toLowerCase();
    const allowed = ['.csv', '.xlsx', '.xls'];
    if (!allowed.some(ext => originalName.endsWith(ext))) return res.status(400).json({ message: 'Invalid file type' });

    let rows = [];
    if (originalName.endsWith('.csv')) {
      rows = await parseCsv(req.file.buffer);
    } else {
      // xlsx/xls
      const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
    }

    // Validate format: expect columns FirstName, Phone, Notes (case-insensitive)
    const normalized = rows.map(r => ({
      firstName: r.FirstName ?? r.firstname ?? r.first_name ?? r['First Name'] ?? r['first name'] ?? r.firstName ?? '',
      phone: String(r.Phone ?? r.phone ?? r.Number ?? r.number ?? r.phoneNumber ?? '').trim(),
      notes: r.Notes ?? r.notes ?? ''
    }));

    // Filter out invalid rows
    const valid = normalized.filter(r => r.firstName && r.phone);

    if (!valid.length) {
      return res.status(400).json({ 
        message: 'No valid rows found. Expect columns FirstName and Phone.',
        debug: { rows, normalized }
      });
    }

    // Get 5 agents (if there are less than 5 agents, use available agents)
    const agents = await Agent.find().limit(5);
    if (!agents.length) return res.status(400).json({ message: 'No agents available. Create agents first.' });

    // Distribution algorithm: distribute equally among agents; remainder sequentially
    const total = valid.length;
    const k = agents.length; // up to 5
    const base = Math.floor(total / k);
    let remainder = total % k;

    let index = 0;
    const savedContacts = [];

    for (let i = 0; i < k; i++) {
      const assignCount = base + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
      for (let j = 0; j < assignCount; j++) {
        const row = valid[index++];
        const contact = new Contact({ firstName: row.firstName, phone: row.phone, notes: row.notes, agent: agents[i]._id });
        await contact.save();
        savedContacts.push(contact);
      }
    }

    res.json({ message: 'Distributed', total: savedContacts.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'wrong format Server error', err: err.message });
  }
});

module.exports = router;