# 🏠 Hostel Management System

A comprehensive web-based hostel management system built with React, Node.js, Express, and MySQL. This system allows administrators to manage students, hostels, rooms, and complaints efficiently.

## ✨ Features

### 🏢 Hostel Structure
- **Kokori Hostel**: Blocks A, B, C, D (4 rooms each = 16 total rooms)
- **Asorock Hostel**: Blocks E, F, G, H (4 rooms each = 16 total rooms)  
- **PTDF Hostel**: Blocks I, J, K, L (4 rooms each = 16 total rooms)
- **Total Capacity**: 48 rooms across 3 hostels, 12 blocks

### 👨‍💼 Admin Features
- **Student Management**: Add, edit, and delete student records
- **Room Allocation**: Automatically allocate students to available rooms
- **Payment Tracking**: Track payment status for all academic years (Year 1-4)
- **Complaint Management**: View and manage student complaints
- **Hostel Management**: Manage multiple hostels and their blocks
- **Dashboard**: Overview of system statistics

### 👨‍🎓 Student Features
- **Personal Dashboard**: View personal information and room details
- **Payment Status**: Check payment status for all academic years
- **Complaint System**: Submit and track complaints
- **Room Information**: View current room and hostel allocation

## 🏗️ Project Structure

```
hostel-management-system/
├── database/
│   └── schema.sql              # Database schema and seed data
├── backend/
│   ├── src/
│   │   ├── routes/            # API route handlers
│   │   ├── middleware/        # Authentication middleware
│   │   ├── db.js             # Database connection
│   │   └── index.js          # Main server file
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── api.js           # API utilities
│   │   ├── styles.css       # Global styles
│   │   └── main.jsx         # React entry point
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── .gitignore
├── setup.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hostel-management-system
   ```

2. **Set up the database**
   ```bash
   # Create MySQL database
   mysql -u root -p
   CREATE DATABASE hostel_mgt;
   USE hostel_mgt;
   SOURCE database/schema.sql;
   ```

3. **Set up the backend**
   ```bash
   cd backend
   npm install
   
   # Copy environment file and configure
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

#### Backend Environment Variables (.env)
```env
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=hostel_mgt
JWT_SECRET=supersecretjwt
FRONTEND_URL=http://localhost:5173
```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:4000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 🔐 Default Credentials

### Admin Login
- **Username**: admin
- **Password**: admin123

### Student Login
- Use any valid Student ID from the database
- Default students are created when you run the schema

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/login-admin` - Admin login
- `POST /api/auth/login-student` - Student login
- `POST /api/auth/register-admin` - Register new admin
- `POST /api/auth/register-student` - Register new student

### Student Endpoints
- `GET /api/students` - Get all students (Admin only)
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student (Admin only)
- `DELETE /api/students/:id` - Delete student (Admin only)
- `PUT /api/students/:id/payment` - Update payment status (Admin only)

### Hostel & Room Endpoints
- `GET /api/hostels` - Get all hostels (Admin only)
- `POST /api/hostels` - Create hostel (Admin only)
- `GET /api/rooms` - Get all rooms (Admin only)
- `POST /api/rooms` - Create room (Admin only)
- `POST /api/rooms/allocate/:student_id` - Allocate room (Admin only)
- `POST /api/rooms/deallocate/:student_id` - Deallocate room (Admin only)

### Complaint Endpoints
- `GET /api/complaints` - Get all complaints (Admin only)
- `POST /api/complaints` - Submit complaint
- `GET /api/complaints/student/:student_id` - Get student complaints
- `PUT /api/complaints/:id` - Update complaint status (Admin only)

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

### Database
- **MySQL** - Relational database

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Starts server with nodemon
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Vite dev server
```

### Building for Production
```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

## 📝 Database Schema

The system uses the following main tables:
- **Hostels** - Hostel information
- **Rooms** - Room details and occupancy
- **Students** - Student information and payment status
- **Admins** - Administrator accounts
- **Complaints** - Student complaints and their status

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions, please:
1. Check the existing issues
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- [ ] Email notifications for complaints
- [ ] Advanced reporting and analytics
- [ ] Mobile app support
- [ ] Integration with payment gateways
- [ ] Bulk student import/export
- [ ] Room booking system
- [ ] Maintenance scheduling
