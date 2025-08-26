const express = require('express');
const Contact = require('../models/Contact');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  const contacts = await Contact.find({ userId: req.userId });
  res.json(contacts);
});

router.post('/', auth, async (req, res) => {
  const contact = await Contact.create({ ...req.body, userId: req.userId });
  res.json(contact);
});

router.put('/:id', auth, async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(contact);
});

router.delete('/:id', auth, async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
