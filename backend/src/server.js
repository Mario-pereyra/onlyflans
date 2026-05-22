require("dotenv").config();
const app = require("./app");
const { sequelize } = require("./models");

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () => {
      console.log(`OnlyFlans API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("No se pudo conectar con la base de datos:", error.message);
    process.exit(1);
  }
}

start();
