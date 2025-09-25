const Joi = require('joi');

const cancionSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).required(),
  imagen: Joi.string().optional(),
  archivo: Joi.string().optional(),
  albumId: Joi.number().integer().required(),
  artistaId: Joi.number().integer().required()
});

const cancionOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).optional(),
  imagen: Joi.string().optional(),
  archivo: Joi.string().optional(),
  albumId: Joi.number().integer().optional(),
  artistaId: Joi.number().integer().optional()
});

module.exports = {
  cancionSchema,
  cancionOptionalSchema
};
