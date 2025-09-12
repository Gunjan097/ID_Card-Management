import jwt from "jsonwebtoken";
import SuperAdmin from "../models/SuperAdmin.js";

export const protect = (req, res, next) => {
    // Get token from the Authorization header (format: "Bearer token_here")
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "No token, access denied" });
    }

    try {
        // Verify token using the JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach decoded user info to the request object for use in controllers/routes
        req.user = decoded;

        // Call next() to move to the next middleware or controller
        next();
    } catch (error) {
        // Token is invalid or expired
        return res.status(401).json({ message: "Invalid token" });
    }
};


export const protectSuperAdmin = async (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const superAdmin = await SuperAdmin.findById(decoded.id).select("-password");
    if (!superAdmin) return res.status(401).json({ message: "Not authorized" });
    req.superAdmin = superAdmin;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};


export const adminOnly = (req, res, next) => {
    if (req.user.role !== "Admin") {
        return res.status(403).json({ message: "Admin access only" });
    }
    next();
};
