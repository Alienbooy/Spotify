const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Genero = sequelize.define('Genero', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });
  return Genero;
};