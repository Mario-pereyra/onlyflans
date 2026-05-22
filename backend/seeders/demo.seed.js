require("dotenv").config();
const bcrypt = require("bcryptjs");
const { sequelize, User, CreatorProfile, Goal, Post, Donation, CreatorAccess, Favorite, Comment } = require("../src/models");
const { toStaticUrl } = require("../src/utils/runtime");

const password = "Password123!";

const asset = (relativePath) => toStaticUrl(`demo/${relativePath}`);

const demo = {
  creators: [
    {
      name: "Ana Creativa",
      email: "ana.creator@example.com",
      publicName: "Ana Creativa",
      bio: "Ilustradora y creadora de contenido visual. Comparto procesos, bocetos, timelapses y recursos creativos.",
      profileImageUrl: asset("profiles/ana-creativa-profile.png"),
      bannerImageUrl: asset("banners/ana-creativa-banner.png"),
      goal: { title: "Mejorar mi estudio creativo", description: "Quiero renovar mi tablet y equipo de iluminación para publicar procesos y tutoriales con mejor calidad." },
      posts: [
        { text: "Hoy comparto mi flujo para pintar paisajes digitales paso a paso." },
        { text: "Así quedó una de mis últimas ilustraciones después de la etapa de color y detalle.", imageUrl: asset("posts/ana-creativa-post-1.png"), imagePublicId: null },
        { text: "Gracias por apoyar mis recursos creativos. Esta semana subiré una guía sobre composición y color." }
      ]
    },
    {
      name: "Bruno Sonoro",
      email: "bruno.creator@example.com",
      publicName: "Bruno Sonoro",
      bio: "Músico y productor independiente. Subo demos, sesiones acústicas y avances de nuevas canciones.",
      profileImageUrl: asset("profiles/bruno-sonoro-profile.png"),
      bannerImageUrl: asset("banners/bruno-sonoro-banner.png"),
      goal: { title: "Grabar un EP en casa", description: "Con tu apoyo podré mejorar el estudio casero y dedicar más tiempo a grabar nuevas canciones." },
      posts: [
        { text: "Hoy terminé una nueva maqueta acústica y pronto subiré la letra completa." },
        { text: "Una mirada a mi sesión nocturna de grabación en el home studio.", imageUrl: asset("posts/bruno-sonoro-post-1.png"), imagePublicId: null },
        { text: "Celebrando el apoyo de la comunidad con un flan casero después de una sesión larga de mezcla.", imageUrl: asset("posts/bruno-sonoro-post-2-flan.png"), imagePublicId: null }
      ]
    }
  ],
  followers: [
    { name: "Carla Fan", email: "carla.follower@example.com" },
    { name: "Diego Apoya", email: "diego.follower@example.com" }
  ]
};

async function upsertUser({ name, email, role }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await User.unscoped().findOrCreate({
    where: { email },
    defaults: { name, email, role, passwordHash }
  });
  if (user.name !== name || user.role !== role) await user.update({ name, role });
  return user;
}

async function run() {
  await sequelize.authenticate();

  const creators = [];
  for (const creatorSeed of demo.creators) {
    const user = await upsertUser({ name: creatorSeed.name, email: creatorSeed.email, role: "CREATOR" });
    const [profile] = await CreatorProfile.findOrCreate({
      where: { userId: user.id },
      defaults: {
        publicName: creatorSeed.publicName,
        bio: creatorSeed.bio,
        profileImageUrl: creatorSeed.profileImageUrl,
        bannerImageUrl: creatorSeed.bannerImageUrl,
        profileImagePublicId: null,
        bannerImagePublicId: null
      }
    });
    await profile.update({
      publicName: creatorSeed.publicName,
      bio: creatorSeed.bio,
      profileImageUrl: creatorSeed.profileImageUrl,
      bannerImageUrl: creatorSeed.bannerImageUrl,
      profileImagePublicId: null,
      bannerImagePublicId: null
    });
    const [goal] = await Goal.findOrCreate({ where: { creatorId: user.id }, defaults: { creatorId: user.id, ...creatorSeed.goal } });
    await goal.update(creatorSeed.goal);

    const existingPosts = await Post.findAll({ where: { creatorId: user.id }, order: [["createdAt", "ASC"]] });
    if (existingPosts.length === 0) {
      for (const post of creatorSeed.posts) {
        await Post.create({
          creatorId: user.id,
          text: post.text,
          imageUrl: post.imageUrl || null,
          imagePublicId: post.imagePublicId || null
        });
      }
    } else {
      for (let i = 0; i < creatorSeed.posts.length; i += 1) {
        if (existingPosts[i]) {
          await existingPosts[i].update({
            text: creatorSeed.posts[i].text,
            imageUrl: creatorSeed.posts[i].imageUrl || null,
            imagePublicId: creatorSeed.posts[i].imagePublicId || null
          });
        } else {
          await Post.create({
            creatorId: user.id,
            text: creatorSeed.posts[i].text,
            imageUrl: creatorSeed.posts[i].imageUrl || null,
            imagePublicId: creatorSeed.posts[i].imagePublicId || null
          });
        }
      }
    }
    creators.push(user);
  }

  const followers = [];
  for (const followerSeed of demo.followers) {
    followers.push(await upsertUser({ ...followerSeed, role: "FOLLOWER" }));
  }

  const [carla, diego] = followers;
  const [ana, bruno] = creators;

  const donationsSeed = [
    { follower: carla, creator: ana, flanQuantity: 3 },
    { follower: carla, creator: bruno, flanQuantity: 1 },
    { follower: diego, creator: bruno, flanQuantity: 5 }
  ];

  for (const item of donationsSeed) {
    const exists = await Donation.findOne({ where: { followerId: item.follower.id, creatorId: item.creator.id, flanQuantity: item.flanQuantity } });
    if (!exists) await Donation.create({ followerId: item.follower.id, creatorId: item.creator.id, flanQuantity: item.flanQuantity });
    await CreatorAccess.findOrCreate({ where: { followerId: item.follower.id, creatorId: item.creator.id }, defaults: { followerId: item.follower.id, creatorId: item.creator.id } });
    await Favorite.findOrCreate({ where: { followerId: item.follower.id, creatorId: item.creator.id }, defaults: { followerId: item.follower.id, creatorId: item.creator.id } });
  }

  await Favorite.findOrCreate({ where: { followerId: diego.id, creatorId: ana.id }, defaults: { followerId: diego.id, creatorId: ana.id } });

  const anaPost = await Post.findOne({ where: { creatorId: ana.id } });
  const brunoPost = await Post.findOne({ where: { creatorId: bruno.id } });
  if (anaPost && !(await Comment.findOne({ where: { postId: anaPost.id, followerId: carla.id } }))) {
    await Comment.create({ postId: anaPost.id, followerId: carla.id, creatorId: ana.id, content: "Me encantó este contenido, muy útil." });
  }
  if (brunoPost && !(await Comment.findOne({ where: { postId: brunoPost.id, followerId: diego.id } }))) {
    await Comment.create({ postId: brunoPost.id, followerId: diego.id, creatorId: bruno.id, content: "La sesión se ve genial, gracias por compartir el proceso." });
  }

  console.log("Seed demo completado.");
  console.log("Contraseña demo para todas las cuentas:", password);
  console.log("Base URL para assets demo:", process.env.SERVER_URL || `http://localhost:${process.env.PORT || 4000}`);
  await sequelize.close();
}

run().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exit(1);
});
