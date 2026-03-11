import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const {
  DATABASE_URL,
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_DB,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
} = process.env;

const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, {
      dialect: "postgres",
      logging: false,
    })
  : new Sequelize(POSTGRES_DB, POSTGRES_USER, POSTGRES_PASSWORD, {
      host: POSTGRES_HOST || "localhost",
      port: POSTGRES_PORT ? Number(POSTGRES_PORT) : 5432,
      dialect: "postgres",
      logging: false,
    });

export default sequelize;
