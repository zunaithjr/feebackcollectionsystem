const Joi = require('joi');

const feedbackSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  message: Joi.string().min(5).required(),
  rating: Joi.number().min(1).max(5)
});

module.exports = feedbackSchema;
