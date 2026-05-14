const express = require('express');
const router = express.Router();

const mongodb = require('../db/connect');
const ObjectId = require('mongodb').ObjectId;

// GET ALL CONTACTS
router.get('/', async (req, res) => {
  try {
    const result = await mongodb
      .getDb()
      .db('contactsProject')
      .collection('contacts')
      .find();

    result.toArray().then((contacts) => {
      res.setHeader('Content-Type', 'application/json');
      res.status(200).json(contacts);
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// GET CONTACT BY ID
router.get('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const result = await mongodb
      .getDb()
      .db('contactsProject')
      .collection('contacts')
      .findOne({ _id: contactId });

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(result);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE CONTACT
router.post('/', async (req, res) => {
  try {
    const contact = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    const response = await mongodb
      .getDb()
      .db('contactsProject')
      .collection('contacts')
      .insertOne(contact);

    if (response.acknowledged) {
      res.status(201).json(response.insertedId);
    } else {
      res.status(500).json(response.error || 'Some error occurred.');
    }

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE CONTACT
router.put('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const contact = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    const response = await mongodb
      .getDb()
      .db('contactsProject')
      .collection('contacts')
      .replaceOne({ _id: contactId }, contact);

    if (response.modifiedCount > 0) {
      res.status(204).send();
    } else {
      res.status(500).json(response.error || 'Some error occurred.');
    }

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE CONTACT
router.delete('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const response = await mongodb
      .getDb()
      .db('contactsProject')
      .collection('contacts')
      .deleteOne({ _id: contactId });

    if (response.deletedCount > 0) {
      res.status(200).send();
    } else {
      res.status(500).json(response.error || 'Some error occurred.');
    }

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;