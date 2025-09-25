const searchService = require('../services/search');

module.exports = {
  async global(req, res) {
    const q = req.query.q || '';
    try {
      const { artistas, albumes, canciones } = await searchService.searchGlobal(q);
      res.render('search/results', { q, artistas, albumes, canciones, BASE_URL: process.env.BASE_URL, error: null });
    } catch (err) {
      res.render('search/results', { q, artistas: [], albumes: [], canciones: [], BASE_URL: process.env.BASE_URL, error: 'No se pudo realizar la búsqueda' });
    }
  }
};
