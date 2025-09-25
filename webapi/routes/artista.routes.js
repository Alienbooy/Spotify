const express = require('express');
const router = express.Router();

const controller = require('../controllers/artista.controller');
const validateJson = require('../middlewares/validation.middleware');
const { artistaSchema, artistaOptionalSchema } = require('../validators/artistaSchema');

router.post('/', validateJson(artistaSchema), controller.create);
router.get('/', controller.findAll);
router.get('/:id/canciones', controller.canciones);

router.get('/:id', controller.findOne);


router.get('/:id/albumes', controller.albumes);

router.put('/:id', validateJson(artistaOptionalSchema), controller.update);
router.delete('/:id', controller.delete);

module.exports = router;