import sequelize from "../config/database.js";
import Admin from "./Admin.js";
import SuperAdmin from "./SuperAdmin.js";
import School from "./School.js";
import ClassModel from "./Class.js";
import Student from "./Student.js";
import Staff from "./Staff.js";
import IdCardTemplate from "./IdCardTemplate.js";

// Associations
SuperAdmin.hasMany(Admin, { foreignKey: "createdBy" });
Admin.belongsTo(SuperAdmin, { foreignKey: "createdBy" });

Admin.hasMany(School, { foreignKey: "createdBy" });
School.belongsTo(Admin, { foreignKey: "createdBy" });

School.hasMany(ClassModel, { foreignKey: "schoolId", as: "classEntities" });
ClassModel.belongsTo(School, { foreignKey: "schoolId" });

School.hasMany(Student, { foreignKey: "schoolId" });
Student.belongsTo(School, { foreignKey: "schoolId" });

School.hasMany(Staff, { foreignKey: "schoolId" });
Staff.belongsTo(School, { foreignKey: "schoolId" });

Admin.hasMany(IdCardTemplate, { foreignKey: "createdBy" });
IdCardTemplate.belongsTo(Admin, { foreignKey: "createdBy" });

export {
  sequelize,
  Admin,
  SuperAdmin,
  School,
  ClassModel,
  Student,
  Staff,
  IdCardTemplate,
};
