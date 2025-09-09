const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Contact = require("../models/contact.model");

// GET ALL USER API  ==================
const getAllContact = async (req, res) => {
  try {
    const item = await Contact.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneContact = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Contact.findOne(query);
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
const createContact = async (req, res) => {
  try {
    const newItem = new Contact({
      id: uuidv4(),
      name: req.body.name,
      phone: req.body.phone,
      subject: req.body.subject,
      message: req.body.message
    });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateContact = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        name: data.name,
        phone: data.phone,
        subject: data.subject,
        message: data.message
      },
    };
    const result = await Contact.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateContact = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Contact.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Item.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteContact = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Contact.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllContact, getOneContact, createContact,  updateContact, deleteContact };
