const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/database");

const userRouter = require("./routes/user.route");
const programRouter = require("./routes/program.route");
const consultancyRouter = require("./routes/consultancy.route");
const eventRouter = require("./routes/event.route");
const lectureRouter = require("./routes/lecture.route");
const blogRouter = require("./routes/blog.route");
const contactRouter = require("./routes/contact.route");
const podcastRouter = require("./routes/podcast.route");
const galleryRouter = require("./routes/gallery.route");
const bookRouter = require("./routes/book.route");
const liveRouter = require("./routes/live.route");
const quotesRouter = require("./routes/quotes.route");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// home route
app.get("/", (req, res) => {
  res.send("<h1> Hello! Welcome to Express Js Server 5000 Port From Mokhter Ahmad Portfolio, </h1>");
});

app.use("/user", userRouter);

app.use("/program", programRouter);
app.use("/consultancy", consultancyRouter);
app.use("/event", eventRouter);
app.use("/lecture", lectureRouter);
app.use("/blog/", blogRouter);
app.use("/contact", contactRouter);
app.use("/podcast/", podcastRouter);
app.use("/gallery", galleryRouter);
app.use("/book", bookRouter);
app.use("/live", liveRouter);
app.use("/quotes", quotesRouter);

//resource not found
app.use((req, res, next) => {
  res.status(404).json({
    message: "route not found",
  });
});

//server error
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`server is running at http://localhost:${port}`);
});


