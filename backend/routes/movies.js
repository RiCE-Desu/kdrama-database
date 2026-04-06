const express = require("express");
const router = express.Router();
const db = require("../db");

// validasi status
const validStatus = ["COMPLETE", "PLAN_TO_WATCH", "ONGOING"];


// ✅ CREATE
router.post("/", async (req, res) => {
  try {
    const { title, genre, description, release_year, rating, status, note, poster_url } = req.body;

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Status tidak valid" });
    }

    const [result] = await db.execute(
      `INSERT INTO movies (title, genre, description, release_year, rating, status, note, poster_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, genre, description, release_year, rating, status, note, poster_url]
    );

    res.json({ id: result.insertId, message: "Movie added" });
  } catch (err) {
    res.status(500).json(err);
  }
});


// 📄 GET ALL
router.get("/", async (req, res) => {
  const [rows] = await db.execute("SELECT * FROM movies");
  res.json(rows);
});


// 🔍 GET BY ID
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  const [rows] = await db.execute(
    `SELECT id, title, genre, description, release_year, rating, status, note, poster_url 
     FROM movies 
     WHERE id = ?`,
    [id]
  );

  res.json(rows[0]);
});


// ✏️ UPDATE
router.put("/:id", async (req, res) => {
  const id = req.params.id;
  const { title, genre, description, release_year, rating, status, note, poster_url } = req.body;

  if (!validStatus.includes(status)) {
    return res.status(400).json({ message: "Status tidak valid" });
  }

  await db.execute(
    `UPDATE movies 
     SET title=?, genre=?, description=?, release_year=?, rating=?, status=?, note=?, poster_url=?
     WHERE id=?`,
    [title, genre, description, release_year, rating, status, note, poster_url, id]
  );

  res.json({ message: "Updated successfully" });
});


// ❌ DELETE
router.delete("/:id", async (req, res) => {
  const id = req.params.id;

  await db.execute("DELETE FROM movies WHERE id = ?", [id]);

  res.json({ message: "Deleted successfully" });
});

module.exports = router;