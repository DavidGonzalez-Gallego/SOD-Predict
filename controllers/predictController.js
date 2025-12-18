// predict/controllers/predictController.js
const { getModelInfo, predict } = require("../services/tfModelService");
const { savePrediction } = require("../services/predictionService");

function health(req, res) {
  res.json({
    status: "ok",
    service: "predict"
  });
}

function ready(req, res) {
  const info = getModelInfo();
  if (!info.ready) {
    return res.status(503).json({ ready: false, message: "Model is still loading" });
  }
  res.json({ ready: true, modelVersion: info.modelVersion });
}

async function doPredict(req, res) {
  const start = Date.now();
  const info = getModelInfo();

  try {
    if (!info.ready) {
      return res.status(503).json({ error: "Model not ready" });
    }

    const { features } = req.body; 

    if (!Array.isArray(features) || features.length !== info.inputDim) {
      return res.status(400).json({
        error: `features must be an array of ${info.inputDim} numbers`,
        inputLengthReceived: features ? features.length : 0
      });
    }

    const prediction = await predict(features);
    const latencyMs = Date.now() - start;
    
    const saved = await savePrediction(features, prediction, latencyMs); 

    res.status(201).json({
      prediction: prediction,
      predictionId: saved._id, 
      timestamp: saved.timestamp.toISOString(),
      latencyMs
    });

  } catch (err) {
    console.error("[PREDICT] Error en /predict:", err);
    res.status(500).json({ error: "Internal error", detail: err.message });
  }
}

module.exports = {
  health,
  ready,
  doPredict
};
