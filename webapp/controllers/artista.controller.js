const artistaService = require('../services/artista');

module.exports = {
  async detalle(req, res) {
    try {
      const artista = await artistaService.getArtista(req.params.id);
      const albumes = await artistaService.getAlbumesDeArtista(req.params.id);
      res.render('artistas/detalle', { artista, albumes, BASE_URL: process.env.BASE_URL });
    } catch (err) {
      res.render('artistas/detalle', { artista: {}, albumes: [], BASE_URL: process.env.BASE_URL, error: 'No se pudo cargar el artista' });
    }
  }
};
