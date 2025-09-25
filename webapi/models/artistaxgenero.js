const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ArtistaxGenero = sequelize.define('ArtistaxGenero', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    artistaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Artista',
        key: 'id'
      },
      onDelete: 'CASCADE'
    },
    generoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Genero',
        key: 'id'
      },
      onDelete: 'CASCADE'
    }
  }, {
    timestamps: true,
    tableName: 'ArtistaxGeneros'
  });
  return ArtistaxGenero;
};