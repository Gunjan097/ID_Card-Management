import Student from "../models/Student.js";
import fs from "fs";
import csv from "csv-parser";
import XLSX from "xlsx";
import { Op } from "sequelize";

// @desc    Create a new student
// @route   POST /api/students
// @access  Private (School only)
export const createStudent = async (req, res) => {
  try {
    const {
      name,
      rollNo,
      uniqueId,
      grNo,
      rfidNo,
      dob,
      phone1,
      phone2,
      aadharNumber,
      fatherName,
      motherName,
      gender,
      className,
    } = req.body;

    if (!name || !className) {
      return res.status(400).json({ message: "Name and className are required" });
    }
    const createdStudent = await Student.create({
      schoolId: req.user.userId, // from authMiddleware
      name,
      rollNo,
      uniqueId,
      grNo,
      rfidNo,
      aadharNumber,
      fatherName,
      motherName,
      dob,
      phone1,
      phone2,
      gender,
      className,
      photo: req.file ? req.file.path : null,
    });
    res.status(201).json(createdStudent);
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ error: "Duplicate entry for unique field" });
    }
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get all students of a school (paginated)
// @route   GET /api/students
// @access  Private (School only)
export const getAllStudents = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { search, className } = req.query;

    const where = { schoolId: req.user.userId };
    if (className) where.className = className;
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { rollNo: { [Op.iLike]: `%${search}%` } },
        { uniqueId: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { rows: students, count: total } = await Student.findAndCountAll({
      where,
      offset: skip,
      limit,
      order: [["createdAt", "DESC"]],
    });

    res.json({
      students,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// @desc    Get students by className (paginated, case-insensitive)
// @route   GET /api/students/class/:className
// @access  Private (School only)
export const getStudentsByClassName = async (req, res) => {
  try {
    const { className } = req.params;

    const students = await Student.findAll({
      where: {
        schoolId: req.user.userId,
        className: { [Op.iLike]: className },
      },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      students,
      total: students.length,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// @desc    Get student by ID
// @route   GET /api/students/:id
// @access  Private (School only)
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({
      where: { id: req.params.id, schoolId: req.user.userId },
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Private (School only)
export const updateStudent = async (req, res) => {
  try {
    const {
      name,
      rollNo,
      uniqueId,
      grNo,
      rfidNo,
      aadharNumber,
      fatherName,
      motherName,
      dob,
      phone1,
      phone2,
      gender,
      className,
    } = req.body;

    const student = await Student.findOne({
      where: { id: req.params.id, schoolId: req.user.userId },
    });
    
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const updateData = {
      name: name ?? student.name,
      rollNo: rollNo ?? student.rollNo,
      uniqueId: uniqueId ?? student.uniqueId,
      grNo: grNo ?? student.grNo,
      rfidNo: rfidNo ?? student.rfidNo,
      aadharNumber: aadharNumber ?? student.aadharNumber,
      fatherName: fatherName ?? student.fatherName,
      motherName: motherName ?? student.motherName,
      dob: dob ?? student.dob,
      phone1: phone1 ?? student.phone1,
      phone2: phone2 ?? student.phone2,
      gender: gender ?? student.gender,
      className: className ?? student.className,
      photo: req.file ? req.file.path : student.photo,
    };

    await student.update(updateData);
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Private (School only)
export const deleteStudents = async (req, res) => {
  try {
    let { ids } = req.body;

    // normalize to array
    if (!Array.isArray(ids)) {
      ids = [ids];
    }

    if (!ids || ids.length === 0) {
      return res.status(400).json({ message: "No student IDs provided" });
    }

    const deletedCount = await Student.destroy({
      where: { id: ids },
    });

    return res.json({
      message: `${deletedCount} student(s) deleted successfully`,
    });
  } catch (err) {
    console.error("Delete error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};


export const importStudents = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;
    const results = [];

    if (req.file.mimetype === "text/csv") {
      // ✅ Parse CSV file
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => {
          results.push(row);
        })
        .on("end", async () => {
          await saveStudents(results, req.user.userId);
          fs.unlinkSync(filePath); // remove file after import
          res.json({ message: "CSV imported successfully" });
        });
    } else {
      // ✅ Parse Excel file
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
      await saveStudents(sheetData, req.user.userId);
      fs.unlinkSync(filePath);
      res.json({ message: "Excel imported successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const saveStudents = async (data, schoolId) => {
  for (let row of data) {
    const studentData = {
      schoolId,
      name: row.name || "N/A",
      rollNo: row.rollNo || "",
      className: row.className || "Unknown",
      gender: row.gender || "Not Specified",
      dob: row.dob ? new Date(row.dob).toISOString() : null,
      phone1: row.phone1 || "",
      fatherName: row.fatherName || "",
      motherName: row.motherName || "",
    };

    await Student.create(studentData);
  }
};


export const exportStudents = async (req, res) => {
  try {
    const students = await Student.findAll({
      where: { schoolId: req.user.userId },
      raw: true,
    });

    if (!students || students.length === 0) {
      return res.status(404).json({ message: "No students found" });
    }

    // Convert to worksheet
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    // Write to buffer
    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    // Send file
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=students.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.send(buffer);
  } catch (error) {
    res.status(500).json({ message: "Error exporting students", error: error.message });
  }
};


// Helper to save to DB
// const saveStudents = async (data, schoolId) => {
//   for (let row of data) {
//     // Example expected headers in CSV/Excel: name, rollNo, className, gender, dob
//     // console.log(schoolId)
//     const student = new Student({
//       school: schoolId,
//       name: row.name,
//       rollNo: row.rollNo,
//       className: row.className,
//       gender: row.gender,
//       dob: row.dob ? new Date(row.dob) : null,
//       phone1: row.phone1,
//       fatherName: row.fatherName,
//       motherName: row.motherName,
//     });

//     // prevent duplicates if needed
//     await Student.findOneAndUpdate(
//       { uniqueId: row.uniqueId, school: schoolId },
//       student,
//       { upsert: true }
//     );
//   }
// };
