import { Router } from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = Router();

/** Student submits a complaint */
router.post("/", auth(), async (req, res) => {
  try {
    const { student_id, hostel_id, room_id, category, description } = req.body;
    
    if (!student_id || !category || !description) {
      return res.status(400).json({ error: "Student ID, category, and description are required" });
    }
    
    // Check if the requesting user is the student themselves or an admin
    if (req.user.type === "student" && req.user.id != student_id) {
      return res.status(403).json({ error: "You can only submit complaints for yourself" });
    }
    
    const [result] = await pool.query(
      "INSERT INTO Complaints (student_id, hostel_id, room_id, category, description) VALUES (?, ?, ?, ?, ?)",
      [student_id, hostel_id || null, room_id || null, category, description]
    );
    
    res.json({ 
      message: "Complaint submitted successfully",
      complaint_id: result.insertId 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/** Admin view all complaints */
router.get("/", auth("Admin"), async (req, res) => {
  try {
    const { status, category } = req.query;
    
    let query = `
      SELECT c.*, s.name AS student_name, h.name AS hostel_name, r.block, r.room_number
      FROM Complaints c
      JOIN Students s ON s.student_id = c.student_id
      LEFT JOIN Hostels h ON c.hostel_id = h.hostel_id
      LEFT JOIN Rooms r ON c.room_id = r.room_id
    `;
    
    const conditions = [];
    const params = [];
    
    if (status) {
      conditions.push("c.status = ?");
      params.push(status);
    }
    
    if (category) {
      conditions.push("c.category = ?");
      params.push(category);
    }
    
    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }
    
    query += " ORDER BY c.created_at DESC";
    
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/** Get complaints for a specific student */
router.get("/student/:student_id", auth(), async (req, res) => {
  try {
    const { student_id } = req.params;
    
    // Check if the requesting user is the student themselves or an admin
    if (req.user.type === "student" && req.user.id != student_id) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    const [rows] = await pool.query(`
      SELECT c.*, h.name AS hostel_name, r.block, r.room_number
      FROM Complaints c
      LEFT JOIN Hostels h ON c.hostel_id = h.hostel_id
      LEFT JOIN Rooms r ON c.room_id = r.room_id
      WHERE c.student_id = ?
      ORDER BY c.created_at DESC
    `, [student_id]);
    
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/** Get a specific complaint */
router.get("/:id", auth(), async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.*, s.name AS student_name, h.name AS hostel_name, r.block, r.room_number
      FROM Complaints c
      JOIN Students s ON s.student_id = c.student_id
      LEFT JOIN Hostels h ON c.hostel_id = h.hostel_id
      LEFT JOIN Rooms r ON c.room_id = r.room_id
      WHERE c.complaint_id = ?
    `, [req.params.id]);
    
    if (!rows[0]) {
      return res.status(404).json({ error: "Complaint not found" });
    }
    
    const complaint = rows[0];
    
    // Check if the requesting user is the student who made the complaint or an admin
    if (req.user.type === "student" && req.user.id != complaint.student_id) {
      return res.status(403).json({ error: "Access denied" });
    }
    
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/** Admin updates complaint status */
router.put("/:id", auth("Admin"), async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status || !["Pending", "In Progress", "Resolved"].includes(status)) {
      return res.status(400).json({ error: "Valid status is required (Pending, In Progress, Resolved)" });
    }
    
    await pool.query(
      "UPDATE Complaints SET status = ?, resolved_at = CASE WHEN ? = 'Resolved' THEN NOW() ELSE resolved_at END WHERE complaint_id = ?",
      [status, status, req.params.id]
    );
    
    res.json({ message: "Complaint status updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/** Delete a complaint (Admin only) */
router.delete("/:id", auth("Admin"), async (req, res) => {
  try {
    await pool.query("DELETE FROM Complaints WHERE complaint_id = ?", [req.params.id]);
    res.json({ message: "Complaint deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
