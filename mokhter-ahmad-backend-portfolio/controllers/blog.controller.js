const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Blog = require("../models/blog.model");

// GET ALL USER API  ==================
const getAllBlog = async (req, res) => {
  try {
    const item = await Blog.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneBlog = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Blog.findOne(query);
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
const createBlog = async (req, res) => {
  try {
    const newItem = new Blog({
      id: uuidv4(),
      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      url: req.body.url,
      des: req.body.des,
    });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateBlog = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        title: req.body.title,
        author: req.body.author,
        category: req.body.category,
        url: req.body.url,
        des: req.body.des,
      },
    };
    const result = await Blog.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateBlog = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Blog.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Blog.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Blog.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllBlog, getOneBlog, createBlog,  updateBlog, deleteBlog };
