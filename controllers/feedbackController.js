const Feedback = require('../models/Feedback');
const feedbackValidator = require('../validators/feedbackValidator');

exports.submitFeedback = async (req, res) => {
  try {
    // Validate input
    const { error } = feedbackValidator.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    // Save to DB
    const feedback = new Feedback(req.body);
    await feedback.save();

    res.status(201).json({ message: 'Feedback submitted successfully!', feedback });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
