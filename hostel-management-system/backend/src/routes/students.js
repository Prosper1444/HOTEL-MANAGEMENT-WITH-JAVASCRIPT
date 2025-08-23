import { Router } from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = Router();

/** List students with payment flags */
router.get("/", auth("Admin"), async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.student_id, s.name, s.gender, s.department, s.level, 
             s.hostel_id, s.room_id, s.yr1_paid, s.yr2_paid, s.yr3_paid, s.yr4_paid,
             s.created_at, h.name as hostel_name, r.block, r.room_number
      FROM Students s
      LEFT JOIN Hostels h ON s.hostel_id = h.hostel_id
      LEFT JOIN Rooms r ON s.room_id = r.room_id
      ORDER BY s.name
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a specific student
router.get("/:id", auth(), async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.*, h.name as hostel_name, r.block, r.room_number
      FROM Students s
      LEFT JOIN Hostels h ON s.hostel_id = h.hostel_id
      LEFT JOIN Rooms r ON s.room_id = r.room_id
      WHERE s.student_id = ?
    `, [req.params.id]);
    
    if (!rows[0]) {
      return res.status(404).json({ error: "Student not found" });
    }
    
    // Check if the requesting user is the student themselves or an admin
    if (req.user.type === "student" && req.user.id != req.params.id) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student information
router.put("/:id", auth("Admin"), async (req, res) => {
  try {
    const { name, gender, department, level } = req.body;
    
    if (!name || !gender) {
      return res.status(400).json({ error: "Name and gender are required" });
    }
    
    await pool.query(
      "UPDATE Students SET name = ?, gender = ?, department = ?, level = ? WHERE student_id = ?",
      [name, gender, department, level, req.params.id]
    );
    
    res.json({ message: "Student updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a student
router.delete("/:id", auth("Admin"), async (req, res) => {
  try {
    // Check if student is allocated to a room and deallocate first
    const [studentCheck] = await pool.query(
      "SELECT room_id FROM Students WHERE student_id = ?", 
      [req.params.id]
    );
    
    if (studentCheck[0] && studentCheck[0].room_id) {
      // Decrement room occupants before deleting student
      await pool.query(
        "UPDATE Rooms SET occupants = occupants - 1 WHERE room_id = ?", 
        [studentCheck[0].room_id]
      );
    }
    
    await pool.query("DELETE FROM Students WHERE student_id = ?", [req.params.id]);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/** Update payment flags (yr1..yr4) */
router.put("/:id/payment", auth("Admin"), async (req, res) => {
  try {
    const { yr1_paid, yr2_paid, yr3_paid, yr4_paid } = req.body;
    
    await pool.query(
      "UPDATE Students SET yr1_paid = ?, yr2_paid = ?, yr3_paid = ?, yr4_paid = ? WHERE student_id = ?",
      [
        yr1_paid ? 1 : 0, 
        yr2_paid ? 1 : 0, 
        yr3_paid ? 1 : 0, 
        yr4_paid ? 1 : 0, 
        req.params.id
      ]
    );
    
    res.json({ message: "Payment status updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get payment status for a student
router.get("/:id/payment", auth(), async (req, res) => {
  try {
    // Check if the requesting user is the student themselves or an admin
    if (req.user.type === "student" && req.user.id != req.params.id) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    const [rows] = await pool.query(
      "SELECT yr1_paid, yr2_paid, yr3_paid, yr4_paid FROM Students WHERE student_id = ?",
      [req.params.id]
    );
    
    if (!rows[0]) {
      return res.status(404).json({ error: "Student not found" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
