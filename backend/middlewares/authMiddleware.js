import jwt from "jsonwebtoken";
import SuperAdmin from "../models/SuperAdmin.js";
import Admin from "../models/Admin.js";
import School from "../models/School.js";

// ✅ General Protect Middleware (extracts user from token)
export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role } stored when signing token

    // Optionally fetch user details (excluding password)
    if (decoded.role === "SuperAdmin") {
      req.account = await SuperAdmin.findByPk(decoded.userId, {
        attributes: { exclude: ["password"] },
      });
    } else if (decoded.role === "Admin") {
      req.account = await Admin.findByPk(decoded.userId, {
        attributes: { exclude: ["password"] },
      });
    } else if (decoded.role === "School") {
      req.account = await School.findByPk(decoded.userId, {
        attributes: { exclude: ["password"] },
      });
    }

    if (!req.account) return res.status(401).json({ message: "User not found" });

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// ✅ Role-based Authorization
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied. Role not allowed." });
    }
    next();
  };
};

// ✅ Restrict to Admins and SuperAdmins
export const adminOnly = (req, res, next) => {
  const role = req.user?.role;
  if (role === "Admin" || role === "SuperAdmin") {
    return next();
  }
  return res.status(403).json({ message: "Access denied. Admins only." });
};
