import { Router } from "express";
import { pool } from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();
const sign = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

/** Admin register/login */
router.post("/register-admin", async (req, res) => {
  try {
    const { username, password, role = "Admin" } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    
    const hash = await bcrypt.hash(password, 10);
    await pool.query("INSERT INTO Admins (username, password, role) VALUES (?, ?, ?)", [username, hash, role]);
    
    res.json({ message: "Admin registered successfully" });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: "Username already exists" });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

router.post("/login-admin", async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    
    const [rows] = await pool.query("SELECT * FROM Admins WHERE username = ?", [username]);
    const admin = rows[0];
    
    if (!admin) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    
    const isValidPassword = await bcrypt.compare(password, admin.password);
    if (!isValidPassword) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    
    const token = sign({ 
      id: admin.admin_id, 
      role: admin.role, 
      type: "admin" 
    });
    
    res.json({ 
      token, 
      admin: { 
        id: admin.admin_id, 
        username: admin.username, 
        role: admin.role 
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/** Student register/login (simple, no password — adjust if you want student accounts) */
router.post("/register-student", async (req, res) => {
  try {
    const { name, gender, department, level } = req.body;
    
    if (!name || !gender) {
      return res.status(400).json({ error: "Name and gender are required" });
    }
    
    const [result] = await pool.query(
      "INSERT INTO Students (name, gender, department, level) VALUES (?, ?, ?, ?)",
      [name, gender, department, level]
    );
    
    res.json({ 
      message: "Student registered successfully",
      student_id: result.insertId 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/login-student", async (req, res) => {
  try {
    const { student_id } = req.body;
    
    if (!student_id) {
      return res.status(400).json({ error: "Student ID is required" });
    }
    
    const [rows] = await pool.query("SELECT student_id FROM Students WHERE student_id = ?", [student_id]);
    
    if (!rows[0]) {
      return res.status(400).json({ error: "Student not found" });
    }
    
    const token = sign({ 
      id: student_id, 
      role: "Student", 
      type: "student" 
    });
    
    res.json({ token, student_id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
