const { Sequelize } = require("sequelize");
require("dotenv").config();

if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL no está definido. Configúralo antes de usar la base de datos.");
}

const useSsl = process.env.DATABASE_URL?.includes("sslmode=require") || process.env.NODE_ENV === "production";

const sequelize = new Sequelize(process.env.DATABASE_URL || "postgres://invalid:invalid@localhost:5432/invalid", {
  dialect: "postgres",
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
  dialectOptions: useSsl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    : {}
});

module.exports = sequelize;
