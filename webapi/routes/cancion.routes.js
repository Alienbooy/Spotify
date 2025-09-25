const express = require('express');
const router = express.Router();

const controller = require('../controllers/cancion.controller');
const validateJson = require('../middlewares/validation.middleware');
const { cancionSchema, cancionOptionalSchema } = require('../validators/cancionSchema');


router.post('/', validateJson(cancionSchema), controller.create);


router.get('/', controller.findAll);


router.get('/:id', controller.findOne);


router.put('/:id', validateJson(cancionOptionalSchema), controller.update);

router.delete('/:id', controller.delete);

module.exports = router;