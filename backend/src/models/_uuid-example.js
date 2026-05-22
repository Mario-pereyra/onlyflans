const { DataTypes } = require("sequelize");

/**
 * Ejemplo de campo UUID para modelos Sequelize.
 */
const uuidPrimaryKey = {
  type: DataTypes.UUID,
  defaultValue: DataTypes.UUIDV4,
  primaryKey: true
};

module.exports = {
  uuidPrimaryKey
};
