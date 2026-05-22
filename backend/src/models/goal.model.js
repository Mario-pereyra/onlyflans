const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Goal = sequelize.define("Goal", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  creatorId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    field: "creator_id"
  },
  title: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.STRING(500),
    allowNull: false
  }
}, {
  tableName: "goals",
  underscored: true
});

module.exports = Goal;
