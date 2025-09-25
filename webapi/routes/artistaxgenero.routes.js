const express = require('express');
const router = express.Router();
const controller = require('../controllers/artistaxgenero.controller');
const validateJson = require('../middlewares/validation.middleware');
const { artistaxgeneroSchema } = require('../validators/artistaxgeneroSchema');


router.get('/', controller.findAll);
router.post('/', validateJson(artistaxgeneroSchema), controller.create);
router.put('/:id', validateJson(artistaxgeneroSchema), controller.update);
router.delete('/:id', controller.delete);

module.exports = router;