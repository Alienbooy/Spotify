const generoService = require('../services/genero');

module.exports = {
  async artistasPorGenero(req, res) {
    try {
      const artistas = await generoService.getArtistasPorGenero(req.params.id);
      res.render('generos/artistas', { artistas, generoId: req.params.id, BASE_URL: process.env.BASE_URL });
    } catch (err) {
      res.render('generos/artistas', { artistas: [], generoId: req.params.id, BASE_URL: process.env.BASE_URL, error: 'No se pudieron cargar los artistas' });
    }
  }
};
