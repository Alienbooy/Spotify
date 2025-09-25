const { Cancion, Album, Artista } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      let data = {
        nombre: req.body.nombre || null,
        albumId: req.body.albumId || null,
        artistaId: req.body.artistaId || null
      };
      const path = require('path');
      
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const ext = path.extname(imagen.name);
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
        const uploadPath = path.join(__dirname, '../public/uploads/canciones/', uniqueName);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/canciones/' + uniqueName;
      }
      // Archivos mp3
      if (req.files && req.files.archivo) {
        const archivo = req.files.archivo;
        const ext = path.extname(archivo.name);
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
        const uploadPath = path.join(__dirname, '../public/uploads/mp3/', uniqueName);
        await archivo.mv(uploadPath);
        data.archivo = '/uploads/mp3/' + uniqueName;
      }
      const cancion = await Cancion.create(data);
      res.status(201).json(cancion);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async findAll(req, res) {
    try {
      const canciones = await Cancion.findAll({
        include: [
          {
            model: Album,
            as: 'album',
            include: [
              { model: Artista, as: 'artista' }
            ]
          }
        ]
      });
      res.json(canciones);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async findOne(req, res) {
    try {
      const cancion = await Cancion.findByPk(req.params.id, { include: [{ model: Album, as: 'album' }] });
      if (!cancion) return res.status(404).json({ error: 'No encontrado' });
      res.json(cancion);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const cancion = await Cancion.findByPk(req.params.id);
      if (!cancion) return res.status(404).json({ error: 'No encontrado' });
      let data = {
        nombre: req.body.nombre,
        albumId: req.body.albumId,
        artistaId: req.body.artistaId
      };
      const path = require('path');
      if (req.files && req.files.imagen) {
        const imagen = req.files.imagen;
        const ext = path.extname(imagen.name);
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
        const uploadPath = path.join(__dirname, '../public/uploads/canciones/', uniqueName);
        await imagen.mv(uploadPath);
        data.imagen = '/uploads/canciones/' + uniqueName;
      }
      // Archivo mp3
      if (req.files && req.files.archivo) {
        const archivo = req.files.archivo;
        const ext = path.extname(archivo.name);
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
        const uploadPath = path.join(__dirname, '../public/uploads/mp3/', uniqueName);
        await archivo.mv(uploadPath);
        data.archivo = '/uploads/mp3/' + uniqueName;
      }
      await cancion.update(data);
      res.json(cancion);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async delete(req, res) {
    try {
      const cancion = await Cancion.findByPk(req.params.id);
      if (!cancion) return res.status(404).json({ error: 'No encontrado' });
      await cancion.destroy();
      res.json({ message: 'Eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};