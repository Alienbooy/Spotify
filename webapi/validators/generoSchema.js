const Joi = require('joi');

const generoSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).required(),
  imagen: Joi.string().optional()
});

const generoOptionalSchema = Joi.object({
  nombre: Joi.string().min(1).max(100).optional(),
  imagen: Joi.string().optional()
});

module.exports = {
  generoSchema,
  generoOptionalSchema
};
