const { Artista, Album, Cancion } = require('../models');
const { Op } = require('sequelize');

module.exports = {
  async search(req, res) {
    const q = req.query.q || '';
    try {
      const [artistas, albumes, canciones] = await Promise.all([
        Artista.findAll({ where: { nombre: { [Op.like]: `%${q}%` } } }),
        Album.findAll({ where: { nombre: { [Op.like]: `%${q}%` } } }),
        Cancion.findAll({ where: { nombre: { [Op.like]: `%${q}%` } } })
      ]);
      res.json({ artistas, albumes, canciones });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
