import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Student = sequelize.define(
  "Student",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    schoolId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    rollNo: { type: DataTypes.STRING },
    gender: { type: DataTypes.STRING },
    dob: { type: DataTypes.STRING }, // store as string like original
    phone1: { type: DataTypes.STRING },
    phone2: { type: DataTypes.STRING },
    className: { type: DataTypes.STRING, allowNull: false },
    fatherName: { type: DataTypes.STRING },
    motherName: { type: DataTypes.STRING },
    aadharNumber: { type: DataTypes.STRING, unique: true },
    uniqueId: { type: DataTypes.STRING, unique: true },
    grNo: { type: DataTypes.STRING, unique: true },
    rfidNo: { type: DataTypes.STRING, unique: true },
    photo: { type: DataTypes.STRING },
  },
  { tableName: "students", timestamps: true }
);

export default Student;
