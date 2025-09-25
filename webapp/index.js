require('dotenv').config()
const express = require('express')
const bodyParser = require("body-parser");
const fileUpload = require('express-fileupload');


const session = require('express-session')

const app = express()
const port = 4000

app.set("view engine", "ejs");

//Para habilitar las carpetas públicas
app.use(express.static('public'));


app.use(bodyParser.urlencoded({ extended: false }));

// Configuración de carga de archivos
app.use(fileUpload({
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
}));

//configuracion de session
app.use(session({
    secret: 'esta es la clave de encriptación de la sesión y puede ser cualquier texto'
}))


// Ejemplo: renderizar la home usando servicios
const homeController = require('./controllers/home.controller');
const generoController = require('./controllers/genero.controller');
const artistaController = require('./controllers/artista.controller');
const albumController = require('./controllers/album.controller');
const searchController = require('./controllers/search.controller');
const adminController = require('./controllers/admin.controller');


app.get('/', homeController.home);
app.get('/generos/:id/artistas', generoController.artistasPorGenero);
app.get('/artistas/:id', artistaController.detalle);
app.get('/albumes/:id', albumController.detalle);
app.get('/search', searchController.global);

//admin rutas
    app.get('/admin/genero', adminController.getGeneroForm);
    app.get('/admin/artista', adminController.getArtistaForm);
    app.get('/admin/album', adminController.getAlbumForm);
    app.get('/admin/cancion', adminController.getCancionForm);
    app.get('/admin/artista-genero', adminController.getArtistaGeneroForm);


    //Admin canciones
    app.post('/admin/cancion/eliminar/:id', adminController.eliminarCancion);
    app.get('/admin/cancion/editar/:id', adminController.getEditarCancionForm);
    app.post('/admin/cancion/editar/:id', adminController.postEditarCancion);

    // Admin albumes

    app.post('/admin/album/eliminar/:id', adminController.eliminarAlbum);
    app.get('/admin/album/editar/:id', adminController.getEditarAlbumForm);
    app.post('/admin/album/editar/:id', adminController.postEditarAlbum);

    // Admin artistas
    app.post('/admin/artista/eliminar/:id', adminController.eliminarArtista);
    app.get('/admin/artista/editar/:id', adminController.getEditarArtistaForm);
    app.post('/admin/artista/editar/:id', adminController.postEditarArtista);

    app.post('/admin/genero/eliminar/:id', adminController.eliminarGenero);
    app.get('/admin/genero/editar/:id', adminController.getEditarGeneroForm);
    app.post('/admin/genero/editar/:id', adminController.postEditarGenero);

    
    app.post('/admin/genero', adminController.postGenero);
    app.post('/admin/artista', adminController.postArtista);
    app.post('/admin/album', adminController.postAlbum);
    app.post('/admin/cancion', adminController.postCancion);


    // ArtistaxGenero
    app.get('/admin/artista-genero', adminController.getArtistaGeneroForm);
    app.post('/admin/artista-genero', adminController.postArtistaGenero);
    app.post('/admin/artista-genero/eliminar/:id', adminController.eliminarArtistaGenero);
    app.get('/admin/artista-genero/editar/:id', adminController.getEditarArtistaGeneroForm);
    app.post('/admin/artista-genero/editar/:id', adminController.postEditarArtistaGenero);

app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})
