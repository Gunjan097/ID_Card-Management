import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const IdCardTemplate = sequelize.define(
  "IdCardTemplate",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    templateName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    templatePreview: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fieldsIncluded: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { tableName: "id_card_templates", timestamps: true }
);

export default IdCardTemplate;
