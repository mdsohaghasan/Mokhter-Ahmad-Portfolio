const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Podcast = require("../models/podcast.model");

// GET ALL USER API  ==================
const getAllPodcast = async (req, res) => {
  try {
    const item = await Podcast.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOnePodcast = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Podcast.findOne(query);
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
const createPodcast = async (req, res) => {
  try {
    const newItem = new Podcast({
      id: uuidv4(),
      title: req.body.title,
      lecturer: req.body.lecturer,
      audio: req.body.audio,
      url: req.body.url,
    });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updatePodcast = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        title: req.body.title,
        lecturer: req.body.lecturer,
        audio: req.body.audio,
        url: req.body.url,
      },
    };
    const result = await Podcast.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updatePodcast = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Podcast.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Podcast.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deletePodcast = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Podcast.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllPodcast, getOnePodcast, createPodcast,  updatePodcast, deletePodcast };
