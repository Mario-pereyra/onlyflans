const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CreatorAccess = sequelize.define("CreatorAccess", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  followerId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "follower_id"
  },
  creatorId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "creator_id"
  }
}, {
  tableName: "creator_access",
  underscored: true,
  indexes: [{ unique: true, fields: ["follower_id", "creator_id"] }]
});

module.exports = CreatorAccess;
