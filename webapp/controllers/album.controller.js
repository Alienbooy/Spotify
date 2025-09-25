const albumService = require('../services/album');

module.exports = {
  async detalle(req, res) {
    try {
      const album = await albumService.getAlbum(req.params.id);
      let canciones = await albumService.getCancionesDeAlbum(req.params.id);
      res.render('albumes/detalle', { album, canciones, BASE_URL: process.env.BASE_URL });
    } catch (err) {
      res.render('albumes/detalle', { album: {}, canciones: [], BASE_URL: process.env.BASE_URL, error: 'No se pudo cargar el álbum' });
    }
  }
};
