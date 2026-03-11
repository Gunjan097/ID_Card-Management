import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Staff = sequelize.define(
  "Staff",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    post: { type: DataTypes.STRING, allowNull: false },
    phone1: { type: DataTypes.STRING },
    phone2: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    parentsName: { type: DataTypes.STRING },
    dob: { type: DataTypes.DATEONLY },
    joiningDate: { type: DataTypes.DATEONLY },
    imageUrl: { type: DataTypes.STRING },
    imagePublicId: { type: DataTypes.STRING },
    imageHash: { type: DataTypes.STRING },
    schoolId: { type: DataTypes.UUID, allowNull: false },
  },
  { tableName: "staff", timestamps: true }
);

export default Staff;
