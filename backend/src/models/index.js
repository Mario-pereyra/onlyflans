const sequelize = require("../config/database");
const User = require("./user.model");
const CreatorProfile = require("./creator-profile.model");
const Goal = require("./goal.model");
const Post = require("./post.model");
const Donation = require("./donation.model");
const CreatorAccess = require("./creator-access.model");
const Favorite = require("./favorite.model");
const Comment = require("./comment.model");

User.hasOne(CreatorProfile, { foreignKey: "userId", as: "creatorProfile", onDelete: "CASCADE" });
CreatorProfile.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasOne(Goal, { foreignKey: "creatorId", as: "goal", onDelete: "CASCADE" });
Goal.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

User.hasMany(Post, { foreignKey: "creatorId", as: "posts", onDelete: "CASCADE" });
Post.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

User.hasMany(Donation, { foreignKey: "followerId", as: "donationsMade", onDelete: "CASCADE" });
User.hasMany(Donation, { foreignKey: "creatorId", as: "donationsReceived", onDelete: "CASCADE" });
Donation.belongsTo(User, { foreignKey: "followerId", as: "follower" });
Donation.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

User.hasMany(CreatorAccess, { foreignKey: "followerId", as: "accesses", onDelete: "CASCADE" });
CreatorAccess.belongsTo(User, { foreignKey: "followerId", as: "follower" });
CreatorAccess.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

User.hasMany(Favorite, { foreignKey: "followerId", as: "favorites", onDelete: "CASCADE" });
Favorite.belongsTo(User, { foreignKey: "followerId", as: "follower" });
Favorite.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

Post.hasMany(Comment, { foreignKey: "postId", as: "comments", onDelete: "CASCADE" });
Comment.belongsTo(Post, { foreignKey: "postId", as: "post" });
Comment.belongsTo(User, { foreignKey: "followerId", as: "follower" });
Comment.belongsTo(User, { foreignKey: "creatorId", as: "creator" });

module.exports = {
  sequelize,
  User,
  CreatorProfile,
  Goal,
  Post,
  Donation,
  CreatorAccess,
  Favorite,
  Comment
};
