import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ClassModel = sequelize.define(
  "Class",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    className: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    schoolId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: "classes",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["className", "schoolId"],
      },
    ],
  }
);

export default ClassModel;
