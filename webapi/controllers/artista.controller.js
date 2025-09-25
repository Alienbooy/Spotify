const { Artista, Genero, Album } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      console.log('BODY:', req.body);
      console.log('FILES:', req.files);
      let data = {
        nombre: req.body.nombre || null
      };
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const path = require('path');
        const uploadPath = path.join(__dirname, '../public/uploads/artistas/', imagen.name);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/artistas/' + imagen.name;
      }
      const artista = await Artista.create(data);
      res.status(201).json(artista);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async findAll(req, res) {
    try {
      const artistas = await Artista.findAll({ include: Genero });
      res.json(artistas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async findOne(req, res) {
    try {
      const artista = await Artista.findByPk(req.params.id, { include: Genero });
      if (!artista) return res.status(404).json({ error: 'No encontrado' });
      res.json(artista);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const artista = await Artista.findByPk(req.params.id);
      if (!artista) return res.status(404).json({ error: 'No encontrado' });
      let data = req.body;
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const path = require('path');
        const uploadPath = path.join(__dirname, '../public/uploads/artistas/', imagen.name);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/artistas/' + imagen.name;
      }
      await artista.update(data);
      res.json(artista);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async delete(req, res) {
    try {
      const artista = await Artista.findByPk(req.params.id);
      if (!artista) return res.status(404).json({ error: 'No encontrado' });
      await artista.destroy();
      res.json({ message: 'Eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async albumes(req, res) {
    try {
      const artista = await Artista.findByPk(req.params.id);
      if (!artista) return res.status(404).json({ error: 'No encontrado' });
      const albumes = await artista.getAlbumes();
      res.json(albumes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async canciones(req, res) {
    try {
      const { Cancion } = require('../models');
      const artista = await Artista.findByPk(req.params.id);
      if (!artista) return res.status(404).json({ error: 'No encontrado' });
      
      const albumes = await artista.getAlbumes();
      const albumIds = albumes.map(a => a.id);
      
      const canciones = await Cancion.findAll({ where: { albumId: albumIds.length ? albumIds : null } });
      res.json(canciones);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};