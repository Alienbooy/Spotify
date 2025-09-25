const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Artista = sequelize.define('Artista', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    imagen: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });
  return Artista;
};