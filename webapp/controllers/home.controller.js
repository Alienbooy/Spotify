const generoService = require('../services/genero');
const albumService = require('../services/album');
const artistaService = require('../services/artista');

module.exports = {
  async home(req, res) {
    try {
      const [generos, albumes, artistas] = await Promise.all([
        generoService.getGeneros(),
        albumService.getAlbumes(),
        artistaService.getArtistas()
      ]);
      res.render('home/index', { generos, albumes, artistas, error: null, BASE_URL: process.env.BASE_URL });
    } catch (err) {
      res.render('home/index', { generos: [], albumes: [], artistas: [], error: 'No se pudieron cargar los datos', BASE_URL: process.env.BASE_URL });
    }
  }
};
