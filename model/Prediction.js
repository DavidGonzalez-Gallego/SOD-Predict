const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({
  feature1: Number,
  feature2: Number,
  feature3: Number,
  feature4: Number,
  feature5: Number,
  feature6: Number,
  feature7: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Prediction", predictionSchema);

