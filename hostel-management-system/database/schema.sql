-- Hostel Management System Database Schema
-- MySQL Database

-- Create database (uncomment if needed)
-- CREATE DATABASE hostel_mgt;
-- USE hostel_mgt;

-- Hostels Table
CREATE TABLE IF NOT EXISTS Hostels (
  hostel_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  blocks INT,
  total_rooms INT
);

-- Rooms Table
CREATE TABLE IF NOT EXISTS Rooms (
  room_id INT PRIMARY KEY AUTO_INCREMENT,
  hostel_id INT NOT NULL,
  block VARCHAR(10),
  room_number VARCHAR(10),
  capacity INT DEFAULT 4,
  occupants INT DEFAULT 0,
  FOREIGN KEY (hostel_id) REFERENCES Hostels(hostel_id)
);

-- Students Table (with yr1..yr4 flags)
CREATE TABLE IF NOT EXISTS Students (
  student_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  gender ENUM('Male','Female') NOT NULL,
  department VARCHAR(100),
  level INT,
  hostel_id INT NULL,
  room_id INT NULL,
  yr1_paid TINYINT(1) DEFAULT 0,
  yr2_paid TINYINT(1) DEFAULT 0,
  yr3_paid TINYINT(1) DEFAULT 0,
  yr4_paid TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hostel_id) REFERENCES Hostels(hostel_id),
  FOREIGN KEY (room_id) REFERENCES Rooms(room_id)
);

-- Admins Table
CREATE TABLE IF NOT EXISTS Admins (
  admin_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('Admin','Super Admin') DEFAULT 'Admin'
);

-- Complaints Table
CREATE TABLE IF NOT EXISTS Complaints (
  complaint_id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT NOT NULL,
  hostel_id INT NULL,
  room_id INT NULL,
  category VARCHAR(100),
  description TEXT,
  status ENUM('Pending','In Progress','Resolved') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  FOREIGN KEY (student_id) REFERENCES Students(student_id),
  FOREIGN KEY (hostel_id) REFERENCES Hostels(hostel_id),
  FOREIGN KEY (room_id) REFERENCES Rooms(room_id)
);

-- Sample seed data
-- Insert Hostels
INSERT INTO Hostels(name, blocks, total_rooms) VALUES
('Kokori', 4, 16),
('Asorock', 4, 16),
('PTDF', 4, 16);

-- Insert Rooms for Kokori (Blocks A, B, C, D - 4 rooms each)
INSERT INTO Rooms(hostel_id, block, room_number, capacity, occupants) VALUES
-- Kokori Block A (4 rooms)
(1, 'A', 'A01', 4, 0), (1, 'A', 'A02', 4, 0), (1, 'A', 'A03', 4, 0), (1, 'A', 'A04', 4, 0),
-- Kokori Block B (4 rooms)
(1, 'B', 'B01', 4, 0), (1, 'B', 'B02', 4, 0), (1, 'B', 'B03', 4, 0), (1, 'B', 'B04', 4, 0),
-- Kokori Block C (4 rooms)
(1, 'C', 'C01', 4, 0), (1, 'C', 'C02', 4, 0), (1, 'C', 'C03', 4, 0), (1, 'C', 'C04', 4, 0),
-- Kokori Block D (4 rooms)
(1, 'D', 'D01', 4, 0), (1, 'D', 'D02', 4, 0), (1, 'D', 'D03', 4, 0), (1, 'D', 'D04', 4, 0);

-- Insert Rooms for Asorock (Blocks E, F, G, H - 4 rooms each)
INSERT INTO Rooms(hostel_id, block, room_number, capacity, occupants) VALUES
-- Asorock Block E (4 rooms)
(2, 'E', 'E01', 4, 0), (2, 'E', 'E02', 4, 0), (2, 'E', 'E03', 4, 0), (2, 'E', 'E04', 4, 0),
-- Asorock Block F (4 rooms)
(2, 'F', 'F01', 4, 0), (2, 'F', 'F02', 4, 0), (2, 'F', 'F03', 4, 0), (2, 'F', 'F04', 4, 0),
-- Asorock Block G (4 rooms)
(2, 'G', 'G01', 4, 0), (2, 'G', 'G02', 4, 0), (2, 'G', 'G03', 4, 0), (2, 'G', 'G04', 4, 0),
-- Asorock Block H (4 rooms)
(2, 'H', 'H01', 4, 0), (2, 'H', 'H02', 4, 0), (2, 'H', 'H03', 4, 0), (2, 'H', 'H04', 4, 0);

-- Insert Rooms for PTDF (Blocks I, J, K, L - 4 rooms each)
INSERT INTO Rooms(hostel_id, block, room_number, capacity, occupants) VALUES
-- PTDF Block I (4 rooms)
(3, 'I', 'I01', 4, 0), (3, 'I', 'I02', 4, 0), (3, 'I', 'I03', 4, 0), (3, 'I', 'I04', 4, 0),
-- PTDF Block J (4 rooms)
(3, 'J', 'J01', 4, 0), (3, 'J', 'J02', 4, 0), (3, 'J', 'J03', 4, 0), (3, 'J', 'J04', 4, 0),
-- PTDF Block K (4 rooms)
(3, 'K', 'K01', 4, 0), (3, 'K', 'K02', 4, 0), (3, 'K', 'K03', 4, 0), (3, 'K', 'K04', 4, 0),
-- PTDF Block L (4 rooms)
(3, 'L', 'L01', 4, 0), (3, 'L', 'L02', 4, 0), (3, 'L', 'L03', 4, 0), (3, 'L', 'L04', 4, 0);

-- Insert sample students
INSERT INTO Students(name, gender, department, level) VALUES
('John Doe', 'Male', 'Computer Science', 2),
('Jane Smith', 'Female', 'Engineering', 3),
('Mike Johnson', 'Male', 'Business Administration', 1),
('Sarah Wilson', 'Female', 'Medicine', 4),
('David Brown', 'Male', 'Law', 2),
('Emily Davis', 'Female', 'Computer Science', 1),
('Chris Miller', 'Male', 'Engineering', 3),
('Lisa Garcia', 'Female', 'Business Administration', 2);

-- Create a default admin user (password: admin123)
INSERT INTO Admins(username, password, role) VALUES
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Super Admin');
