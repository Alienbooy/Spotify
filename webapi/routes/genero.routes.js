const express = require('express');
const router = express.Router();
const controller = require('../controllers/genero.controller');
const validateJson = require('../middlewares/validation.middleware');
const { generoSchema, generoOptionalSchema } = require('../validators/generoSchema');

router.post('/', validateJson(generoSchema), controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.get('/:id/artistas', controller.artistas);
router.put('/:id', validateJson(generoOptionalSchema), controller.update);
router.delete('/:id', controller.delete);

module.exports = router;