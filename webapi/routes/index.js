const artistaRoutes = require('./artista.routes');
const generoRoutes = require('./genero.routes');
const albumRoutes = require('./album.routes');
const cancionRoutes = require('./cancion.routes');
const artistaxgeneroRoutes = require('./artistaxgenero.routes');
const searchRoutes = require('./search.routes');

module.exports = app => {
    app.use('/api/artistas', artistaRoutes);
    app.use('/api/generos', generoRoutes);
    app.use('/api/albumes', albumRoutes);
    app.use('/api/canciones', cancionRoutes);
    app.use('/api/artistaxgenero', artistaxgeneroRoutes);
    app.use('/api/search', searchRoutes);
};