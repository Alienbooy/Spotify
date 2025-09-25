const { sequelize } = require("../config/db.config");

console.log('Inicializando modelos...');
const Artista = require("./artista")(sequelize);
const Genero = require("./genero")(sequelize);
const Album = require("./album")(sequelize);
const Cancion = require("./cancion")(sequelize);
const ArtistaxGenero = require("./artistaxgenero")(sequelize);
console.log('Modelos inicializados:', Object.keys({ Artista, Genero, Album, Cancion, ArtistaxGenero }));


// Relacion Artista y Genero
Artista.belongsToMany(Genero, { through: ArtistaxGenero, foreignKey: 'artistaId', otherKey: 'generoId' });
Genero.belongsToMany(Artista, { through: ArtistaxGenero, foreignKey: 'generoId', otherKey: 'artistaId' });

// Asociacion directa para incluir el ArtistaxGenero
ArtistaxGenero.belongsTo(Artista, { foreignKey: 'artistaId' });
ArtistaxGenero.belongsTo(Genero, { foreignKey: 'generoId' });

console.log('Asociaciones ArtistaGenero listas');

Artista.hasMany(Album, { foreignKey: 'artistaId', as: 'albumes' });
Album.belongsTo(Artista, { foreignKey: 'artistaId', as: 'artista' });

Album.hasMany(Cancion, { foreignKey: 'albumId', as: 'canciones' });
Cancion.belongsTo(Album, { foreignKey: 'albumId', as: 'album' });
console.log('albumes y canciones');

module.exports = {
    Artista,
    Genero,
    Album,
    Cancion,
    ArtistaxGenero,
    sequelize,
    Sequelize: sequelize.Sequelize
}