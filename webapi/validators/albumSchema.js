const Joi = require('joi');

const albumSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).required(),
  imagen: Joi.string().optional(),
  artistaId: Joi.number().integer().required()
});

const albumOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).optional(),
  imagen: Joi.string().optional(),
  artistaId: Joi.number().integer().optional()
});

module.exports = {
  albumSchema,
  albumOptionalSchema
};
 