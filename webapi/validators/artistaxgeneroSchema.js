const Joi = require('joi');

const artistaxgeneroSchema = Joi.object({
  artistaId: Joi.number().integer().required(),
  generoId: Joi.number().integer().required()
});

module.exports = {
  artistaxgeneroSchema
};
