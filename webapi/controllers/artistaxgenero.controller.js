const { ArtistaxGenero, Artista, Genero } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const relation = await ArtistaxGenero.create(req.body);
      res.status(201).json(relation);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async findAll(req, res) {
    try {
      const relations = await ArtistaxGenero.findAll({
        include: [
          { model: Artista },
          { model: Genero }
        ]
      });
      res.json(relations);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const relation = await ArtistaxGenero.findByPk(req.params.id);
      if (!relation) return res.status(404).json({ error: 'No encontrado' });
      await relation.update({
        artistaId: req.body.artistaId,
        generoId: req.body.generoId
      });
      res.json(relation);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async delete(req, res) {
    try {
      const relation = await ArtistaxGenero.findByPk(req.params.id);
      if (!relation) return res.status(404).json({ error: 'No encontrado' });
      await relation.destroy();
      res.json({ message: 'Eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};