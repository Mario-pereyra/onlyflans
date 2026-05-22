require("dotenv").config();

const useSsl = process.env.DATABASE_URL?.includes("sslmode=require") || process.env.NODE_ENV === "production";

const base = {
  url: process.env.DATABASE_URL,
  dialect: "postgres",
  logging: false,
  dialectOptions: useSsl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    : {}
};

module.exports = {
  development: base,
  test: base,
  production: base
};
