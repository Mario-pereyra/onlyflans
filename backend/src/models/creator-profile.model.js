const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CreatorProfile = sequelize.define("CreatorProfile", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    field: "user_id"
  },
  publicName: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    field: "public_name"
  },
  bio: {
    type: DataTypes.STRING(500),
    allowNull: false,
    defaultValue: ""
  },
  profileImageUrl: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: "profile_image_url"
  },
  profileImagePublicId: {
    type: DataTypes.STRING(255),
    allowNull: true,
    field: "profile_image_public_id"
  },
  bannerImageUrl: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: "banner_image_url"
  },
  bannerImagePublicId: {
    type: DataTypes.STRING(255),
    allowNull: true,
    field: "banner_image_public_id"
  }
}, {
  tableName: "creator_profiles",
  underscored: true
});

module.exports = CreatorProfile;
