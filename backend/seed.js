import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import { sequelize, SuperAdmin, Admin, School, Student, Staff } from "./models/index.js";

const PASSWORD = "Password123!";

async function seed() {
  console.log("Seeding database...");
  await sequelize.authenticate();
  await sequelize.sync({ force: true });

  const hashed = await bcrypt.hash(PASSWORD, 10);

  const superAdmin = await SuperAdmin.create({
    name: "Root SuperAdmin",
    email: "superadmin@example.com",
    password: hashed,
  });

  const admin = await Admin.create({
    username: "Alice Admin",
    email: "admin@example.com",
    password: hashed,
    createdBy: superAdmin.id,
    permissions: { manageSchools: true, exportData: true },
  });

  const school = await School.create({
    schoolName: "Greenwood High",
    email: "school@example.com",
    password: hashed,
    address: "123 School Lane",
    phoneNumber: "1234567890",
    pincode: "560001",
    classes: ["Grade 1", "Grade 2", "Grade 3"],
    createdBy: admin.id,
  });

  await Student.bulkCreate([
    {
      schoolId: school.id,
      name: "John Doe",
      className: "Grade 1",
      gender: "Male",
      rollNo: "1",
      uniqueId: "STD-001",
    },
    {
      schoolId: school.id,
      name: "Jane Smith",
      className: "Grade 2",
      gender: "Female",
      rollNo: "2",
      uniqueId: "STD-002",
    },
  ]);

  await Staff.bulkCreate([
    {
      schoolId: school.id,
      name: "Mr. Teacher",
      post: "Teacher",
      phone1: "9876543210",
      email: "teacher@example.com",
    },
    {
      schoolId: school.id,
      name: "Ms. Clerk",
      post: "Clerk",
      phone1: "9123456780",
      email: "clerk@example.com",
    },
  ]);

  console.log("Seed complete.");
  console.log("Login creds for all users:", { email: "superadmin@example.com", password: PASSWORD });
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
