const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  passwordHash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: "password_hash"
  },
  role: {
    type: DataTypes.ENUM("CREATOR", "FOLLOWER"),
    allowNull: false
  }
}, {
  tableName: "users",
  underscored: true,
  defaultScope: {
    attributes: { exclude: ["passwordHash"] }
  },
  scopes: {
    withPassword: { attributes: ["id", "name", "email", "passwordHash", "role", "createdAt", "updatedAt"] }
  }
});

module.exports = User;
