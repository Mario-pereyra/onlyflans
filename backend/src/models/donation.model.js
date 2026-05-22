const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Donation = sequelize.define("Donation", {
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
  },
  flanQuantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "flan_quantity",
    validate: { min: 1 }
  }
}, {
  tableName: "donations",
  underscored: true
});

module.exports = Donation;
