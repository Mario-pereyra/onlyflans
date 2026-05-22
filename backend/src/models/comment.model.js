const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Comment = sequelize.define("Comment", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  postId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "post_id"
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
  content: {
    type: DataTypes.STRING(500),
    allowNull: false
  }
}, {
  tableName: "comments",
  underscored: true
});

module.exports = Comment;
