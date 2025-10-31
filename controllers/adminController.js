const Feedback = require('../models/Feedback');

// View all feedback
exports.getAllFeedback = async (req, res) => {
  try {
    const { rating, name } = req.query;
    let query = {};

    if (rating) query.rating = rating;
    if (name) query.name = { $regex: name, $options: 'i' };

    const feedbacks = await Feedback.find(query).sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
