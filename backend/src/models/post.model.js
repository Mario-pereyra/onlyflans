const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Post = sequelize.define("Post", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  creatorId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "creator_id"
  },
  text: {
    type: DataTypes.STRING(2000),
    allowNull: false
  },
  imageUrl: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: "image_url"
  },
  imagePublicId: {
    type: DataTypes.STRING(255),
    allowNull: true,
    field: "image_public_id"
  }
}, {
  tableName: "posts",
  underscored: true
});

module.exports = Post;
