import bcrypt from "bcryptjs";
import SuperAdmin from "../models/SuperAdmin.js";
import Admin from "../models/Admin.js";
import School from "../models/School.js";
import generateToken from "../utils/generateToken.js";

// ===============================
// Super Admin Signup (Only Once)
// ===============================
export const superAdminSignup = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingSuperAdmin = await SuperAdmin.findOne();
        if (existingSuperAdmin) {
            return res.status(400).json({ message: "Super Admin already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const superAdmin = await SuperAdmin.create({ name: username, email, password: hashedPassword });
        const token = generateToken(superAdmin.id, "SuperAdmin");

        res.status(201).json({ token, user: { id: superAdmin.id, username, email, role: "SuperAdmin" } });
    } catch (error) {
        res.status(500).json({ message: "Error creating Super Admin", error: error.message });
    }
};

// ===============================
// Super Admin Login
// ===============================
export const superadminLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const superAdmin = await SuperAdmin.findOne({ where: { email } });
        if (!superAdmin) return res.status(404).json({ message: "Super Admin not found" });

        const isMatch = await bcrypt.compare(password, superAdmin.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password" });

        const token = generateToken(superAdmin.id, "SuperAdmin");
        res.json({ token, user: { id: superAdmin.id, email, role: "SuperAdmin" } });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};

// ===============================
// Super Admin Creates Admin
// ===============================
export const createAdmin = async (req, res) => {
    const { username, email, password, permissions } = req.body;

    try {
        const existingAdmin = await Admin.findOne({ where: { email } });
        if (existingAdmin) return res.status(400).json({ message: "Admin already exists" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = await Admin.create({
            username,
            email,
            password: hashedPassword,
            permissions,
            createdBy: req.user.userId
        });

        res.status(201).json({ message: "Admin created successfully", admin: newAdmin });
    } catch (error) {
        res.status(500).json({ message: "Error creating admin", error: error.message });
    }
};

// ===============================
// Admin Login 
// ===============================
export const adminLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ where: { email } });
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password" });

        // 👇 Pass permissions to token
        const token = generateToken(admin.id, "Admin", admin.permissions);

        res.json({
            token,
            user: {
                id: admin.id,
                email,
                role: "Admin",
                permissions: admin.permissions
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};


// ===============================
// School Login
// ===============================
export const schoolLogin = async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);
    try {
        const school = await School.findOne({ where: { email } });
        if (!school) return res.status(404).json({ message: "School not found" });

        const isMatch = await bcrypt.compare(password, school.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password" });

        const token = generateToken(school.id, "School");
        console.log(school.schoolName, school.address)
        res.json({ token, user: { id: school.id, 
             name: school.schoolName || school.name || "Unknown School",
             email, role: "School" } });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};
