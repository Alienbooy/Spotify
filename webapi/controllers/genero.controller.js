
const { Genero, Artista } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const genero = await Genero.create(req.body);
      res.status(201).json(genero);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async findAll(req, res) {
    try {
      const generos = await Genero.findAll();
      res.json(generos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async findOne(req, res) {
    try {
      const genero = await Genero.findByPk(req.params.id);
      if (!genero) return res.status(404).json({ error: 'No encontrado' });
      res.json(genero);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const genero = await Genero.findByPk(req.params.id);
      if (!genero) return res.status(404).json({ error: 'No encontrado' });
      await genero.update(req.body);
      res.json(genero);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async delete(req, res) {
    try {
      const genero = await Genero.findByPk(req.params.id);
      if (!genero) return res.status(404).json({ error: 'No encontrado' });
      await genero.destroy();
      res.json({ message: 'Eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async artistas(req, res) {
    try {
      const genero = await Genero.findByPk(req.params.id);
      if (!genero) return res.status(404).json({ error: 'No encontrado' });
      console.log('Métodos disponibles en genero:', Object.keys(genero.__proto__));
      const artistas = await genero.getArtista();
      res.json(artistas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};