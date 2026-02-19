const express = require("express");
const router = express.Router();

let notes = [];

// Create note
router.post("/", (req, res) => {
   
  console.log("BODY:", req.body);

  const { content } = req.body;

  if (!content || content.trim() === "") {
    return res.status(400).json({ error: "Content required" });
  }

  const note = {
    id: notes.length + 1,
    content: content.trim()
  };

  notes.push(note);
  res.status(201).json(note);
});

// Get all notes
router.get("/", (req, res) => {
  res.json(notes);
});

module.exports = router;
