const { Album, Artista, Cancion } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      let data = {
        nombre: req.body.nombre || null,
        artistaId: req.body.artistaId || null
      };
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const path = require('path');
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(imagen.name);
        const uploadPath = path.join(__dirname, '../public/uploads/albumes/', uniqueName);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/albumes/' + uniqueName;
      }
      const album = await Album.create(data);
      res.status(201).json(album);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async findAll(req, res) {
    try {
  const albumes = await Album.findAll({ include: { model: Artista, as: 'artista' } });
      res.json(albumes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async findOne(req, res) {
    try {
  const album = await Album.findByPk(req.params.id, { include: { model: Artista, as: 'artista' } });
      if (!album) return res.status(404).json({ error: 'No encontrado' });
      res.json(album);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const album = await Album.findByPk(req.params.id);
      if (!album) return res.status(404).json({ error: 'No encontrado' });
      let data = {
        nombre: req.body.nombre,
        artistaId: req.body.artistaId
      };
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const path = require('path');
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(imagen.name);
        const uploadPath = path.join(__dirname, '../public/uploads/albumes/', uniqueName);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/albumes/' + uniqueName;
      }
      await album.update(data);
      res.json(album);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async delete(req, res) {
    try {
      const album = await Album.findByPk(req.params.id);
      if (!album) return res.status(404).json({ error: 'No encontrado' });
      await album.destroy();
      res.json({ message: 'Eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async canciones(req, res) {
    try {
      const album = await Album.findByPk(req.params.id);
      if (!album) return res.status(404).json({ error: 'No encontrado' });
      const canciones = await album.getCanciones();
      res.json(canciones);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};