import { Router } from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = Router();

// Get all hostels
router.get("/", auth("Admin"), async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Hostels ORDER BY name");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a specific hostel
router.get("/:id", auth("Admin"), async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Hostels WHERE hostel_id = ?", [req.params.id]);
    
    if (!rows[0]) {
      return res.status(404).json({ error: "Hostel not found" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new hostel
router.post("/", auth("Admin"), async (req, res) => {
  try {
    const { name, blocks, total_rooms } = req.body;
    
    if (!name || !blocks || !total_rooms) {
      return res.status(400).json({ error: "Name, blocks, and total_rooms are required" });
    }
    
    const [result] = await pool.query(
      "INSERT INTO Hostels (name, blocks, total_rooms) VALUES (?, ?, ?)", 
      [name, blocks, total_rooms]
    );
    
    res.json({ 
      message: "Hostel added successfully",
      hostel_id: result.insertId 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update a hostel
router.put("/:id", auth("Admin"), async (req, res) => {
  try {
    const { name, blocks, total_rooms } = req.body;
    
    await pool.query(
      "UPDATE Hostels SET name = ?, blocks = ?, total_rooms = ? WHERE hostel_id = ?",
      [name, blocks, total_rooms, req.params.id]
    );
    
    res.json({ message: "Hostel updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a hostel
router.delete("/:id", auth("Admin"), async (req, res) => {
  try {
    await pool.query("DELETE FROM Hostels WHERE hostel_id = ?", [req.params.id]);
    res.json({ message: "Hostel deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
