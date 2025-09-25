const Joi = require('joi');

const artistaSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).required(),
  imagen: Joi.string().optional()
});

const artistaOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).optional(),
  imagen: Joi.string().optional()
});

module.exports = {
  artistaSchema,
  artistaOptionalSchema
};
