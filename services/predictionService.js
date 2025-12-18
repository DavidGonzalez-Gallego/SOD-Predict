// predict/services/predictionService.js
const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({
    features: [Number],
    prediction: Number,
    latencyMs: Number,
    timestamp: { type: Date, default: Date.now }
});

const Prediction = mongoose.model("Prediction", predictionSchema);

async function savePrediction(features, prediction, latencyMs) {
  const record = new Prediction({
    features,
    prediction,
    latencyMs
  });
  return await record.save();
}

module.exports = { savePrediction };
