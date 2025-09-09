const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Quotes = require("../models/quotes.model");

// GET ALL USER API  ==================
const getAllQuotes = async (req, res) => {
  try {
    const item = await Quotes.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneQuotes = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Quotes.findOne(query);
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
const createQuotes = async (req, res) => {
  try {
    const newItem = new Quotes({
      id: uuidv4(),
      url: req.body.url,
      text: req.body.text,
      name: req.body.name,
  });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateQuotes = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        url: data.url,
        text: data.text,
        name: data.name,
      },
    };
    const result = await Quotes.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateQuotes = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Quotes.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Quotes.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteQuotes = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Quotes.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllQuotes, getOneQuotes, createQuotes,  updateQuotes, deleteQuotes };
