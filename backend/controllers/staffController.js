import Staff from "../models/Staff.js";
import crypto from "crypto";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";

// Helper: Generate hash from image URL
const generateImageHash = async (imageUrl) => {
  const response = await axios.get(imageUrl, { responseType: "arraybuffer" });
  const buffer = Buffer.from(response.data);
  return crypto.createHash("md5").update(buffer).digest("hex");
};

// ✅ Add new staff
export const addStaff = async (req, res) => {
  try {
    // console.log(req.body);
    if (req.file) {
      const imageHash = await generateImageHash(req.file.path);
      const existingStaff = await Staff.findOne({ imageHash });
      if (existingStaff) {
        return res.status(400).json({ message: "This image already exists" });
      }
    }
    // console.log(req.user);

    const staff = new Staff({
      name: req.body.name,
      post: req.body.post,
      phone1: req.body.phone1 ? req.body.phone1 : null,
      phone2: req.body.phone2 ? req.body.phone2 : null,
      email: req.body.email ? req.body.email : null,
      parentsName: req.body.parentsName ? req.body.parentsName : null,
      dob: req.body.dob ? req.body.dob : null,
      joiningDate: req.body.joiningDate ? req.body.joiningDate : null,
      imageUrl: req.file ? req.file.path : null,
      imagePublicId: req.file ? req.file.filename : null,
      // imageHash: req.file ? imageHash : null,
      school: req.user.userId,
    });
    console.log(staff);
    await staff.save();
    console.log(req.user);
    res.status(201).json(staff);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Get all staff
export const getStaffBySchool = async (req, res) => {
  try {
    const schoolId = req.user.userId; // assuming JWT middleware sets this

    const staff = await Staff.find({ school: schoolId });

    res.json({ staff});
  } catch (error) {
    console.error("Error fetching staff:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


export const getStaffById = async (req, res) => {
  try {
    const { id } = req.params;
    const staff = await Staff.findById(id);
    console.log(staff);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    res.json({staff});
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
}

// ✅ Update staff
export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    let staff = await Staff.findById(id);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    let updateData = {
      name: req.body.name || staff.name,
      post: req.body.post || staff.post,
      phone1: req.body.phone1 || staff.phone1,
      phone2: req.body.phone2 || staff.phone2,
      email: req.body.email || staff.email,
      parentsName: req.body.parentsName || staff.parentsName,
      dob: req.body.dob || staff.dob,
      joiningDate: req.body.joiningDate || staff.joiningDate,
    };

    // If new image uploaded
    if (req.file) {
      const imageHash = await generateImageHash(req.file.path);

      // Check duplicate
      const existing = await Staff.findOne({ imageHash, _id: { $ne: id } });
      if (existing) {
        return res.status(400).json({ message: "This image already exists" });
      }

      // Delete old image from Cloudinary
      if (staff.imagePublicId) {
        await cloudinary.uploader.destroy(staff.imagePublicId);
      }

      updateData.imageUrl = req.file.path;
      updateData.imagePublicId = req.file.filename;
      updateData.imageHash = imageHash;
    }

    staff = await Staff.findByIdAndUpdate(id, updateData, { new: true });
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Delete single staff
export const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const staff = await Staff.findById(id);

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    // Delete from Cloudinary
    if (staff.imagePublicId) {
      await cloudinary.uploader.destroy(staff.imagePublicId);
    }

    await Staff.findByIdAndDelete(id);
    res.json({ message: "Staff deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Delete multiple staff
export const deleteBulkStaff = async (req, res) => {
  try {
    const { ids } = req.body; // array of staff IDs
    if (!ids || !Array.isArray(ids)) {
      return res.status(400).json({ message: "Provide an array of IDs" });
    }

    const staffList = await Staff.find({ _id: { $in: ids } });

    // Delete Cloudinary images
    for (const s of staffList) {
      if (s.imagePublicId) {
        await cloudinary.uploader.destroy(s.imagePublicId);
      }
    }

    await Staff.deleteMany({ _id: { $in: ids } });
    res.json({ message: "Staff members deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
