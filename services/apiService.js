// services/apiService.js
const { predict, getModelInfo } = require("../services/tfModelService");
const Prediction = require("../model/Prediction");

async function fetchAndSaveData() {
  try {
    const info = getModelInfo();

    if (!info.ready) {
      console.log("[API SERVICE] Modelo aún no cargado");
      return;
    }

    console.log("[API SERVICE] Modelo cargado.");

    const features = [1, 2, 3, 4, 5, 6, 7]; 

    const prediction = await predict(features);

    const record = new Prediction({
      feature1: features[0],
      feature2: features[1],
      feature3: features[2],
      feature4: features[3],
      feature5: features[4],
      feature6: features[5],
      feature7: features[6],
      prediction
    });

    await record.save();

    console.log("[API SERVICE] Datos guardados en MongoDB con predicción:", prediction);

  } catch (err) {
    console.error("[API SERVICE] Error en fetchAndSaveData:", err.message);
  }
}

module.exports = { fetchAndSaveData };
