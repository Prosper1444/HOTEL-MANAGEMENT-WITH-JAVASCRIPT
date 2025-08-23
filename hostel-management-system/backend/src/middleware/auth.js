import jwt from "jsonwebtoken";

/**
 * Authentication Middleware for Hostel Management System
 *
 * This middleware function handles JWT-based authentication and role-based authorization.
 * It can be used to protect routes and ensure only authenticated users with proper roles can access them.
 *
 * @param {string|null} requiredRole - Optional role requirement (e.g., "Admin", "Student")
 *                                   - If null, any authenticated user can access
 *                                   - If specified, user must have that exact role
 * @returns {Function} Express middleware function
 */
export function auth(requiredRole = null) {
  return (req, res, next) => {
    // Extract the Authorization header from the request
    // Expected format: "Bearer <jwt_token>"
    const header = req.headers.authorization || "";

    // Extract the token by removing "Bearer " prefix
    // If header doesn't start with "Bearer ", token will be null
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    // Check if token exists
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    try {
      // Verify the JWT token using the secret key from environment variables
      // This will throw an error if token is invalid, expired, or tampered with
      const payload = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the decoded user information to the request object
      // This makes user data available in subsequent middleware and route handlers
      // Payload typically contains: { id, role, type, iat, exp }
      req.user = payload;

      // Role-based authorization check
      // If a specific role is required and user doesn't have it, deny access
      if (requiredRole && req.user.role !== requiredRole) {
        return res.status(403).json({ error: "Forbidden - insufficient permissions" });
      }

      // Authentication and authorization successful
      // Call next() to proceed to the next middleware or route handler
      next();
    } catch (error) {
      // JWT verification failed (invalid token, expired, etc.)
      // Return 401 Unauthorized status
      res.status(401).json({ error: "Invalid token" });
    }
  };
}

/**
 * Usage Examples:
 *
 * 1. Protect route for any authenticated user:
 *    router.get("/profile", auth(), getUserProfile);
 *
 * 2. Protect route for admin users only:
 *    router.get("/admin/users", auth("Admin"), getAllUsers);
 *
 * 3. Protect route for students only:
 *    router.get("/student/dashboard", auth("Student"), getStudentDashboard);
 *
 * HTTP Status Codes:
 * - 401: Unauthorized (no token or invalid token)
 * - 403: Forbidden (valid token but insufficient permissions)
 * - Proceeds normally if authentication/authorization succeeds
 */
