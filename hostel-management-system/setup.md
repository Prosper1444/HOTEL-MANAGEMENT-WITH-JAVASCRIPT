# 🚀 Quick Setup Guide

Follow these steps to get the Hostel Management System running on your local machine.

## 📋 Prerequisites Checklist

- [ ] Node.js (v16+) installed
- [ ] MySQL (v8.0+) installed and running
- [ ] Git installed (optional)

## 🔧 Step-by-Step Setup

### 1. Database Setup

1. **Start MySQL service** and connect as root:
   ```bash
   mysql -u root -p
   ```

2. **Create the database**:
   ```sql
   CREATE DATABASE hostel_mgt;
   USE hostel_mgt;
   ```

3. **Import the schema**:
   ```sql
   SOURCE database/schema.sql;
   ```

4. **Verify tables were created**:
   ```sql
   SHOW TABLES;
   ```

### 2. Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

4. **Edit the .env file** with your database credentials:
   ```env
   PORT=4000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=hostel_mgt
   JWT_SECRET=supersecretjwt
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start the backend server**:
   ```bash
   npm run dev
   ```
   
   ✅ You should see: "🚀 Hostel Management API running on port 4000"

### 3. Frontend Setup

1. **Open a new terminal** and navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file** (optional):
   ```bash
   cp .env.example .env
   ```

4. **Start the frontend server**:
   ```bash
   npm run dev
   ```
   
   ✅ You should see: "Local: http://localhost:5173/"

### 4. Access the Application

1. **Open your browser** and go to: `http://localhost:5173`

2. **Test Admin Login**:
   - Username: `admin`
   - Password: `admin123`

3. **Test Student Login**:
   - Student ID: `1` (or any valid student ID from the database)

## 🎯 Quick Test

### Hostel Structure Verification:
The system includes 3 hostels with specific block assignments:
- **Kokori**: Blocks A, B, C, D (rooms A01-A04, B01-B04, C01-C04, D01-D04)
- **Asorock**: Blocks E, F, G, H (rooms E01-E04, F01-F04, G01-G04, H01-H04)
- **PTDF**: Blocks I, J, K, L (rooms I01-I04, J01-J04, K01-K04, L01-L04)

### Admin Dashboard Test:
1. Login as admin
2. You should see the student management table
3. Try editing payment status for a student
4. Try allocating a room to a student (should show specific room numbers)

### Student Dashboard Test:
1. Login with Student ID: 1
2. You should see your personal information
3. Try submitting a complaint
4. Check your payment status

## 🔍 Troubleshooting

### Backend Issues:
- **Port 4000 already in use**: Change PORT in .env file
- **Database connection error**: Check MySQL credentials in .env
- **JWT errors**: Ensure JWT_SECRET is set in .env

### Frontend Issues:
- **Port 5173 already in use**: Vite will automatically use next available port
- **API connection error**: Ensure backend is running on port 4000
- **CORS errors**: Check FRONTEND_URL in backend .env

### Database Issues:
- **Access denied**: Check MySQL username/password
- **Database doesn't exist**: Ensure you created the database
- **Tables not found**: Ensure you ran the schema.sql file

## 📞 Need Help?

If you encounter any issues:
1. Check the console logs for error messages
2. Verify all services are running (MySQL, Backend, Frontend)
3. Ensure all environment variables are correctly set
4. Check the README.md for detailed documentation

## 🎉 Success!

If everything is working correctly, you should be able to:
- ✅ Access the application at http://localhost:5173
- ✅ Login as admin and manage students
- ✅ Login as student and view dashboard
- ✅ Submit and view complaints
- ✅ Manage room allocations

Happy coding! 🚀
