const express = require("express");
const path = require("path");
const notesRouter = require("./routes/notes");

const app = express();

// 🔥 This must come FIRST
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/notes", notesRouter);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
