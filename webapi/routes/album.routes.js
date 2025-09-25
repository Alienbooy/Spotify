const express = require('express');
const router = express.Router();

const controller = require('../controllers/album.controller');
const validateJson = require('../middlewares/validation.middleware');
const { albumSchema, albumOptionalSchema } = require('../validators/albumSchema');



router.get('/', controller.findAll);

router.post('/', validateJson(albumSchema), controller.create);


router.get('/:id', controller.findOne);


router.get('/:id/canciones', controller.canciones);


router.put('/:id', validateJson(albumOptionalSchema), controller.update);


router.delete('/:id', controller.delete);

module.exports = router;