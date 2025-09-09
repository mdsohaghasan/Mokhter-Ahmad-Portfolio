const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Event = require("../models/event.model");
const multer = require('multer');


// GET ALL USER API  ==================
const getAllEvent = async (req, res) => {
  try {
    const item = await Event.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneEvent = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Event.findOne(query);
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({ message: "Item Not Found" });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET REGISTER POST API  ==================

const createEvent = async (req, res) => {
  try {
    const newItem = new Event({
      id: uuidv4(),
      title: req.body.title,
      time: req.body.time,
      date: req.body.date,
      image: req.body.image,
      address: req.body.address,
    });
    await newItem.save();
    
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateEvent = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        title: data.title,
        time: data.time,
        date: data.date,
        image: data.image,
        address: data.address,
      },
    };
    const result = await Event.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateEvent = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Event.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Event.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteEvent = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Event.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllEvent, getOneEvent, createEvent,  updateEvent, deleteEvent };
