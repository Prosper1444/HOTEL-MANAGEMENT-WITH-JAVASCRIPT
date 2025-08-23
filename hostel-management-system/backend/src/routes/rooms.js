import { Router } from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = Router();

// Get all rooms
router.get("/", auth("Admin"), async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT r.*, h.name as hostel_name 
      FROM Rooms r 
      LEFT JOIN Hostels h ON r.hostel_id = h.hostel_id 
      ORDER BY h.name, r.block, r.room_number
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get rooms by hostel
router.get("/hostel/:hostel_id", auth("Admin"), async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Rooms WHERE hostel_id = ?", [req.params.hostel_id]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new room
router.post("/", auth("Admin"), async (req, res) => {
  try {
    const { hostel_id, block, room_number, capacity = 4 } = req.body;
    
    if (!hostel_id || !block || !room_number) {
      return res.status(400).json({ error: "Hostel ID, block, and room number are required" });
    }
    
    const [result] = await pool.query(
      "INSERT INTO Rooms (hostel_id, block, room_number, capacity) VALUES (?, ?, ?, ?)", 
      [hostel_id, block, room_number, capacity]
    );
    
    res.json({ 
      message: "Room created successfully",
      room_id: result.insertId 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Auto-allocate a student to the first room with available space
router.post("/allocate/:student_id", auth("Admin"), async (req, res) => {
  const { student_id } = req.params;
  
  try {
    // Check if student exists and is not already allocated
    const [studentCheck] = await pool.query(
      "SELECT * FROM Students WHERE student_id = ?", 
      [student_id]
    );
    
    if (!studentCheck[0]) {
      return res.status(404).json({ error: "Student not found" });
    }
    
    if (studentCheck[0].room_id) {
      return res.status(400).json({ error: "Student is already allocated to a room" });
    }
    
    // Find a room with available space
    const [rooms] = await pool.query(
      "SELECT * FROM Rooms WHERE occupants < capacity ORDER BY room_id LIMIT 1"
    );
    
    if (!rooms[0]) {
      return res.status(400).json({ error: "No available rooms" });
    }
    
    const room = rooms[0];
    
    // Start transaction
    await pool.query("START TRANSACTION");
    
    try {
      // Update student allocation
      await pool.query(
        "UPDATE Students SET hostel_id = ?, room_id = ? WHERE student_id = ?", 
        [room.hostel_id, room.room_id, student_id]
      );
      
      // Increment room occupants
      await pool.query(
        "UPDATE Rooms SET occupants = occupants + 1 WHERE room_id = ?", 
        [room.room_id]
      );
      
      await pool.query("COMMIT");
      
      res.json({ 
        message: "Student allocated successfully", 
        room_id: room.room_id, 
        hostel_id: room.hostel_id 
      });
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deallocate a student from their room
router.post("/deallocate/:student_id", auth("Admin"), async (req, res) => {
  const { student_id } = req.params;
  
  try {
    // Get student's current room
    const [studentCheck] = await pool.query(
      "SELECT room_id FROM Students WHERE student_id = ?", 
      [student_id]
    );
    
    if (!studentCheck[0] || !studentCheck[0].room_id) {
      return res.status(400).json({ error: "Student is not allocated to any room" });
    }
    
    const room_id = studentCheck[0].room_id;
    
    // Start transaction
    await pool.query("START TRANSACTION");
    
    try {
      // Remove student allocation
      await pool.query(
        "UPDATE Students SET hostel_id = NULL, room_id = NULL WHERE student_id = ?", 
        [student_id]
      );
      
      // Decrement room occupants
      await pool.query(
        "UPDATE Rooms SET occupants = occupants - 1 WHERE room_id = ?", 
        [room_id]
      );
      
      await pool.query("COMMIT");
      
      res.json({ message: "Student deallocated successfully" });
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
