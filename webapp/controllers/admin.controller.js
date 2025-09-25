const axios = require('axios');
const FormData = require('form-data');
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

module.exports = {
  async eliminarArtistaGenero(req, res) {
    try {
      const artistaxgeneroService = require('../services/artistaxgenero');
      await artistaxgeneroService.deleteRelacion(req.params.id);
      res.redirect('/admin/artista-genero?success=1');
    } catch (err) {
      res.redirect('/admin/artista-genero?success=0');
    }
  },

  async getEditarArtistaGeneroForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const generoService = require('../services/genero');
      const artistaxgeneroService = require('../services/artistaxgenero');
      const [artistas, generos, relacion] = await Promise.all([
        artistaService.getArtistas(),
        generoService.getGeneros(),
        artistaxgeneroService.getRelacion(req.params.id)
      ]);
      res.render('admin/editar-artista-genero', { BASE_URL, artistas, generos, relacion });
    } catch (err) {
      res.redirect('/admin/artista-genero?success=0');
    }
  },

  async postEditarArtistaGenero(req, res) {
    try {
      const artistaxgeneroService = require('../services/artistaxgenero');
      const artistaId = Number(req.body.artistaId);
      const generoId = Number(req.body.generoId);
      await artistaxgeneroService.updateRelacion(req.params.id, {
        artistaId,
        generoId
      });
      res.redirect('/admin/artista-genero?success=1');
    } catch (err) {
      res.redirect('/admin/artista-genero?success=0');
    }
  },
  async eliminarArtista(req, res) {
    try {
      const artistaService = require('../services/artista');
      await artistaService.deleteArtista(req.params.id);
      res.redirect('/admin/artista?success=1');
    } catch (err) {
      res.redirect('/admin/artista?success=0');
    }
  },

  async getEditarArtistaForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const artista = await artistaService.getArtista(req.params.id);
      res.render('admin/editar-artista', { BASE_URL, artista });
    } catch (err) {
      res.redirect('/admin/artista?success=0');
    }
  },

  async postEditarArtista(req, res) {
    try {
      const artistaService = require('../services/artista');
      const FormData = require('form-data');
      const form = new FormData();
      form.append('nombre', req.body.nombre);
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await artistaService.updateArtista(req.params.id, form, form.getHeaders());
      res.redirect('/admin/artista?success=1');
    } catch (err) {
      res.redirect('/admin/artista?success=0');
    }
  },
  async getGeneroForm(req, res) {
    try {
      const generoService = require('../services/genero');
      const generos = await generoService.getGeneros();
      res.render('admin/genero', { BASE_URL, success: req.query.success, nombre: req.query.nombre, generos });
    } catch (err) {
      res.render('admin/genero', { BASE_URL, success: req.query.success, nombre: req.query.nombre, generos: [] });
    }
  },
  async postGenero(req, res) {
    try {
      const { nombre } = req.body;
      await axios.post(`${BASE_URL}/api/generos`, { nombre });
      res.redirect(`/admin/genero?success=1&nombre=${encodeURIComponent(nombre)}`);
    } catch (err) {
      res.redirect('/admin/genero?success=0');
    }
  },
  async eliminarGenero(req, res) {
    try {
      const generoService = require('../services/genero');
      await generoService.deleteGenero(req.params.id);
      res.redirect('/admin/genero?success=1');
    } catch (err) {
      res.redirect('/admin/genero?success=0');
    }
  },

  async getEditarGeneroForm(req, res) {
    try {
      const generoService = require('../services/genero');
      const genero = await generoService.getGeneros().then(generos => generos.find(g => g.id == req.params.id));
      res.render('admin/editar-genero', { BASE_URL, genero });
    } catch (err) {
      res.redirect('/admin/genero?success=0');
    }
  },

  async postEditarGenero(req, res) {
    try {
      const generoService = require('../services/genero');
      await generoService.updateGenero(req.params.id, { nombre: req.body.nombre });
      res.redirect('/admin/genero?success=1');
    } catch (err) {
      res.redirect('/admin/genero?success=0');
    }
  },

  async getArtistaForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const artistas = await artistaService.getArtistas();
        res.render('admin/artista', { BASE_URL, success: req.query.success, nombre: req.query.nombre, artistas });
    } catch (err) {
      res.render('admin/artista', { BASE_URL, success: req.query.success, nombre: req.query.nombre, artistas: [] });
    }
  },
  async postArtista(req, res) {
    try {
      const form = new FormData();
      form.append('nombre', req.body.nombre);
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await axios.post(`${BASE_URL}/api/artistas`, form, { headers: form.getHeaders() });
      res.redirect(`/admin/artista?success=1&nombre=${encodeURIComponent(req.body.nombre)}`);
    } catch (err) {
      res.redirect('/admin/artista?success=0');
    }
  },

  async getAlbumForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const albumService = require('../services/album');
      const [artistas, albumes] = await Promise.all([
        artistaService.getArtistas(),
        albumService.getAlbumes()
      ]);
      res.render('admin/album', { BASE_URL, success: req.query.success, nombre: req.query.nombre, artistas, albumes });
    } catch (err) {
      res.render('admin/album', { BASE_URL, success: req.query.success, nombre: req.query.nombre, artistas: [], albumes: [] });
    }
  },

  async eliminarAlbum(req, res) {
    try {
      const albumService = require('../services/album');
      await albumService.deleteAlbum(req.params.id);
      res.redirect('/admin/album?success=1');
    } catch (err) {
      res.redirect('/admin/album?success=0');
    }
  },

  async getEditarAlbumForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const albumService = require('../services/album');
      const [artistas, album] = await Promise.all([
        artistaService.getArtistas(),
        albumService.getAlbum(req.params.id)
      ]);
      res.render('admin/editar-album', { BASE_URL, artistas, album });
    } catch (err) {
      res.redirect('/admin/album?success=0');
    }
  },

  async postEditarAlbum(req, res) {
    try {
      const albumService = require('../services/album');
      const FormData = require('form-data');
      const form = new FormData();
      form.append('nombre', req.body.nombre);
      form.append('artistaId', req.body.artistaId);
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await albumService.updateAlbum(req.params.id, form, form.getHeaders());
      res.redirect('/admin/album?success=1');
    } catch (err) {
      res.redirect('/admin/album?success=0');
    }
  },
  async postAlbum(req, res) {
    try {
      const form = new FormData();
      form.append('nombre', req.body.nombre);
      form.append('artistaId', req.body.artistaId);
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await axios.post(`${BASE_URL}/api/albumes`, form, { headers: form.getHeaders() });
      res.redirect(`/admin/album?success=1&nombre=${encodeURIComponent(req.body.nombre)}`);
    } catch (err) {
      res.redirect('/admin/album?success=0');
    }
  },

  async getCancionForm(req, res) {
    try {
      const albumService = require('../services/album');
      const artistaService = require('../services/artista');
      const cancionService = require('../services/cancion');
      const [albumes, artistas, canciones] = await Promise.all([
        albumService.getAlbumes(),
        artistaService.getArtistas(),
        cancionService.getCanciones()
      ]);
      res.render('admin/cancion', { BASE_URL, success: req.query.success, nombre: req.query.nombre, albumes, artistas, canciones });
    } catch (err) {
      res.render('admin/cancion', { BASE_URL, success: req.query.success, nombre: req.query.nombre, albumes: [], artistas: [], canciones: [] });
    }
  },

  async eliminarCancion(req, res) {
    try {
      const cancionService = require('../services/cancion');
      await cancionService.deleteCancion(req.params.id);
      res.redirect('/admin/cancion?success=1');
    } catch (err) {
      res.redirect('/admin/cancion?success=0');
    }
  },

  async getEditarCancionForm(req, res) {
    try {
      const albumService = require('../services/album');
      const artistaService = require('../services/artista');
      const cancionService = require('../services/cancion');
      const [albumes, artistas, cancion] = await Promise.all([
        albumService.getAlbumes(),
        artistaService.getArtistas(),
        cancionService.getCancion(req.params.id)
      ]);
      res.render('admin/editar-cancion', { BASE_URL, albumes, artistas, cancion });
    } catch (err) {
      res.redirect('/admin/cancion?success=0');
    }
  },

  async postEditarCancion(req, res) {
    try {
      const cancionService = require('../services/cancion');
      const FormData = require('form-data');
      const form = new FormData();
      form.append('nombre', req.body.nombre);
      form.append('albumId', req.body.albumId);
      form.append('artistaId', req.body.artistaId);
      if (req.files && req.files.archivo) {
        form.append('archivo', req.files.archivo.data, { filename: req.files.archivo.name });
      }
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await cancionService.updateCancion(req.params.id, form, form.getHeaders());
      res.redirect('/admin/cancion?success=1');
    } catch (err) {
      res.redirect('/admin/cancion?success=0');
    }
  },
  async postCancion(req, res) {
    try {
      const form = new FormData();
  form.append('nombre', req.body.nombre);
  form.append('albumId', req.body.albumId);
  form.append('artistaId', req.body.artistaId);
      if (req.files && req.files.archivo) {
        form.append('archivo', req.files.archivo.data, { filename: req.files.archivo.name });
      }
      if (req.files && req.files.imagen) {
        form.append('imagen', req.files.imagen.data, { filename: req.files.imagen.name });
      }
      await axios.post(`${BASE_URL}/api/canciones`, form, { headers: form.getHeaders() });
      res.redirect(`/admin/cancion?success=1&nombre=${encodeURIComponent(req.body.nombre)}`);
    } catch (err) {
      res.redirect('/admin/cancion?success=0');
    }
  },

  async getArtistaGeneroForm(req, res) {
    try {
      const artistaService = require('../services/artista');
      const generoService = require('../services/genero');
      const artistaxgeneroService = require('../services/artistaxgenero');
      const [artistas, generos, relaciones] = await Promise.all([
        artistaService.getArtistas(),
        generoService.getGeneros(),
        artistaxgeneroService.getRelaciones()
      ]);
      res.render('admin/artista-genero', { BASE_URL, success: req.query.success, artistas, generos, relaciones });
    } catch (err) {
      res.render('admin/artista-genero', { BASE_URL, success: req.query.success, artistas: [], generos: [], relaciones: [] });
    }
  },
  async postArtistaGenero(req, res) {
    try {
      const { artistaId, generoId } = req.body;
      await axios.post(`${BASE_URL}/api/artistaxgenero`, { artistaId, generoId });
      res.redirect('/admin/artista-genero?success=1');
    } catch (err) {
      res.redirect('/admin/artista-genero?success=0');
    }
  }
}
