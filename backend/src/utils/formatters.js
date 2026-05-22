const { FLAN_PRICE_BS } = require("./constants");

function formatUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
}

function formatGoal(goal) {
  if (!goal) return null;
  return {
    id: goal.id,
    creatorId: goal.creatorId,
    title: goal.title,
    description: goal.description,
    createdAt: goal.createdAt,
    updatedAt: goal.updatedAt
  };
}

function formatCreator(profile, extras = {}) {
  if (!profile) return null;
  return {
    creatorId: profile.userId,
    publicName: profile.publicName,
    bio: profile.bio,
    profileImageUrl: profile.profileImageUrl,
    bannerImageUrl: profile.bannerImageUrl,
    goal: formatGoal(extras.goal || profile.user?.goal),
    isFavorite: Boolean(extras.isFavorite),
    hasDonated: Boolean(extras.hasDonated)
  };
}

function formatPost(post, extras = {}) {
  return {
    postId: post.id,
    creatorId: post.creatorId,
    creatorName: extras.creatorName || post.creator?.creatorProfile?.publicName || post.creator?.name,
    creatorProfileImageUrl: extras.creatorProfileImageUrl || post.creator?.creatorProfile?.profileImageUrl || null,
    text: post.text,
    imageUrl: post.imageUrl,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    comments: extras.comments
  };
}

function formatDonation(donation, extras = {}) {
  const flanQuantity = donation.flanQuantity;
  return {
    donationId: donation.id,
    followerId: donation.followerId,
    followerName: donation.follower?.name,
    creatorId: donation.creatorId,
    creatorName: donation.creator?.creatorProfile?.publicName || donation.creator?.name || extras.creatorName,
    flanQuantity,
    amountBs: flanQuantity * FLAN_PRICE_BS,
    createdAt: donation.createdAt
  };
}

module.exports = { formatUser, formatGoal, formatCreator, formatPost, formatDonation };
