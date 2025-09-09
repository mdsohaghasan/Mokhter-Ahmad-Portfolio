const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Consultancy = require("../models/consultancy.model");

// GET ALL USER API  ==================
const getAllConsultancy = async (req, res) => {
  try {
    const item = await Consultancy.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneConsultancy = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Consultancy.findOne(query);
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
const createConsultancy = async (req, res) => {
  try {
    const newItem = new Consultancy({
      id: uuidv4(),
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      category: req.body.category,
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
const updateConsultancy = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        name: data.name,
        phone: data.phone,
        email: data.email,
        category: data.category,
        subject: data.subject,
        message: data.message
      },
    };
    const result = await Consultancy.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateConsultancy = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Consultancy.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Consultancy.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteConsultancy = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Consultancy.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllConsultancy, getOneConsultancy, createConsultancy,  updateConsultancy, deleteConsultancy };
